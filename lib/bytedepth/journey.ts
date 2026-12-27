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

// Google Forms is the organization's private response inbox. The responder form
// is public, but response summaries are disabled and email collection is off.
const reportBase = 'https://docs.google.com/forms/d/e/1FAIpQLSdiYqq0Kuu-K-Fb2UivJxw3FR2uaia6a2QVN_Hf7g3Hfta--Q';
export const reportAction = reportBase + '/formResponse';
export function reportFields(question: string, guess: string) {
  return { 'entry.1914128129': question, 'entry.1631440215': guess.trim().slice(0, 120) };
}
export function reportLink(question: string, guess: string) {
  return reportBase + '/viewform?' + new URLSearchParams({ usp: 'pp_url', ...reportFields(question, guess) });
}
