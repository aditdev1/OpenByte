import { bank, answerForId, type Outcome, type Round } from './game.ts';

export type Discovery = { promptId: string; answerId: string };

export function findDiscovery({ promptId, answerId }: Discovery) {
  const prompt = bank.get(promptId);
  const answer = answerForId(promptId, answerId);
  return prompt && answer ? { prompt, answer } : null;
}

function uniqueDiscoveries(entries: readonly unknown[]): Discovery[] {
  const keys = new Set<string>();
  const found: Discovery[] = [];
  for (const entry of entries) {
    if (!entry || typeof entry !== 'object' || !('promptId' in entry) || !('answerId' in entry)) continue;
    const { promptId, answerId } = entry;
    if (typeof promptId !== 'string' || typeof answerId !== 'string' || !answerForId(promptId, answerId)) continue;
    const key = JSON.stringify([promptId, answerId]);
    if (keys.has(key)) continue;
    keys.add(key);
    found.push({ promptId, answerId });
  }
  return found;
}

export function recordDiscovery(found: Discovery[], promptId: string, outcome: Outcome): Discovery[] {
  const answerId = outcome.answerId;
  if ((outcome.mark !== 'correct' && outcome.mark !== 'corrected') || !answerId || !answerForId(promptId, answerId) ||
      found.some(entry => entry.promptId === promptId && entry.answerId === answerId)) return found;
  return [{ promptId, answerId }, ...found];
}

export function readDiscoveries(value: unknown, daily: Record<string, Round>, unlimited: Round | null): Discovery[] {
  if (Array.isArray(value)) return uniqueDiscoveries(value);

  // Older saves retain answer identities for Daily and the last Unlimited round.
  const rounds = [
    ...(unlimited ? [unlimited] : []),
    ...Object.keys(daily).sort().reverse().map(day => daily[day]),
  ];
  return uniqueDiscoveries(rounds.flatMap(round => round.answers.map((outcome, i) => ({
    promptId: round.ids[i],
    answerId: outcome.answerId,
  })).reverse()));
}
