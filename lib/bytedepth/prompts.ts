import type { Rank } from './ranks.ts';

export type Group = 'software' | 'systems' | 'methods';
export type Answer = { id: string; answer: string; aliases: string[]; rank: Rank; explanation: string; source?: string };
export type Prompt = { id: string; group: Group; title: string; hint: string; source: string; answers: Answer[] };

// Each row contains an editorial rank, a canonical term, optional documented names, and a learning note.
export function prompt(id: string, group: Group, title: string, hint: string, source: string, rows: string): Prompt {
  const answers = rows.trim().split('\n').map(row => {
    const [rank, answer, aliases, explanation, reference, ...extra] = row.split('|');
    if (!/^[0-5]$/.test(rank) || !answer?.trim() || !explanation?.trim() || extra.length ||
        (reference !== undefined && !reference.startsWith('https://'))) {
      throw new Error(`Invalid answer row for ${id}: ${row}`);
    }
    return { id: answer, rank: Number(rank) as Rank, answer, aliases: aliases ? aliases.split(';') : [], explanation, source: reference };
  });
  return { id, group, title, hint, source, answers };
}
