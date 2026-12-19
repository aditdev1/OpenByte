// Run with the development server or a static server on out/ (see docs/bytedepth.md).
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { bank, dailyRound } from '../lib/bytedepth/game.ts';
import { QUESTION_SECONDS } from '../lib/bytedepth/journey.ts';
import { STORAGE_KEY } from '../lib/bytedepth/storage.ts';

const require = createRequire(`${process.env.BYTEDEPTH_QA_MODULES ?? process.cwd()}/package.json`);
const { chromium } = require('playwright-core');
const { AxeBuilder } = require('@axe-core/playwright');
const base = process.env.BYTEDEPTH_BASE_URL ?? 'http://localhost:3000';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? '/usr/bin/chromium', args: ['--no-sandbox'] });
const fixed = new Date('2026-12-05T21:15:00Z');
const daily = dailyRound('2026-12-05');
const game = page => page.getByRole('region', { name: 'Current round' });
const input = page => page.getByRole('textbox', { name: 'Your answer' });
const errorLog = [];

async function setup(options = {}) {
  const context = await browser.newContext({ reducedMotion: 'reduce', ...options });
  await context.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
  const page = await context.newPage();
  page.on('pageerror', error => errorLog.push(error.message));
  await page.clock.setFixedTime(fixed);
  return { context, page };
}

async function assertAxe(page, name) {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  assert.deepEqual(violations.map(({ id, nodes }) => [id, nodes.map(node => node.target)]), [], name);
}

async function screenshot(page, name) {
  const target = process.env.BYTEDEPTH_SCREENSHOTS;
  if (!target) return;
  await mkdir(target, { recursive: true });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(target, name), fullPage: true, animations: 'disabled' });
}

