import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { installAudioCapture } from './bytedepth.record-audio.mjs';
import { bank, dailyRound, matchedAnswer, submitAnswer } from '../lib/bytedepth/game.ts';
import { environments } from '../lib/bytedepth/journey.ts';
import { ranks } from '../lib/bytedepth/ranks.ts';

const require = createRequire(`${process.env.BYTEDEPTH_QA_MODULES ?? process.cwd()}/package.json`);
const { chromium } = require('playwright-core');
const base = process.env.BYTEDEPTH_BASE_URL ?? 'http://127.0.0.1:4175';
const directory = process.env.BYTEDEPTH_SCREENSHOTS;
if (!directory) throw new Error('Set BYTEDEPTH_SCREENSHOTS to a writable output directory');
const view = { width: 1440, height: 960 };
const day = '2026-12-06';
const fixed = new Date(`${day}T21:15:00Z`);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? '/usr/bin/chromium', args: ['--no-sandbox'] });
await mkdir(directory, { recursive: true });

async function makePage(options = {}, withAudio = false) {
  const context = await browser.newContext({ viewport: view, ...options });
  await context.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
  if (withAudio) await installAudioCapture(context);
  const page = await context.newPage();
  const startedAt = performance.now();
  await page.clock.install({ time: fixed });
  return { page, context, startedAt };
}

const getInput = page => page.getByRole('textbox', { name: 'Your answer' });
const getReveal = page => page.getByRole('status');
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
async function shot(page, filename, settle = 540) {
  await page.evaluate(() => document.fonts.ready);
  // Let native animations finish without fast-forwarding the recording.
  await pause(settle);
  await page.screenshot({ path: join(directory, filename), fullPage: true });
}

