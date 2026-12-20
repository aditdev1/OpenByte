import type { Prompt } from '../../prompts.ts';
import { normalize } from '../../recognition.ts';
import type { KnowledgeRows } from './types.ts';
import { rows0 } from './rows-0.ts';
import { rows1 } from './rows-1.ts';
import { rows2 } from './rows-2.ts';
import { rows3 } from './rows-3.ts';
import { rows4 } from './rows-4.ts';
import { rows5 } from './rows-5.ts';
import { rows6 } from './rows-6.ts';
import { rows7 } from './rows-7.ts';
import { rows8 } from './rows-8.ts';
import { rows9 } from './rows-9.ts';
import { rows10 } from './rows-10.ts';
import { more0 } from './more-0.ts';
import { more1 } from './more-1.ts';
import { more2 } from './more-2.ts';
import { more3 } from './more-3.ts';
import { more4 } from './more-4.ts';
import { more5 } from './more-5.ts';
import { more6 } from './more-6.ts';
import { third0 } from './third-0.ts';
import { third1 } from './third-1.ts';
import { third2 } from './third-2.ts';
import { third3 } from './third-3.ts';
import { third4 } from './third-4.ts';
import { third5 } from './third-5.ts';
const thirdRows: KnowledgeRows = Object.assign({}, third0, third1, third2, third3, third4, third5);
const moreRows: KnowledgeRows = Object.assign({}, more0, more1, more2, more3, more4, more5, more6);
const rows: KnowledgeRows = Object.assign({}, rows0, rows1, rows2, rows3, rows4, rows5, rows6, rows7, rows8, rows9, rows10);
const games = 'https://github.com/Abhishekgupta2883/Video-Games-Sales-from-Zenodo-/blob/3e6d4ca4031415f01b398c65d110a537597ec4e5/vgsales.csv';
const languages = 'https://github.com/github-linguist/linguist/blob/ebda35ed17a8c60935e25f0a9845507b1417e479/lib/linguist/languages.yml';
const selfHosted = 'https://github.com/awesome-selfhosted/awesome-selfhosted/tree/01783bcdb429c039f57019b5c48bba50a56f0c74';
export const knowledgePrompts: Prompt[] = [
  { id: 'knowledge-games', group: 'software', title: 'Name any commercially released video game.', hint: 'Think of a complete game title across any era or platform.', source: games, answers: [] },
  { id: 'knowledge-selfhosted', group: 'software', title: 'Name a self-hostable software application.', hint: 'Think of software you can run on your own server.', source: selfHosted, answers: [] },
];
const canonicalKey = (s: string) => normalize(s).normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}+#&]/gu, '');
export function extendKnowledge(prompts: Prompt[]) {
  extendRows(prompts, rows);
  // Import after the released base so old aliases and IDs remain authoritative.
  extendRows(prompts, moreRows);
  extendRows(prompts, thirdRows);
}
function extendRows(prompts: Prompt[], rows: KnowledgeRows) {
  for (const prompt of prompts) {
    const data = rows[prompt.id];
    if (!data) continue;
    const game = prompt.id.startsWith('atlas-game-') || prompt.id === 'knowledge-games';
    const language = prompt.id === 'language';
    const claimed = new Map<string, string>();
    const folded = new Map<string, string>();
    // Historical IDs can intentionally differ from display names after a catalog repair.
    const historicalIds = new Set(prompt.answers.map(item => canonicalKey(item.id)));
    for (const item of prompt.answers) for (const name of [item.answer, ...item.aliases]) {
      claimed.set(normalize(name), item.id);
      folded.set(canonicalKey(name), item.id);
    }
    for (const row of data) {
      const [name, rank, , source, note] = row;
      const key = normalize(name);
      if (!key || claimed.has(key) || folded.has(canonicalKey(name)) || historicalIds.has(canonicalKey(name))) continue;
      claimed.set(key, name);
      folded.set(canonicalKey(name), name);
      const explanation = note ?? (game ? `${name} is a video game listed in the release catalog for this category.` :
        language ? `${name} is a programming language identified by the GitHub Linguist language catalog.` :
        `${name} is listed as a software tool in the source directory for this category.`);
      prompt.answers.push({ id: name, answer: name, rank, aliases: [], explanation, source: source?.startsWith('https://') ? source : game ? games : language ? languages : prompt.source });
    }
    const byId = new Map(prompt.answers.map(a => [a.id, a]));
    for (const [name, , aliases] of data) {
      const owner = claimed.get(normalize(name)) ?? folded.get(canonicalKey(name));
      const answer = owner && byId.get(owner);
      if (!answer) continue;
      for (const alias of [...aliases ?? [], ...(game && name.includes(' & ') ? [name.replaceAll(' & ', ' and ')] : [])]) {
        const key = normalize(alias);
        if (!key || key.length < 2 || /^(c\+|net)$/i.test(key) || claimed.has(key) || folded.has(canonicalKey(alias))) continue;
        claimed.set(key, answer.id);
        folded.set(canonicalKey(alias), answer.id);
        answer.aliases.push(alias);
      }
    }
  }
}
