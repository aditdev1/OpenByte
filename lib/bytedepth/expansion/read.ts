import { prompt, type Group } from '../prompts.ts';

// Blocks keep the editorial rows beside a scope, clue, and reference.
export function collection(group: Group, text: string) {
  return text.trim().split(/\n\s*\n/).map(block => {
    const [header, ...rows] = block.split('\n');
    const [id, title, hint, source, ...unexpected] = header.split('|');
    if (!id || !title || !hint || !source || unexpected.length) throw new Error(`Invalid ByteDepth prompt: ${header}`);
    return prompt(id, group, title, hint, source, rows.join('\n'));
  });
}
