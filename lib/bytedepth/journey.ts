import { MAX_SCORE } from './game.ts';

export const environments = [
  { id: 'launch', name: 'Launch Deck', at: 0, signal: '#82e3d6' },
  { id: 'copper', name: 'Copper District', at: 65, signal: '#ffca91' },
  { id: 'crystal', name: 'Crystal Works', at: 150, signal: '#b5adff' },
  { id: 'relay', name: 'Relay River', at: 240, signal: '#83ebc7' },
  { id: 'orbit', name: 'Orbit Array', at: 345, signal: '#a0ceff' },
  { id: 'archive', name: 'Black Archive', at: 465, signal: '#f0afce' },
  { id: 'core', name: 'Core Gate', at: 585, signal: '#ffd98e' },
] as const;

export function journeyPosition(points: number) {
  const score = Math.min(MAX_SCORE, Math.max(0, points));
  const index = environments.findLastIndex(world => score >= world.at);
  const world = environments[index];
  const next = environments[index + 1];
  const span = (next?.at ?? MAX_SCORE) - world.at;
  return { world, index, next, progress: (score - world.at) / span, score };
}

export const QUESTION_SECONDS = 20;

export function remainingSeconds(deadline: number, now: number) {
  return Math.max(0, Math.min(QUESTION_SECONDS, Math.ceil((deadline - now) / 1000)));
}

export function reportLink(question: string, guess: string) {
  const message = `ByteDepth prompt: ${question}\nSuggested answer: ${guess}\n\nWhy it fits (a source is helpful):\n`;
  return `mailto:team@openbyte-np.org?subject=${encodeURIComponent('ByteDepth answer suggestion')}&body=${encodeURIComponent(message)}`;
}
