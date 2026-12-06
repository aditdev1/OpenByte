import assert from 'node:assert/strict';
import { test } from 'node:test';
import { appendOutcome, bank, dailyRound, roundScore, submitAnswer, unlimitedRound } from '../lib/bytedepth/game.ts';
import { environments, journeyPosition, QUESTION_SECONDS, remainingSeconds, reportLink } from '../lib/bytedepth/journey.ts';
import { decodeProgress, freshProgress, recordUnlimited } from '../lib/bytedepth/storage.ts';

test('each world uses only cumulative points and can be reached in a normal seven-question round', () => {
  const ids = dailyRound('2026-12-06');
  let round = { ids, answers: [] };
  const visited = [journeyPosition(0).world.id];
  for (const id of ids) {
    const rare = bank.get(id).answers.find(item => item.rank === 5);
    round = appendOutcome(round, submitAnswer(id, rare.answer));
    visited.push(journeyPosition(roundScore(round)).world.id);
  }
  assert.deepEqual([...new Set(visited)], environments.map(world => world.id));
  assert.equal(journeyPosition(roundScore(round)).score, 700);
  for (const [i, world] of environments.entries()) {
    assert.equal(journeyPosition(world.at).world.id, world.id);
    if (i > 0) assert.equal(journeyPosition(world.at - 1).world.id, environments[i - 1].id);
  }
  assert.equal(journeyPosition(900).score, 700);
  assert.equal(journeyPosition(-12).score, 0);
});

test('absolute deadlines, timing preferences and timed-out attempts survive browser storage', () => {
  const now = Date.parse('2026-12-06T20:00:00Z');
  const deadline = now + QUESTION_SECONDS * 1000;
  const round = { ids: unlimitedRound('2026-12-06'), answers: [], deadline };
  const saved = decodeProgress(JSON.stringify({ ...freshProgress(), unlimited: round }));
  assert.equal(saved.timed, true);
  assert.equal(saved.unlimited.deadline, deadline);
  assert.equal(remainingSeconds(deadline, now), QUESTION_SECONDS);
  assert.equal(remainingSeconds(deadline, deadline - 1), 1);
  assert.equal(remainingSeconds(deadline, deadline + 1000), 0);
  const timeout = { mark: 'timeout', guess: '' };
  const next = recordUnlimited(saved, saved.unlimited, timeout);
  const resumed = decodeProgress(JSON.stringify({ ...next, timed: false }));
  assert.deepEqual(resumed.unlimited.answers, [timeout]);
  assert.equal(resumed.unlimited.deadline, undefined);
  assert.equal(resumed.timed, false);
  assert.equal(roundScore(resumed.unlimited), 0);
});

test('answer reports use a user-opened email with properly escaped fields', () => {
  const url = new URL(reportLink('Name an app?', 'ABC &bcc=other@example.com'));
  assert.equal(url.protocol, 'mailto:');
  assert.equal(url.pathname, 'team@openbyte-np.org');
  assert.equal(url.searchParams.get('bcc'), null);
  assert.match(url.searchParams.get('body'), /Name an app\?\nSuggested answer: ABC &bcc=other@example.com/);
});

test('every sector has a unique field note with an HTTPS reference', async () => {
  const { SECTOR_NOTES } = await import('../lib/bytedepth/sector-notes.ts');
  assert.deepEqual(Object.keys(SECTOR_NOTES), environments.map(item => item.id));
  assert.equal(new Set(Object.values(SECTOR_NOTES).map(note => note.topic)).size, environments.length);
  for (const note of Object.values(SECTOR_NOTES)) {
    assert.ok(note.fact.length > 35);
    assert.equal(new URL(note.source).protocol, 'https:');
  }
});

test('audio controls restore independently, with safe defaults for older saves', () => {
  const { audioMix, ...legacyProgress } = freshProgress();
  assert.deepEqual(decodeProgress(JSON.stringify(legacyProgress)).audioMix, audioMix);
  assert.deepEqual(decodeProgress(JSON.stringify({ ...legacyProgress, audioMix: { music: -5, effects: 180 } })).audioMix,
    { music: 0, effects: 100 });
  const quiet = { ...legacyProgress, sound: true, audioMix: { music: 0, effects: 37 } };
  assert.deepEqual(decodeProgress(JSON.stringify(quiet)).audioMix, quiet.audioMix);
  assert.equal(decodeProgress(JSON.stringify(quiet)).sound, true);
});

test('everyday additions count under the intended prompt and do not cross prompt boundaries', () => {
  for (const [id, term, expected] of [
    ['inside-computer', 'GPU', 'Graphics card'],
    ['light-message', 'blinker', 'Turn signal'],
    ['measure-distance', 'trundle wheel', 'Measuring wheel'],
    ['display-layout', 'tab bar', 'Tabs'],
    ['book-reader', 'Adobe Reader', 'Adobe Acrobat Reader'],
  ]) {
    const result = submitAnswer(id, term);
    assert.equal(result.mark, 'correct');
    assert.equal(bank.get(id).answers.find(answer => answer.id === result.answerId).answer, expected);
    assert.equal(submitAnswer('calculator-app', term).mark, 'missed');
  }
});

test('recognized discoveries backfill from old saves and survive Unlimited replacement', async () => {
  const { recordDaily } = await import('../lib/bytedepth/storage.ts');
  const ids = dailyRound('2026-12-06');
  const term = bank.get(ids[0]).answers[0].answer;
  const found = submitAnswer(ids[0], term);
  const base = freshProgress();
  const old = decodeProgress(JSON.stringify({ daily: { '2026-12-06': { ids, answers: [found] } } }));
  assert.deepEqual(old.discoveries, [{ promptId: ids[0], answerId: found.answerId }]);
  const round = { ids, answers: [] };
  const next = recordDaily(base, '2026-12-06', round, found);
  const same = recordUnlimited(next, round, found);
  assert.deepEqual(same.discoveries, next.discoveries);
  const other = recordUnlimited(same, round, submitAnswer(ids[0], 'zzzzz'));
  assert.deepEqual(decodeProgress(JSON.stringify(other)).discoveries, next.discoveries);
});
