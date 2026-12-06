import { bank, dailyRound, dayKey, isCorrect, MAX_SCORE, ROUND_SIZE, roundScore, type Outcome, type Round } from './game.ts';

export const STORAGE_KEY = 'openbyte.bytedepth.v1';
type Totals = { rounds: number; high: number; correct: number; ranks: number[] };
export type Progress = { daily: Record<string, Round>; unlimited: Round | null; totals: Totals; sound: boolean };
export const freshProgress = (): Progress => ({
  daily: {}, unlimited: null, totals: { rounds: 0, high: 0, correct: 0, ranks: [0, 0, 0, 0, 0, 0] }, sound: false,
});

function parseRound(value: unknown): Round | null {
  if (!value || typeof value !== 'object' || !('ids' in value) || !('answers' in value)) return null;
  const { ids, answers } = value;
  if (!Array.isArray(ids) || ids.length !== ROUND_SIZE || new Set(ids).size !== ROUND_SIZE ||
      !ids.every(id => typeof id === 'string' && bank.has(id)) || !Array.isArray(answers) || answers.length > ROUND_SIZE) return null;
  if (!answers.every(a => a && ['correct', 'corrected', 'missed', 'skipped'].includes(a.mark) &&
    typeof a.guess === 'string' && a.guess.length <= 120)) return null;
  return { ids, answers };
}

export function decodeProgress(raw: string | null): Progress {
  const clean = freshProgress();
  try {
    const data = JSON.parse(raw ?? 'null');
    if (!data || typeof data !== 'object') return clean;
    for (const [day, value] of Object.entries(data.daily ?? {})) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(Date.parse(day))) continue;
      const round = parseRound(value);
      if (round && round.ids.every((id, i) => id === dailyRound(day)[i])) clean.daily[day] = round;
    }
    clean.unlimited = parseRound(data.unlimited);
    clean.sound = data.sound === true;
    const natural = (n: unknown): n is number => typeof n === 'number' && Number.isSafeInteger(n) && n >= 0;
    const totals = data.totals;
    if (totals && natural(totals.rounds) && natural(totals.high) && totals.high <= MAX_SCORE && natural(totals.correct) &&
      Array.isArray(totals.ranks) && totals.ranks.length === 6 && totals.ranks.every(natural)) clean.totals = totals;
  } catch { /* Storage can be unavailable or malformed. */ }
  return clean;
}

export function recordUnlimited(progress: Progress, round: Round, answer: Outcome): Progress {
  if (round.answers.length >= ROUND_SIZE) return progress;
  const updated = { ...round, answers: [...round.answers, answer] };
  return { ...progress, unlimited: updated,
    totals: updated.answers.length === ROUND_SIZE ? accumulate(progress.totals, updated) : progress.totals };
}

function accumulate(totals: Totals, round: Round): Totals {
  const distribution = [...totals.ranks];
  let correct = totals.correct;
  round.answers.forEach((answer, i) => {
    if (!isCorrect(answer.mark)) return;
    correct++;
    distribution[bank.get(round.ids[i])!.rank]++;
  });
  return { rounds: totals.rounds + 1, high: Math.max(totals.high, roundScore(round)), correct, ranks: distribution };
}

export function personalStats(progress: Progress, day: string) {
  const completed = Object.entries(progress.daily).filter(([date, round]) => date <= day && round.answers.length === ROUND_SIZE);
  const dates = new Set(completed.map(([date]) => date));
  let cursor = Date.parse(day);
  if (!dates.has(day)) cursor -= 86_400_000;
  let streak = 0;
  while (dates.has(dayKey(cursor))) {
    streak++;
    cursor -= 86_400_000;
  }
  const daily = completed.reduce((totals, [, round]) => accumulate(totals, round), freshProgress().totals);
  return { streak, daily, unlimited: progress.totals,
    distribution: daily.ranks.map((n, i) => n + progress.totals.ranks[i]) };
}
