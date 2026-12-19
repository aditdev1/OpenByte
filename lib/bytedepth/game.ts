import { extendKnowledge, knowledgePrompts } from './expansion/knowledge/index.ts';
import { atlasPrompts } from './expansion/atlas.ts';
import { culturePrompts } from './expansion/culture.ts';
import { fieldGuide } from './expansion/field-guide.ts';
import { coverage } from './expansion/coverage.ts';
import { playfulCoverage } from './expansion/playful-coverage.ts';
import { playerFeedback } from './expansion/player-feedback.ts';
import { normalize } from './recognition.ts';
import type { Rank } from './ranks.ts';
import { journeyPrompts } from './expansion/journey.ts';
import { methodsExpansion } from './expansion/methods.ts';
import { softwareExpansion } from './expansion/software.ts';
import { systemsExpansion } from './expansion/systems.ts';
import { balancedRound } from './rotation.ts';
import { methods } from './methods.ts';
import type { Group, Prompt } from './prompts.ts';
import { ranks } from './ranks.ts';
import { buildRecognizer } from './recognition.ts';
import { software } from './software.ts';
import { systems } from './systems.ts';

export const ROUND_SIZE = 7;
export const MAX_SCORE = ROUND_SIZE * ranks[5].points;
export const DAY_MS = 86_400_000;
const expandedRoster = [...software, ...systems, ...methods, ...softwareExpansion, ...systemsExpansion, ...methodsExpansion];
const previousRoster = [...expandedRoster, ...journeyPrompts];
const atlasRoster = [...previousRoster, ...culturePrompts, ...atlasPrompts];
export const prompts = [...atlasRoster, ...knowledgePrompts];
const catalog = new Map(prompts.map(prompt => [prompt.id, prompt]));
const additions = coverage.trim().split(/\n\s*\n/).flatMap(block => {
  const [header, ...rows] = block.split('\n');
  const [id, rank] = header.split(' ');
  return rows.map(row => {
    const [names, explanation] = row.split('|');
    const [answer, ...aliases] = names.split(';');
    return [id, rank, answer, aliases.join(';'), answer + ' ' + explanation + '.'].join('|');
  });
});
for (const row of [...playerFeedback.trim().split('\n'), ...additions, ...fieldGuide.trim().split('\n'), ...playfulCoverage.trim().split('\n')]) {
  const [id, rank, answer, extra, explanation] = row.split('|');
  const prompt = catalog.get(id);
  if (!prompt) throw new Error(`Unknown ByteDepth prompt ${id}`);
  const aliases = extra ? extra.split(';') : [];
  const claimed = new Set(prompt.answers.flatMap(item => [item.answer, ...item.aliases]).map(normalize));
  const existing = prompt.answers.find(item => normalize(item.answer) === normalize(answer) || item.aliases.some(alias => normalize(alias) === normalize(answer)));
  if (existing) existing.aliases.push(...aliases.filter(alias => !claimed.has(normalize(alias))));
  else prompt.answers.push({ id: answer, answer, aliases: aliases.filter(alias => !claimed.has(normalize(alias))), rank: Number(rank) as Rank, explanation });
}
extendKnowledge(prompts);
export const bank = new Map(prompts.map(prompt => [prompt.id, prompt]));
export type Mode = 'daily' | 'unlimited';
export type Outcome = { mark: 'correct' | 'corrected' | 'missed' | 'skipped' | 'timeout'; guess: string; answerId?: string };
export type Round = { ids: string[]; answers: Outcome[]; deadline?: number };

export function clearDeadline({ deadline: _, ...round }: Round): Round {
  return round;
}

export function appendOutcome(round: Round, outcome: Outcome): Round {
  return { ...clearDeadline(round), answers: [...round.answers, outcome] };
}

// Lazily index only recently played questions; keep the catalog itself stable for saved IDs.
const matchers = new Map<string, ReturnType<typeof buildRecognizer>>();
function matcherFor(id: string) {
  const prompt = bank.get(id);
  if (!prompt) return undefined;
  let matcher = matchers.get(id);
  if (matcher) matchers.delete(id);
  else matcher = buildRecognizer(prompt.answers, { titlePunctuation: id.startsWith('atlas-game-') || id === 'knowledge-games' });
  matchers.set(id, matcher);
  if (matchers.size > 24) matchers.delete(matchers.keys().next().value!);
  return matcher;
}
const answerByPrompt = new Map(prompts.map(prompt => [prompt.id, new Map(prompt.answers.map(answer => [answer.id, answer]))]));

