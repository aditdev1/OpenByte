import { dailyIds } from './daily-v1.ts';
import { questions, ranks, type Question, type Rank } from './questions.ts';

export const ROUND_SIZE = 7;
export const MAX_SCORE = ROUND_SIZE * ranks[5].points;
const DAY_MS = 86_400_000;
export const bank = new Map(questions.map(question => [question.id, question]));
const dailyPool = dailyIds.map(id => bank.get(id)!);
export type Mode = 'daily' | 'unlimited';
export type Mark = 'correct' | 'corrected' | 'missed' | 'skipped';
export type Outcome = { mark: Mark; guess: string };
export type Round = { ids: string[]; answers: Outcome[] };

export function dayKey(now = Date.now()) {
  return new Date(now).toISOString().slice(0, 10);
}

export function nextDaily(now: number) {
  const seconds = Math.max(0, Math.ceil((DAY_MS - now % DAY_MS) / 1000));
  return [Math.floor(seconds / 3600), Math.floor(seconds % 3600 / 60), seconds % 60]
    .map(value => String(value).padStart(2, '0')).join(':');
}

import { buildRecognizer } from '../recognition.ts';
const matchLegacy = buildRecognizer(questions);
export function recognize(id: string, input: string): Exclude<Mark, 'skipped'> {
  const match = matchLegacy(input);
  return match?.id === id ? match.mark : 'missed';
}

function shuffled<T>(items: readonly T[], random: () => number) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ seed >>> 15, 1 | seed);
    value = value + Math.imul(value ^ value >>> 7, 61 | value) ^ value;
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}

function select(pool: Question[], random: () => number, singularity: boolean) {
  const order: Rank[] = singularity ? [5, 5, 5, 5, 5, 5, 5]
    : [0, 1, 2, 3, 4, 5, (1 + Math.floor(random() * 4)) as Rank].sort((a, b) => a - b) as Rank[];
  const available = shuffled(pool, random);
  const usedTopics = new Set<string>();
  return order.map(rank => {
    let index = available.findIndex(q => q.rank === rank && !usedTopics.has(q.category));
    if (index === -1) index = available.findIndex(q => q.rank === rank);
    const [question] = available.splice(index, 1);
    usedTopics.add(question.category);
    return question.id;
  });
}

export function dailyRound(day: string) {
  const serial = Date.parse(`${day}T00:00:00Z`) / DAY_MS;
  return select(dailyPool, seeded(serial ^ 0x425944), false);
}

export function unlimitedRound(day: string, singularity = false, random = Math.random) {
  const active = new Set(dailyRound(day));
  return select(questions.filter(q => !active.has(q.id)), random, singularity);
}

export function isCorrect(mark: Mark) {
  return mark === 'correct' || mark === 'corrected';
}

export function roundScore(round: Round) {
  return round.answers.reduce((total, answer, i) => total +
    (isCorrect(answer.mark) ? ranks[bank.get(round.ids[i])!.rank].points : 0), 0);
}

export function roundCeiling(ids: string[]) {
  return ids.reduce((total, id) => total + ranks[bank.get(id)!.rank].points, 0);
}

export function shareResult(round: Round, mode: Mode, day: string) {
  const tiles = round.answers.map((answer, i) => isCorrect(answer.mark)
    ? ranks[bank.get(round.ids[i])!.rank].share : '⬛').join('');
  return `ByteDepth · ${mode === 'daily' ? day : 'Unlimited'}\n${roundScore(round)}/${roundCeiling(round.ids)} points\n${tiles}\nhttps://openbyte-np.org/play/`;
}