try {
  const capture = await makePage({ recordVideo: { dir: process.env.BYTEDEPTH_VIDEO_SCRATCH ?? directory, size: view } }, true);
  const { page, context, startedAt } = capture;
  await page.goto(base + '/play/');
  const play = page.getByRole('button', { name: 'Play Daily', exact: true });
  await play.waitFor();
  await shot(page, '01-landing.png');
  await pause(850);
  const audioOffsetMs = Math.round(performance.now() - startedAt);
  await page.getByRole('button', { name: 'Sound', exact: true }).click();
  await page.waitForFunction(() => window.expeditionRecordingStarted());
  await play.click();
  const ids = dailyRound(day);
  const world = page.getByRole('region', { name: 'Expedition world' });
  for (const [index, id] of ids.entries()) {
    const prompt = bank.get(id);
    const input = getInput(page);
    await page.getByRole('heading', { name: prompt.title }).waitFor();
    if (index === 0) {
      await shot(page, '02-daily.png');
      await shot(page, 'world-1-launch.png');
    }
    if (index === 0) {
      await input.fill('banana');
      await input.press('Enter');
      await page.getByText('Try again!', { exact: false }).waitFor();
      await shot(page, '04-retry.png');
      await page.getByText('10s', { exact: true }).waitFor();
      await shot(page, '20-nervous.png', 0);
      await page.getByText('5s', { exact: true }).waitFor();
      await shot(page, '21-panic.png', 0);
    } else await pause(850);
    const expectedRank = index === 1 ? 4 : 5;
    const miss = index === ids.length - 1;
    const guess = miss ? 'banana' : prompt.answers.find(answer => answer.rank === expectedRank).answer;
    await input.pressSequentially(guess, { delay: 66 });
    await page.getByRole('button', { name: 'Submit', exact: true }).click();
    if (miss) {
      await page.getByText('Try again!', { exact: false }).waitFor();
      await getReveal(page).getByText('Time’s up', { exact: true }).waitFor();
    } else await getReveal(page).getByText(ranks[expectedRank].name, { exact: true }).waitFor();
    if (!miss) await getReveal(page).getByText(`+${ranks[expectedRank].points} pts`, { exact: true }).waitFor();
    if (index < environments.length - 1) {
      const sector = environments[index + 1];
      await world.getByRole('heading', { name: sector.name }).waitFor();
      await shot(page, `world-${index + 2}-${sector.id}.png`, 1690);
    }
    await pause(1750);
    await page.getByRole('button', { name: index === ids.length - 1 ? 'See results' : 'Next prompt' }).click();
  }
  await page.getByRole('heading', { name: 'Round complete' }).waitFor();
  await page.getByText('585 / 700', { exact: true }).waitFor();
  await shot(page, '05-results.png');
  await pause(1400);
  await page.getByRole('button', { name: 'Review answers' }).click();
  await shot(page, '17-answer-review.png');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Log', exact: true }).click();
  await page.getByRole('dialog', { name: 'Discovery Log' }).locator('summary').first().click();
  await shot(page, '18-discovery-log.png');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Statistics' }).click();
  await page.getByRole('dialog', { name: 'Your statistics' }).waitFor();
  await shot(page, '06-statistics.png');
  await pause(1300);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Audio settings' }).click();
  await page.getByRole('slider', { name: 'Music volume' }).waitFor();
  await shot(page, '09-audio-mixer.png');
  await pause(1200);
  const sound = await page.evaluate(() => window.finishExpeditionRecording());
  assert.ok(sound.length > 10000);
  await writeFile(join(directory, 'recorded-audio.webm'), Uint8Array.from(sound));
  await writeFile(join(directory, 'recorded-audio-offset.txt'), String(audioOffsetMs));
  const video = page.video();
  await context.close();
  await video.saveAs(join(directory, 'gameplay-real-time.webm'));

  const rarities = await makePage();
  await rarities.page.goto(base + '/play/');
  await rarities.page.getByRole('button', { name: 'Play Daily', exact: true }).click();
  const guesses = ['Apple Calendar', 'ISBN', 'Hash lookup', 'Unpair device', 'Property-based testing', 'BRL-CAD', 'banana'];
  for (const [index, id] of ids.entries()) {
    await getInput(rarities.page).fill(guesses[index]);
    await getInput(rarities.page).press('Enter');
    const revealed = getReveal(rarities.page);
    if (index < ranks.length) {
      const rank = ranks[index];
      const found = matchedAnswer(id, submitAnswer(id, guesses[index]));
      assert.equal(found?.rank, index);
      await revealed.getByText(rank.name, { exact: true }).waitFor();
      await revealed.getByText(`+${rank.points} pts`, { exact: true }).waitFor();
      await shot(rarities.page, `reveal-${index + 1}-${rank.name.toLowerCase()}.png`, 1680);
      await rarities.page.getByRole('button', { name: 'Next prompt' }).click();
    } else {
      await rarities.page.getByText('Try again!', { exact: false }).waitFor();
      await shot(rarities.page, '04-incorrect.png');
    }
  }
  await rarities.context.close();

  const help = await makePage();
  await help.page.goto(base + '/play/');
  await help.page.getByRole('button', { name: 'How to play' }).click();
  await shot(help.page, '13-how-to-play.png');
  await help.context.close();

  const side = await makePage();
  await side.page.goto(base + '/play/');
  await side.page.getByRole('button', { name: 'Play Unlimited', exact: true }).click();
  await getInput(side.page).waitFor();
  await shot(side.page, '03-unlimited.png');
  await side.context.close();

  const typo = await makePage();
  await typo.page.clock.setFixedTime(new Date('2026-12-05T21:15:00Z'));
  await typo.page.goto(base + '/play/');
  await typo.page.getByRole('button', { name: 'Play Daily', exact: true }).click();
  await getInput(typo.page).fill('Googel Sheets');
  await getInput(typo.page).press('Enter');
  await typo.page.getByRole('button', { name: 'Confirm answer' }).waitFor();
  await getInput(typo.page).press('Enter');
  await getReveal(typo.page).getByText('Spelling corrected', { exact: false }).waitFor();
  await shot(typo.page, '07-autocorrect.png');
  await typo.context.close();

  const timer = await makePage();
  await timer.page.goto(base + '/play/');
  await timer.page.getByRole('button', { name: 'Play Daily', exact: true }).click();
  await timer.page.getByRole('timer', { name: 'Seconds left' }).getByText('20s').waitFor();
  await timer.page.clock.fastForward(26000);
  await getReveal(timer.page).getByText('Time’s up', { exact: true }).waitFor();
  await shot(timer.page, '14-timeout.png');
  await timer.page.getByRole('button', { name: 'Next prompt' }).click();
  await timer.page.getByRole('button', { name: 'Question timer' }).click();
  await timer.page.getByText('Untimed', { exact: true }).waitFor();
  await shot(timer.page, '15-untimed.png');
  await timer.context.close();

  const mobile = await makePage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  await mobile.page.goto(base + '/play/');
  await shot(mobile.page, '10-mobile-start.png');
  await mobile.page.getByRole('button', { name: 'Play Daily', exact: true }).click();
  await getInput(mobile.page).waitFor();
  await getInput(mobile.page).blur();
  await shot(mobile.page, '08-mobile.png');
  await getInput(mobile.page).fill('Apple Calendar');
  await getInput(mobile.page).press('Enter');
  await getReveal(mobile.page).getByText('Bit', { exact: true }).waitFor();
  await shot(mobile.page, '11-mobile-reveal.png');
  for (let i = 0; i < 6; i++) {
    await mobile.page.getByRole('button', { name: 'Next prompt' }).click();
    await mobile.page.getByRole('button', { name: 'Skip prompt' }).click();
  }
  await mobile.page.getByRole('button', { name: 'See results' }).click();
  await mobile.page.getByRole('heading', { name: 'Round complete' }).waitFor();
  await shot(mobile.page, '12-mobile-results.png');
  await mobile.page.getByText('Review answers', { exact: true }).click();
  await shot(mobile.page, '16-mobile-review.png');
  await mobile.page.keyboard.press('Escape');
  await mobile.page.getByRole('button', { name: 'Log', exact: true }).click();
  await mobile.page.getByRole('dialog', { name: 'Discovery Log' }).locator('summary').first().click();
  await shot(mobile.page, '19-mobile-log.png');
  await mobile.context.close();
  console.log('Captured all six ranks, correct and incorrect answers, autocorrect, both modes, results, statistics, mobile, and a complete 585-point Daily round with music, answer effects, and a deliberate miss across all seven sectors.');
} finally {
  await browser.close();
}
