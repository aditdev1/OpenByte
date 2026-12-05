import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bank, buildRecognizer, dailyRound, dayKey, nextDaily, normalize, recognize, roundCeiling, roundScore, shareResult, unlimitedRound } from '../lib/bytedepth/game.ts';
import { questions, ranks } from '../lib/bytedepth/questions.ts';
import { decodeProgress, freshProgress, personalStats, recordUnlimited } from '../lib/bytedepth/storage.ts';

const allCorrect = ids => ({ ids, answers: ids.map(id => ({ guess: bank.get(id).answer, mark: 'correct' })) });

test('the bank has distinct prompts, IDs, and explained answers with source references', () => {
  assert.ok(questions.length >= 150);
  assert.equal(bank.size, questions.length);
  assert.equal(new Set(questions.map(q => q.clue)).size, questions.length);
  assert.equal(new Set(questions.map(q => q.category)).size, 12);
  const terms = new Map();
  for (const question of questions) {
    assert.ok(question.explanation.length >= 30);
    assert.equal(new URL(question.source).protocol, 'https:');
    for (const term of [question.answer, ...question.aliases]) {
      assert.equal(recognize(question.id, term.toUpperCase()), 'correct');
      const normalized = normalize(term);
      assert.ok(!terms.has(normalized) || terms.get(normalized) === question.id, `Conflicting ownership of ${term}`);
      terms.set(normalized, question.id);
    }
  }
});

test('spelling correction accepts nearby omissions, insertions and swaps with conservative limits', () => {
  for (const guess of ['firewal', 'firewalll', 'ifreWall']) assert.equal(recognize('firewall', guess), 'corrected');
  for (const guess of ['aaaaaa', 'x1r3wall', 'fire', 'super firewall', '   ', 'z'.repeat(121)]) assert.equal(recognize('firewall', guess), 'missed');
  assert.equal(recognize('http', 'htpt'), 'missed');
  assert.equal(recognize('forward-kinematics', 'froward kinematcis'), 'corrected');
  assert.equal(recognize('forward-kinematics', 'frowadr kinematcis'), 'missed');
});

test('symbolic answers, aliases, and known wrong answers retain their identity', () => {
  assert.equal(recognize('cpp', ' C++ '), 'correct');
  assert.equal(recognize('cpp', ' C PLUS PLUS '), 'correct');
  assert.equal(recognize('cpp', 'C+'), 'missed');
  assert.equal(recognize('cpp', 'C#'), 'missed');
  assert.equal(recognize('csharp', 'c sharp'), 'correct');
  assert.equal(recognize('dotnet', '.nEt'), 'correct');
  assert.equal(recognize('dotnet', 'NET'), 'missed');
  assert.equal(recognize('dfs', 'BFS'), 'missed');
});

test('equally plausible typo matches are rejected across the answer lexicon', () => {
  const match = buildRecognizer([{ id: 'cleat', answer: 'cleat', aliases: [] }, { id: 'clear', answer: 'clear', aliases: [] }]);
  assert.equal(match('clear', 'cleas'), 'missed');
  assert.equal(match('cleat', 'cleas'), 'missed');
  assert.equal(match('clear', 'cleat'), 'missed');
  assert.equal(match('clear', 'clearr'), 'corrected');
});

test('Daily is deterministic across time zones, with a frozen schedule and a UTC reset', () => {
  const day = '2026-12-05';
  assert.deepEqual(dailyRound(day), ['robot', 'bubble-sort', 'deadlock', 'acid', 'smalltalk', 'bloom', 'miller']);
  assert.notDeepEqual(dailyRound(day), dailyRound('2026-12-06'));
  const instant = Date.parse('2026-12-05T19:00:00-05:00');
  assert.equal(dayKey(instant - 1), day);
  assert.equal(nextDaily(instant - 1), '00:00:01');
  assert.equal(dayKey(instant), '2026-12-06');
  assert.equal(nextDaily(instant), '24:00:00');
});

test('rounds cover distinct clues and ranks, with no Daily overlap', () => {
  const possible = new Set();
  for (let i = 0; i < 730; i++) {
    const date = dayKey(Date.UTC(2026, 0, 1 + i));
    const daily = dailyRound(date);
    for (const ids of [daily, unlimitedRound(date)]) {
      assert.equal(new Set(ids).size, 7);
      assert.deepEqual([...new Set(ids.map(id => bank.get(id).rank))], [0, 1, 2, 3, 4, 5]);
      assert.ok(new Set(ids.map(id => bank.get(id).category)).size >= 5);
    }
    for (const singularity of [false, true]) {
      const ids = unlimitedRound(date, singularity);
      assert.equal(new Set(ids).size, 7);
      assert.ok(ids.every(id => !daily.includes(id)));
      if (singularity) assert.equal(roundCeiling(ids), 700);
      else possible.add(ids.join(','));
    }
  }
  assert.ok(possible.size > 700);
});

test('scores use the six rank values, skips score zero, and share cards omit answers', () => {
  assert.deepEqual(ranks.map(rank => rank.points), [10, 15, 30, 60, 85, 100]);
  const ids = unlimitedRound('2026-12-05', true);
  const round = allCorrect(ids);
  assert.equal(roundScore(round), 700);
  round.answers[0].mark = 'missed';
  round.answers[1].mark = 'skipped';
  round.answers[2].mark = 'corrected';
  assert.equal(roundScore(round), 500);
  const share = shareResult(round, 'unlimited', '2026-12-05');
  assert.match(share, /500\/700 points\n⬛⬛🟥🟥🟥🟥🟥/);
  assert.ok(ids.every(id => !share.includes(bank.get(id).answer)));
});

test('persistence retains attempts, high scores and distribution, and rejects invalid records', () => {
  let state = freshProgress();
  const round = allCorrect(unlimitedRound('2026-12-05', true));
  state.unlimited = { ids: round.ids, answers: [] };
  state.sound = true;
  for (const answer of round.answers) state = recordUnlimited(state, state.unlimited, answer);
  assert.deepEqual(decodeProgress(JSON.stringify(state)), state);
  assert.deepEqual(recordUnlimited(state, state.unlimited, round.answers[0]), state);
  assert.deepEqual(state.totals, { rounds: 1, high: 700, correct: 7, ranks: [0, 0, 0, 0, 0, 7] });
  assert.deepEqual(decodeProgress('invalid'), freshProgress());
  assert.equal(decodeProgress('{"unlimited":{"ids":["unknown"],"answers":[]}}').unlimited, null);
});

test('Daily streak stays alive until the next date is missed and ignores incomplete rounds', () => {
  const state = freshProgress();
  for (const day of ['2026-12-04', '2026-12-05']) state.daily[day] = allCorrect(dailyRound(day));
  state.daily['2026-12-06'] = { ids: dailyRound('2026-12-06'), answers: [] };
  assert.equal(personalStats(state, '2026-12-06').streak, 2);
  assert.equal(personalStats(state, '2026-12-07').streak, 0);
  const stats = personalStats(decodeProgress(JSON.stringify(state)), '2026-12-05');
  assert.equal(stats.daily.rounds, 2);
  assert.equal(stats.daily.correct, 14);
  assert.equal(stats.daily.high, Math.max(...['2026-12-04', '2026-12-05'].map(day => roundCeiling(dailyRound(day)))));
});
