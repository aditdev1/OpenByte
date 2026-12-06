import { readDiscoveries, recordDiscovery, type Discovery } from './discoveries.ts';
import { readAudioMix, type AudioMix } from './audio-mix.ts';
import { appendOutcome, bank, dailyRound, DAY_MS, matchedAnswer, MAX_SCORE, ROUND_SIZE, roundScore, type Outcome, type Round } from './game.ts';

export const STORAGE_KEY = 'openbyte.bytedepth.v2';
export const UNLIMITED_HISTORY_SIZE = ROUND_SIZE * 3;
export const LEGACY_KEY = 'openbyte.bytedepth.v1';
export type Totals = { rounds: number; high: number; correct: number; ranks: number[] };
export type Progress = {
  daily: Record<string, Round>; unlimited: Round | null; totals: Totals; sound: boolean; audioMix: AudioMix;
  archive: Record<string, Totals>; recent: string[]; timed: boolean; discoveries: Discovery[];
};

const emptyTotals = (): Totals => ({ rounds: 0, high: 0, correct: 0, ranks: [0, 0, 0, 0, 0, 0] });
export const freshProgress = (): Progress => ({ daily: {}, unlimited: null, totals: emptyTotals(), sound: false, audioMix: readAudioMix(null), archive: {}, recent: [], timed: true, discoveries: [] });

const dateKey = (day: string) => /^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isFinite(Date.parse(day));

function parseRound(value: unknown): Round | null {
  if (!value || typeof value !== 'object' || !('ids' in value) || !('answers' in value)) return null;
  const { ids, answers } = value;
  if (!Array.isArray(ids) || ids.length !== ROUND_SIZE || new Set(ids).size !== ROUND_SIZE ||
      !ids.every(id => typeof id === 'string' && bank.has(id)) || !Array.isArray(answers) || answers.length > ROUND_SIZE) return null;
  if (!answers.every((outcome, i) => outcome && typeof outcome.guess === 'string' && outcome.guess.length <= 120 &&
      (outcome.mark === 'correct' || outcome.mark === 'corrected'
        ? matchedAnswer(ids[i], outcome)
        : (outcome.mark === 'missed' || outcome.mark === 'skipped' || outcome.mark === 'timeout') && outcome.answerId === undefined))) return null;
  const deadline = 'deadline' in value ? value.deadline : undefined;
  return typeof deadline === 'number' && deadline > 0 && Number.isSafeInteger(deadline) && answers.length < ROUND_SIZE
    ? { ids, answers, deadline } : { ids, answers };
}

function isTotals(value: unknown): value is Totals {
  if (!value || typeof value !== 'object') return false;
  const totals = value as Totals;
  const natural = (n: unknown): n is number => typeof n === 'number' && Number.isSafeInteger(n) && n >= 0;
  return natural(totals.rounds) && natural(totals.high) && totals.high <= MAX_SCORE && natural(totals.correct) &&
    Array.isArray(totals.ranks) && totals.ranks.length === 6 && totals.ranks.every(natural);
}

export function decodeProgress(raw: string | null): Progress {
  const clean = freshProgress();
  try {
    const data = JSON.parse(raw ?? 'null');
    if (!data || typeof data !== 'object') return clean;
    for (const [day, value] of Object.entries(data.daily ?? {})) {
      if (!dateKey(day)) continue;
      const round = parseRound(value);
      if (round && round.ids.every((id, i) => id === dailyRound(day)[i])) clean.daily[day] = round;
    }
    for (const [day, totals] of Object.entries(data.archive ?? {})) {
      if (dateKey(day) && isTotals(totals) && totals.rounds === 1) clean.archive[day] = totals;
    }
    clean.unlimited = parseRound(data.unlimited);
    clean.discoveries = readDiscoveries(data.discoveries, clean.daily, clean.unlimited);
    if (Array.isArray(data.recent)) {
      clean.recent = data.recent.slice(0, UNLIMITED_HISTORY_SIZE).filter((id: unknown): id is string => typeof id === 'string' && bank.has(id));
    }
    clean.sound = data.sound === true;
    clean.audioMix = readAudioMix(data.audioMix);
    clean.timed = data.timed !== false;
    if (isTotals(data.totals)) clean.totals = data.totals;
  } catch { /* Malformed records fall back to an empty game. */ }
  return clean;
}

export function mergeTotals(left: Totals, right: Totals): Totals {
  return {
    rounds: left.rounds + right.rounds, high: Math.max(left.high, right.high), correct: left.correct + right.correct,
    ranks: left.ranks.map((count, i) => count + right.ranks[i]),
  };
}

function tally(round: Round): Totals {
  const totals = { ...emptyTotals(), rounds: 1, high: roundScore(round) };
  round.answers.forEach((outcome, i) => {
    const answer = matchedAnswer(round.ids[i], outcome);
    if (!answer) return;
    totals.correct++;
    totals.ranks[answer.rank]++;
  });
  return totals;
}

export function recordDaily(progress: Progress, day: string, round: Round, outcome: Outcome): Progress {
  if (round.answers.length >= ROUND_SIZE) return progress;
  return {
    ...progress,
    daily: { ...progress.daily, [day]: appendOutcome(round, outcome) },
    discoveries: recordDiscovery(progress.discoveries, round.ids[round.answers.length], outcome),
  };
}

export function recordUnlimited(progress: Progress, round: Round, outcome: Outcome): Progress {
  if (round.answers.length >= ROUND_SIZE) return progress;
  const updated = appendOutcome(round, outcome);
  return { ...progress, unlimited: updated,
    discoveries: recordDiscovery(progress.discoveries, round.ids[round.answers.length], outcome),
    totals: updated.answers.length === ROUND_SIZE ? mergeTotals(progress.totals, tally(updated)) : progress.totals };
}

export function personalStats(progress: Progress, day: string) {
  const completed = { ...progress.archive };
  for (const [date, round] of Object.entries(progress.daily)) {
    if (round.answers.length === ROUND_SIZE) completed[date] = mergeTotals(completed[date] ?? emptyTotals(), tally(round));
  }
  let cursor = Date.parse(day);
  if (!completed[day]) cursor -= DAY_MS;
  let streak = 0;
  while (completed[new Date(cursor).toISOString().slice(0, 10)]) {
    streak++;
    cursor -= DAY_MS;
  }
  const daily = Object.entries(completed).filter(([date]) => date <= day)
    .reduce((totals, [, item]) => mergeTotals(totals, item), emptyTotals());
  return { streak, daily, unlimited: progress.totals,
    distribution: daily.ranks.map((n, i) => n + progress.totals.ranks[i]) };
}
