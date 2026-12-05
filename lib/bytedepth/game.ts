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

export function normalize(value: string) {
  return value.normalize('NFC').toLowerCase().trim()
    .replace(/[’‘]/g, "'")
    .replace(/(?<=\p{L})'(?=\p{L})/gu, '')
    .replace(/[\p{Dash_Punctuation}\s]+/gu, ' ');
}

// Restricted Damerau–Levenshtein (optimal string alignment).
export function editDistance(a: string, b: string) {
  const left = Array.from(a);
  const right = Array.from(b);
  const rows = Array.from({ length: left.length + 1 }, (_, i) =>
    Array.from({ length: right.length + 1 }, (_, j) => i === 0 ? j : j === 0 ? i : 0));
  for (let i = 1; i <= left.length; i++) {
    for (let j = 1; j <= right.length; j++) {
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + Number(left[i - 1] !== right[j - 1]));
      if (i > 1 && j > 1 && left[i - 1] === right[j - 2] && left[i - 2] === right[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[left.length][right.length];
}

const letters = /^[\p{L} ]+$/u;

export function buildRecognizer(entries: Pick<Question, 'id' | 'answer' | 'aliases'>[]) {
  const lexicon = new Map<string, Set<string>>();
  for (const question of entries) {
    for (const term of [question.answer, ...question.aliases]) {
      const key = normalize(term);
      if (!lexicon.has(key)) lexicon.set(key, new Set());
      lexicon.get(key)!.add(question.id);
    }
  }

  return function recognize(id: string, input: string): Exclude<Mark, 'skipped'> {
    const guess = normalize(input);
    if (!guess || guess.length > 120) return 'missed';
    const exact = lexicon.get(guess);
    if (exact) return exact.size === 1 && exact.has(id) ? 'correct' : 'missed';
    if (guess.length < 5 || !letters.test(guess) || new Set(guess.replaceAll(' ', '')).size < 3) return 'missed';

    let nearest = Infinity;
    const owners = new Set<string>();
    for (const [term, ids] of lexicon) {
      if (term.length < 5 || !letters.test(term) || Math.abs(term.length - guess.length) > 2) continue;
      const distance = editDistance(guess, term);
      const limit = Math.min(term.length, guess.length) >= 12 ? 2 : 1;
      if (distance > limit || distance > nearest) continue;
      if (distance < nearest) owners.clear();
      nearest = distance;
      for (const owner of ids) owners.add(owner);
    }
    return owners.size === 1 && owners.has(id) ? 'corrected' : 'missed';
  };
}

export const recognize = buildRecognizer(questions);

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
