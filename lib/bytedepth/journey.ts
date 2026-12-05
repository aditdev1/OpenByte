import { MAX_SCORE } from './game.ts';

export const environments = [
  { id: 'launch', name: 'Launch Deck', at: 0, signal: '#82e3d6', sky: '#12313e', horizon: '#286575', floor: '#122936' },
  { id: 'copper', name: 'Copper District', at: 65, signal: '#ffca91', sky: '#2c2136', horizon: '#8d5148', floor: '#241e2b' },
  { id: 'crystal', name: 'Crystal Works', at: 150, signal: '#b5adff', sky: '#181b39', horizon: '#4f478b', floor: '#232743' },
  { id: 'relay', name: 'Relay River', at: 240, signal: '#83ebc7', sky: '#103337', horizon: '#29796e', floor: '#112c31' },
  { id: 'orbit', name: 'Orbit Array', at: 345, signal: '#a0ceff', sky: '#111b31', horizon: '#394c82', floor: '#181b31' },
  { id: 'archive', name: 'Black Archive', at: 465, signal: '#f0afce', sky: '#20182f', horizon: '#664365', floor: '#221b2f' },
  { id: 'core', name: 'Core Gate', at: 585, signal: '#ffd98e', sky: '#211e2d', horizon: '#896234', floor: '#282132' },
] as const;

export function journeyPosition(points: number) {
  const score = Math.min(MAX_SCORE, Math.max(0, points));
  const index = environments.findLastIndex(world => score >= world.at);
  const world = environments[index];
  const next = environments[index + 1];
  const span = (next?.at ?? MAX_SCORE) - world.at;
  return { world, index, next, progress: (score - world.at) / span, score };
}

export const QUESTION_SECONDS = 60;

export function remainingSeconds(deadline: number, now: number) {
  return Math.max(0, Math.min(QUESTION_SECONDS, Math.ceil((deadline - now) / 1000)));
}

export function reportLink(question: string, guess: string) {
  const message = `ByteDepth prompt: ${question}\nSuggested answer: ${guess}\n\nWhy it fits (a source is helpful):\n`;
  return `mailto:team@openbyte-np.org?subject=${encodeURIComponent('ByteDepth answer suggestion')}&body=${encodeURIComponent(message)}`;
}
