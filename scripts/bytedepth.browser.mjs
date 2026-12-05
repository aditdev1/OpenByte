// Run with the development server or a static server on out/ (see docs/bytedepth.md).
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { bank, dailyRound } from '../lib/bytedepth/game.ts';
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
  const { context, page } = await setup({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, timezoneId: 'America/New_York' });
  await page.goto(base);
  const play = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Play', exact: true });
  await play.click();
  await input(page).waitFor();
  assert.match(page.url(), /\/play\/$/);
  assert.equal(await page.getByRole('heading', { name: bank.get(daily[0]).clue }).count(), 1);
  assert.equal(await page.locator('time').innerText(), '02:45:00');
  assert.equal(await input(page).getAttribute('autocomplete'), 'off');
  assert.equal(await input(page).getAttribute('spellcheck'), 'false');
  await assertAxe(page, 'Desktop round');
  await screenshot(page, 'bytedepth-desktop.png');

  const help = page.getByRole('button', { name: 'How to play' });
  await help.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('dialog', { name: 'How to play' }).waitFor();
  await assertAxe(page, 'Help dialog');
  await page.keyboard.press('Escape');
  assert.equal(await help.evaluate(element => element === document.activeElement), true);

  await input(page).fill('roobt');
  assert.equal(await game(page).getByText('Spelling corrected', { exact: false }).count(), 0);
  await input(page).press('Enter');
  await game(page).getByRole('status').getByText('Spelling corrected', { exact: false }).waitFor();
  assert.match(await game(page).getByRole('status').innerText(), /roobt.*Robot/s);
  await assertAxe(page, 'Answer feedback');
  await screenshot(page, 'bytedepth-desktop-reveal.png');
  await page.getByRole('button', { name: 'Next question' }).click();
  await input(page).waitFor();
  assert.equal(await input(page).evaluate(element => element === document.activeElement), true);
  await page.reload();
  await page.getByRole('heading', { name: bank.get(daily[1]).clue }).waitFor();
  await input(page).fill('zzzzzzzz');
  await input(page).press('Enter');
  await game(page).getByText('Answer not recognized', { exact: false }).waitFor();
  await page.getByRole('button', { name: 'Next question' }).click();
  for (const id of daily.slice(2)) {
    await page.getByRole('heading', { name: bank.get(id).clue }).waitFor();
    await page.getByRole('button', { name: 'Skip question' }).click();
    await page.getByRole('button', { name: id === daily.at(-1) ? 'See results' : 'Next question' }).click();
  }
  await page.getByRole('heading', { name: 'Dive complete.' }).waitFor();
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copy result' }).click();
  await page.getByRole('button', { name: 'Copied!' }).waitFor();
  const share = await page.evaluate(() => navigator.clipboard.readText());
  assert.match(share, /2026-12-05\n10\/\d+ points\n⬜⬛⬛⬛⬛⬛⬛/);
  assert.ok(!share.includes('Robot'));
  await page.reload();
  await page.getByRole('heading', { name: 'Dive complete.' }).waitFor();
  await page.getByRole('button', { name: 'Statistics' }).click();
  await page.getByRole('dialog', { name: 'Your statistics' }).getByText('1 day', { exact: true }).waitFor();
  await assertAxe(page, 'Statistics dialog');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Sound', exact: true }).click();
  await page.reload();
  await page.locator('button[aria-label="Sound"][aria-pressed="true"]').waitFor();
  await page.getByRole('button', { name: 'Sound', exact: true }).click();

  await page.getByRole('button', { name: 'Unlimited', exact: true }).click();
  await page.getByRole('button', { name: 'Start mixed round' }).click();
  await input(page).waitFor();
  const saved = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), STORAGE_KEY);
  const mixed = (await saved()).unlimited.ids;
  assert.equal(new Set(mixed.map(id => bank.get(id).rank)).size, 6);
  assert.ok(mixed.every(id => !daily.includes(id)));
  await page.clock.setFixedTime(new Date('2026-12-06T00:00:01Z'));
  await page.getByRole('button', { name: 'Daily', exact: true }).click();
  await page.getByRole('heading', { name: bank.get(dailyRound('2026-12-06')[0]).clue }).waitFor();
  const tomorrow = dailyRound('2026-12-06');
  await page.evaluate(({ key, ids }) => {
    const progress = JSON.parse(localStorage.getItem(key));
    progress.unlimited = { ids, answers: [] };
    localStorage.setItem(key, JSON.stringify(progress));
  }, { key: STORAGE_KEY, ids: tomorrow });
  await page.reload();
  await page.getByRole('button', { name: 'Unlimited', exact: true }).click();
  await game(page).getByText('Today’s Daily overlaps your old round.', { exact: false }).waitFor();
  await page.getByRole('button', { name: 'Singularity run' }).click();
  const hard = (await saved()).unlimited.ids;
  assert.ok(hard.every(id => !tomorrow.includes(id)));
  for (const id of hard) {
    await input(page).fill(bank.get(id).answer);
    await input(page).press('Enter');
    await page.getByRole('button', { name: id === hard.at(-1) ? 'See results' : 'Next question' }).click();
  }
  await game(page).getByText('700 / 700 points').waitFor();
  assert.equal((await saved()).totals.high, 700);
  await page.getByRole('button', { name: 'Choose next round' }).click();
  await page.getByRole('button', { name: 'Singularity run' }).waitFor();
  await context.close();
  console.log('Desktop gameplay, keyboard, accessibility, persistence, share, rollover, and 700-point run passed');

  const mobile = await setup({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, timezoneId: 'Asia/Tokyo' });
  await mobile.page.goto(base);
  await mobile.page.getByRole('button', { name: 'Open navigation' }).click();
  await mobile.page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Play', exact: true }).click();
  await mobile.page.getByRole('heading', { name: bank.get(daily[0]).clue }).waitFor();
  assert.equal(await mobile.page.locator('time').innerText(), '02:45:00');
  await assertAxe(mobile.page, 'Mobile round');
  await screenshot(mobile.page, 'bytedepth-mobile.png');
  for (const width of [320, 375, 390, 414, 768]) {
    await mobile.page.setViewportSize({ width, height: 844 });
    assert.equal(await mobile.page.evaluate(() => document.scrollingElement.scrollWidth <= innerWidth), true, `Width ${width}px`);
    assert.ok((await input(mobile.page).boundingBox()).width > 100);
  }
  await mobile.context.close();
  console.log('Mobile navigation, timezone consistency, accessibility, and five responsive widths passed');

  const regression = await setup({ viewport: { width: 1440, height: 1000 } });
  for (const [route, heading] of [['/', /learn technology/i], ['/classes/', /Arduino/i], ['/donate/', /Give to OpenByte/i], ['/privacy/', /Privacy Policy/i]]) {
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