export function submitAnswer(promptId: string, input: string): Outcome {
  const guess = input.trim().slice(0, 120);
  if (!guess) return { mark: 'skipped', guess };
  const match = matcherFor(promptId)?.(guess);
  return match ? { mark: match.mark, guess, answerId: match.id } : { mark: 'missed', guess };
}

export function answerForId(promptId: string, answerId: string) {
  return answerByPrompt.get(promptId)?.get(answerId);
}

export function matchedAnswer(promptId: string, outcome?: Outcome) {
  return outcome?.answerId ? answerForId(promptId, outcome.answerId) : undefined;
}

const easternDay = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function dayKey(now = Date.now()) {
  return easternDay.format(now);
}

export function nextDaily(now: number) {
  const today = dayKey(now);
  // Search whole epoch seconds. Eastern calendar days can last 23, 24, or 25 hours.
  let low = Math.floor(now / 1000);
  let high = low + 26 * 3600;
  while (high - low > 1) {
    const middle = Math.floor((low + high) / 2);
    if (dayKey(middle * 1000) === today) low = middle;
    else high = middle;
  }
  const seconds = high - Math.floor(now / 1000);
  return [Math.floor(seconds / 3600), Math.floor(seconds % 3600 / 60), seconds % 60]
    .map(value => String(value).padStart(2, '0')).join(':');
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

const groups: Group[] = ['software', 'systems', 'methods'];
// Stable release roster. New prompts can join Unlimited without changing past Daily rounds.
const dailyRoster = [
  'language', 'linux-distro', 'database', 'kernel', 'web-framework', 'editor', 'runtime',
  'protocol', 'cpu-architecture', 'sensor', 'filesystem', 'component', 'defense',
  'sorting', 'ml', 'data-structure', 'graph-algorithm', 'compression',
];

function select(pool: Prompt[], random: () => number) {
  const buckets = groups.map(group => shuffled(pool.filter(prompt => prompt.group === group), random));
  const extra = shuffled(buckets.filter(bucket => bucket.length >= 3), random)[0];
  const picked = buckets.flatMap(bucket => bucket.slice(0, bucket === extra ? 3 : 2));
  return shuffled(picked, random).map(prompt => prompt.id);
}

// Keep saved Daily rounds from the first release intact. The expanded schedule starts on a UTC Sunday.
const expandedStart = Date.UTC(2026, 11, 6) / DAY_MS;

export function dailyRound(day: string) {
  const serial = Date.parse(`${day}T00:00:00Z`) / DAY_MS;
  if (serial < expandedStart) return select(dailyRoster.map(id => bank.get(id)!), seeded(serial ^ 0x425944));

  const dayOfWeek = (serial - expandedStart) % 7;
  const sunday = serial - dayOfWeek;
  // Freeze all earlier Daily rosters. Review this boundary before any delayed release.
  const cultureStart = Date.UTC(2026, 11, 20) / DAY_MS;
  const knowledgeStart = Date.UTC(2026, 11, 27) / DAY_MS;
  const roster = sunday >= knowledgeStart ? prompts : sunday >= cultureStart ? atlasRoster : sunday >= expandedStart + 7 ? previousRoster : expandedRoster;
  const used = new Set<string>();
  let round: string[] = [];
  for (let i = 0; i <= dayOfWeek; i++) {
    round = balancedRound(roster.filter(prompt => !used.has(prompt.id)), seeded((sunday + i) ^ 0x44455054));
    round.forEach(id => used.add(id));
  }
  return round;
}

export function unlimitedRound(day: string, random = Math.random, recent: readonly string[] = []) {
  const active = new Set(dailyRound(day));
  return balancedRound(prompts.filter(prompt => !active.has(prompt.id)), random, recent);
}

export function roundScore(round: Round) {
  return round.answers.reduce((total, outcome, i) => {
    const answer = matchedAnswer(round.ids[i], outcome);
    return total + (answer ? ranks[answer.rank].points : 0);
  }, 0);
}

export function shareResult(round: Round, mode: Mode, day: string) {
  const tiles = round.answers.map((outcome, i) => {
    const answer = matchedAnswer(round.ids[i], outcome);
    return answer ? ranks[answer.rank].share : '⬛';
  }).join('');
  return `ByteDepth · ${mode === 'daily' ? day : 'Unlimited'}\n${roundScore(round)}/${MAX_SCORE} points\n${tiles}\nhttps://openbyte-np.org/play/`;
}