try {
  const { context, page } = await setup({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1, timezoneId: 'America/New_York' });
  await page.goto(base);
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Play', exact: true }).click();
  assert.match(page.url(), /\/play\/$/);
  await page.getByText('07:45:00', { exact: true }).waitFor();
  const startMenu = page.getByRole('group', { name: 'Start a round' });
  await startMenu.getByRole('button', { name: 'Play Daily' }).waitFor();
  await startMenu.getByRole('button', { name: 'Play Unlimited' }).waitFor();
  await assertAxe(page, 'Desktop landing');
  await screenshot(page, '01-landing.png');

  const help = page.getByRole('button', { name: 'How to play' });
  await help.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('dialog', { name: 'How to play' }).waitFor();
  await assertAxe(page, 'Help dialog');
  await page.keyboard.press('Escape');
  assert.equal(await help.evaluate(element => element === document.activeElement), true);

  await page.getByRole('button', { name: 'Play Daily', exact: true }).click();
  await page.getByRole('heading', { name: bank.get(daily[0]).title }).waitFor();
  assert.equal(await input(page).getAttribute('autocomplete'), 'off');
  assert.equal(await input(page).getAttribute('spellcheck'), 'false');
  assert.equal(await game(page).getByText('Singularity', { exact: true }).count(), 0);
  const expedition = page.getByRole('region', { name: 'Expedition world' });
  assert.deepEqual(await expedition.boundingBox(), { x: 0, y: 0, width: 1440, height: 960 });
  assert.equal(await expedition.getAttribute('data-environment'), 'launch');
  await page.waitForFunction(() => {
    const plates = [...document.querySelectorAll('img[src^="/bytedepth/"]')];
    return plates.length === 26 && plates.every(img => img.complete && img.naturalWidth > 0);
  });
  await assertAxe(page, 'Desktop play');
  await screenshot(page, '02-daily.png');

  const progressBeforeCorrection = () => page.evaluate(key => localStorage.getItem(key), STORAGE_KEY);
  await page.waitForFunction(key => Object.values(JSON.parse(localStorage.getItem(key)).daily)[0]?.deadline, STORAGE_KEY);
  const beforeCorrection = await progressBeforeCorrection();
  await input(page).fill('RoksDB');
  assert.equal(await game(page).getByRole('button', { name: 'Confirm answer' }).count(), 0);
  assert.equal(await game(page).getByText('Spelling corrected', { exact: false }).count(), 0);
  await input(page).press('Enter');
  await game(page).getByRole('button', { name: 'Confirm answer' }).waitFor();
  assert.equal(await input(page).inputValue(), 'RocksDB');
  assert.equal(await progressBeforeCorrection(), beforeCorrection);
  assert.equal(await game(page).getByText('Singularity', { exact: true }).count(), 0);
  assert.equal(await game(page).getByText('+100 pts', { exact: true }).count(), 0);
  assert.equal(await game(page).getByRole('link', { name: /Learn more/ }).filter({ hasText: 'RocksDB' }).count(), 0);
  await game(page).getByRole('timer').waitFor();
  await assertAxe(page, 'Pending correction');
  await input(page).press('Enter');
  const reveal = game(page).getByRole('status');
  await reveal.getByText('Spelling corrected', { exact: false }).waitFor();
  assert.match(await reveal.textContent(), /Singularity.*\+100 pts.*RocksDB.*RoksDB/s);
  assert.equal(await expedition.getAttribute('data-environment'), 'copper');
  await assertAxe(page, 'Answer reveal');
  await screenshot(page, '04-reveal.png');
  await page.getByRole('button', { name: 'Next prompt' }).click();
  await input(page).waitFor();
  await page.waitForFunction(() => document.activeElement?.id === 'byte-answer');
  await page.reload();
  await page.getByRole('heading', { name: bank.get(daily[1]).title }).waitFor();
  for (const [index, term] of [[1, '.NET'], [2, 'Array'], [3, 'zzzzzzzz'], [4, 'DBSCAN'], [5, ''], [6, 'MOSFET']]) {
    await page.getByRole('heading', { name: bank.get(daily[index]).title }).waitFor();
    if (term) {
      await input(page).fill(term);
      await input(page).press('Enter');
    } else await page.getByRole('button', { name: 'Skip prompt' }).click();
    if (index === 3) {
      await page.getByRole('status').getByText('Try again!', { exact: false }).waitFor();
      const savedRound = () => page.evaluate(key => Object.values(JSON.parse(localStorage.getItem(key)).daily)[0], STORAGE_KEY);
      const before = await savedRound();
      await input(page).fill('stillnotavalidanswer');
      await input(page).press('Enter');
      assert.deepEqual(await savedRound(), before);
      const report = new URL(await page.getByRole('link', { name: 'Suggest this answer' }).getAttribute('href'));
      assert.equal(report.protocol, 'mailto:');
      assert.match(report.searchParams.get('body'), /stillnotavalidanswer/);
      await page.getByRole('button', { name: 'Skip prompt' }).click();
    }
    await page.getByRole('button', { name: index === 6 ? 'See results' : 'Next prompt' }).click();
  }
  await page.getByRole('heading', { name: 'Round complete' }).waitFor();
  await assertAxe(page, 'Results');
  await page.getByRole('button', { name: 'Review answers' }).click();
  const review = page.getByRole('dialog', { name: 'Review answers' });
  await review.getByText('RocksDB', { exact: true }).waitFor();
  await review.getByRole('button', { name: '4', exact: true }).click();
  await review.getByText('Skipped · Example answer').waitFor();
  await assertAxe(page, 'Round review');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Log', exact: true }).click();
  const log = page.getByRole('dialog', { name: 'Discovery Log' });
  await log.getByRole('searchbox').fill('rocks');
  await log.locator('summary').click();
  await log.getByRole('link', { name: /Learn more.*RocksDB/ }).waitFor();
  await assertAxe(page, 'Discovery Log');
  await page.keyboard.press('Escape');

  await screenshot(page, '05-results.png');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copy result' }).click();
  await page.getByRole('button', { name: 'Copied!' }).waitFor();
  const share = await page.evaluate(() => navigator.clipboard.readText());
  assert.match(share, /2026-12-05\n245\/700 points\n🟥🟩⬜⬛🟪⬛🟪/);
  assert.ok(!share.includes('RocksDB'));
  await page.reload();
  await page.getByRole('heading', { name: 'Round complete' }).waitFor();
  await page.getByRole('button', { name: 'Statistics' }).click();
  await page.getByRole('dialog', { name: 'Your statistics' }).getByText('1 day', { exact: true }).waitFor();
  await assertAxe(page, 'Statistics dialog');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Sound', exact: true }).click();
  await page.reload();
  await page.locator('button[aria-label="Sound"][aria-pressed="true"]').waitFor();
  await page.getByRole('button', { name: 'Sound', exact: true }).click();

  await page.getByRole('button', { name: 'Unlimited', exact: true }).click();
  await page.getByRole('button', { name: 'Play Unlimited' }).click();
  await input(page).waitFor();
  await input(page).blur();
  await screenshot(page, '03-unlimited.png');
  const saved = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), STORAGE_KEY);
  const unlimited = (await saved()).unlimited.ids;
  assert.ok(unlimited.every(id => !daily.includes(id)));
  for (const id of unlimited) {
    const rare = bank.get(id).answers.find(answer => answer.rank === 5);
    await input(page).fill(rare.answer);
    await input(page).press('Enter');
    await reveal.getByText('Singularity', { exact: false }).waitFor();
    await page.getByRole('button', { name: id === unlimited.at(-1) ? 'See results' : 'Next prompt' }).click();
  }
  await game(page).getByText('700 / 700').waitFor();
  assert.equal((await saved()).totals.high, 700);
  await page.getByRole('button', { name: 'New round' }).click();
  await input(page).waitFor();

  const tomorrow = dailyRound('2026-12-06');
  await page.clock.setFixedTime(new Date('2026-12-06T05:00:01Z'));
  await page.getByRole('button', { name: 'Daily', exact: true }).click();
  await page.getByRole('button', { name: 'Play Daily' }).click();
  await page.getByRole('heading', { name: bank.get(tomorrow[0]).title }).waitFor();
  await page.evaluate(({ key, ids }) => {
    const progress = JSON.parse(localStorage.getItem(key));
    progress.unlimited = { ids, answers: [] };
    localStorage.setItem(key, JSON.stringify(progress));
  }, { key: STORAGE_KEY, ids: tomorrow });
  await page.reload();
  await page.getByRole('button', { name: 'Unlimited', exact: true }).click();
  await game(page).getByText('A new Daily has arrived', { exact: false }).waitFor();
  await context.close();
  console.log('Desktop Daily, Unlimited, keyboard, accessibility, persistence, share, rollover, and 700-point path passed');

  const mobile = await setup({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, timezoneId: 'Asia/Tokyo' });
  await mobile.page.goto(base);
  await mobile.page.getByRole('button', { name: 'Open navigation' }).click();
  await mobile.page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Play', exact: true }).click();
  await mobile.page.getByRole('button', { name: 'Play Daily' }).click();
  await mobile.page.getByRole('heading', { name: bank.get(daily[0]).title }).waitFor();
  assert.equal(await input(mobile.page).evaluate(element => element === document.activeElement), false);
  assert.match(await mobile.page.locator('meta[name="viewport"]').getAttribute('content'), /interactive-widget=resizes-content/);
  assert.equal(await mobile.page.getByText('07:45:00', { exact: true }).count(), 1);
  await input(mobile.page).blur();
  await mobile.page.locator('summary').filter({ hasText: 'Field note' }).click();
  await mobile.page.locator('details[open]').getByText('Deep-space radio').waitFor();
  await mobile.page.locator('summary').filter({ hasText: 'Field note' }).click();
  await assertAxe(mobile.page, 'Mobile round');
  await screenshot(mobile.page, '06-mobile.png');
  for (const width of [320, 375, 390, 414, 768]) {
    await mobile.page.setViewportSize({ width, height: 720 });
    assert.equal(await mobile.page.evaluate(() => document.scrollingElement.scrollWidth <= innerWidth), true, `Width ${width}px`);
    const box = await input(mobile.page).boundingBox();
    assert.ok(box.width > 100 && box.y + box.height < 720, `Answer field on ${width}px: ${JSON.stringify(box)}`);
  }
  assert.equal(await input(mobile.page).getAttribute('aria-describedby'), 'current-prompt prompt-hint prompt-example');
  assert.equal(await mobile.page.locator('#prompt-hint').innerText(), bank.get(daily[0]).hint);
  assert.equal(await mobile.page.locator('#prompt-example').innerText(), 'Example: ' + bank.get(daily[0]).answers.find(answer => answer.rank === 0).answer);
  assert.match(await mobile.page.locator('[data-known-answers]').innerText(), new RegExp(bank.get(daily[0]).answers.length.toLocaleString('en-US') + ' known answers'));
  await mobile.page.setViewportSize({ width: 390, height: 844 });
  await input(mobile.page).fill('RoksDB');
  await input(mobile.page).press('Enter');
  await mobile.page.getByRole('button', { name: 'Confirm answer' }).waitFor();
  await input(mobile.page).fill('Google Sheets');
  assert.equal(await mobile.page.getByRole('button', { name: 'Confirm answer' }).count(), 0);
  await input(mobile.page).press('Enter');
  await mobile.page.getByRole('status').getByText('Google Sheets', { exact: true }).waitFor();
  assert.equal(await mobile.page.getByText('Spelling corrected', { exact: false }).count(), 0);
  for (let i = 0; i < 6; i++) {
    await mobile.page.getByRole('button', { name: 'Next prompt' }).click();
    await mobile.page.getByRole('button', { name: 'Skip prompt' }).click();
  }
  await mobile.page.getByRole('button', { name: 'See results' }).click();
  await mobile.page.getByRole('heading', { name: 'Round complete' }).waitFor();
  await mobile.context.close();
  console.log('Mobile navigation, timezone consistency, accessibility, reveal and results, and five responsive widths passed');

  const timing = await setup({ viewport: { width: 1100, height: 900 } });
  await timing.page.goto(base + '/play/');
  await timing.page.getByRole('button', { name: 'Play Daily' }).click();
  await timing.page.getByText(`${QUESTION_SECONDS}s`, { exact: true }).waitFor();
  await timing.page.waitForFunction(key => Object.values(JSON.parse(localStorage.getItem(key)).daily)[0]?.deadline, STORAGE_KEY);
  await input(timing.page).fill('Googel Sheets');
  await input(timing.page).press('Enter');
  await timing.page.getByRole('button', { name: 'Confirm answer' }).waitFor();
  await input(timing.page).fill('RoksDB');
  assert.equal(await timing.page.getByRole('button', { name: 'Confirm answer' }).count(), 0);
  await input(timing.page).press('Enter');
  await timing.page.getByRole('button', { name: 'Confirm answer' }).waitFor();
  await timing.page.clock.setFixedTime(new Date(fixed.getTime() + QUESTION_SECONDS * 1000 + 1));
  await timing.page.getByRole('status').getByText('Time’s up', { exact: true }).waitFor();
  await timing.page.getByRole('button', { name: 'Next prompt' }).click();
  await timing.page.waitForFunction(key => {
    const current = Object.values(JSON.parse(localStorage.getItem(key)).daily)[0];
    return current?.answers.length === 1 && current.deadline;
  }, STORAGE_KEY);
  await timing.page.clock.setFixedTime(new Date(fixed.getTime() + QUESTION_SECONDS * 2000 + 2));
  await timing.page.reload();
  await timing.page.getByRole('status').getByText('Time’s up', { exact: true }).waitFor();
  await timing.page.getByRole('button', { name: 'Next prompt' }).click();
  await timing.page.getByRole('button', { name: 'Question timer' }).click();
  await timing.page.getByText('Untimed', { exact: true }).waitFor();
  await timing.page.reload();
  await timing.page.getByRole('button', { name: 'Question timer', pressed: false }).waitFor();
  assert.equal(await timing.page.getByRole('timer', { name: 'Seconds left' }).count(), 0);
  await input(timing.page).fill('this is not a recognized answer');
  await input(timing.page).press('Enter');
  await timing.page.getByText('Try again!', { exact: false }).waitFor();
  await input(timing.page).fill('Array');
  await input(timing.page).press('Enter');
  await timing.page.getByRole('status').getByText('Array', { exact: true }).waitFor();
  await timing.context.close();
  console.log('Timer expiry continues across reload and untimed preference persists');

  const audioCheck = await setup({ viewport: { width: 1200, height: 900 } });
  await audioCheck.page.addInitScript(() => {
    window.expeditionAudioStates = [];
    window.AudioContext = class extends AudioContext {
      constructor(...args) {
        super(...args);
        window.expeditionAudioStates.push(this);
      }
    };
  });
  await audioCheck.page.goto(base + '/play/');
  const launchNote = audioCheck.page.getByRole('complementary', { name: 'Technology field note' });
  await launchNote.getByText('Deep-space radio', { exact: true }).waitFor();
  assert.match(await launchNote.getByRole('link').getAttribute('href'), /^https:\/\/www.nasa.gov\//);
  const sound = audioCheck.page.getByRole('button', { name: 'Sound', exact: true });
  assert.equal(await sound.getAttribute('aria-pressed'), 'false');
  assert.equal(await audioCheck.page.evaluate(() => window.expeditionAudioStates.length), 0);
  await sound.click();
  await audioCheck.page.waitForFunction(() => window.expeditionAudioStates.at(-1)?.state === 'running');
  await audioCheck.page.getByRole('button', { name: 'Play Daily' }).click();
  await input(audioCheck.page).fill('RocksDB');
  await input(audioCheck.page).press('Enter');
  await launchNote.getByText('Twisted pairs', { exact: true }).waitFor();
  assert.equal(await audioCheck.page.evaluate(() => window.expeditionAudioStates.length), 1);
  await sound.click();
  await audioCheck.page.waitForFunction(() => window.expeditionAudioStates.at(-1)?.state === 'closed');
  const mixerButton = audioCheck.page.getByRole('button', { name: 'Audio settings' });
  await mixerButton.click();
  const mixer = audioCheck.page.getByRole('dialog', { name: 'Audio settings' });
  const music = mixer.getByRole('slider', { name: 'Music volume' });
  const effects = mixer.getByRole('slider', { name: 'Sound effects volume' });
  await assertAxe(audioCheck.page, 'Audio mixer');
  assert.equal(await music.inputValue(), '42');
  assert.equal(await effects.inputValue(), '68');
  await music.press('Home');
  assert.equal(await music.inputValue(), '0');
  assert.equal(await effects.inputValue(), '68');
  await effects.press('End');
  assert.equal(await effects.inputValue(), '100');
  await audioCheck.page.reload();
  await mixerButton.click();
  assert.equal(await music.inputValue(), '0');
  assert.equal(await effects.inputValue(), '100');
  assert.equal(await sound.getAttribute('aria-pressed'), 'false');
  await audioCheck.context.close();
  console.log('Sector field notes, gesture-only audio, cross-sector sound, mute, and independent mix persistence passed');

  const regression = await setup({ viewport: { width: 1440, height: 1000 } });
  for (const [route, heading] of [['/', /OpenByte\s+Hacks 2027/i], ['/hackathon/', /OpenByte\s+Hacks 2027/i], ['/classes/', /Arduino/i], ['/donate/', /Give to OpenByte/i], ['/privacy/', /Privacy Policy/i]]) {
    assert.equal((await regression.page.goto(base + route)).status(), 200);
    assert.match(await regression.page.getByRole('heading', { level: 1 }).innerText(), heading);
    if (route === '/') {
      await regression.page.locator('a[href="/donate/"]').first().waitFor();
      assert.ok(await regression.page.locator('a[href*="docs.google.com/forms"]').count());
    }
    if (route === '/donate/' || route === '/classes/') {
      await regression.page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Play', exact: true }).waitFor();
      if (route === '/donate/') assert.ok(await regression.page.locator('a[href*="hcb.hackclub.com/donations/start"]').count());
    }
  }
  const sitemap = await regression.page.request.get(base + '/sitemap.xml');
  assert.match(await sitemap.text(), /https:\/\/openbyte-np.org\/play\//);
  assert.deepEqual(errorLog, []);
  console.log('Existing site routes, donation and device links, sitemap, and JavaScript error checks passed');
} finally {
  await browser.close();
}
