import type { Rank } from '../../ranks.ts';
export type KnowledgeRow = [name: string, rank: Rank, aliases?: string[], source?: string, explanation?: string];
export type KnowledgeRows = Record<string, KnowledgeRow[]>;
