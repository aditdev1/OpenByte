import { personalStats, decodeProgress } from './legacy/storage.ts';
import { ROUND_SIZE } from './game.ts';
import { freshProgress } from './storage.ts';

export function migrateProgress(raw: string) {
  const old = decodeProgress(raw);
  const progress = { ...freshProgress(), sound: old.sound, totals: old.totals };
  for (const [date, round] of Object.entries(old.daily)) {
    if (round.answers.length !== ROUND_SIZE) continue;
    progress.archive[date] = personalStats({ ...old, daily: { [date]: round } }, date).daily;
  }
  return progress;
}
