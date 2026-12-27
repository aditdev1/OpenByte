import { atlasTopics } from './expansion/atlas.ts';
import type { Group, Prompt } from './prompts.ts';

// Closely related topics can appear on different days, but not in the same expanded round.
const families = [
  ['web-browser', 'runtime', 'browser-action', 'search-engine'],
  ['presentation-app', 'word-processor', 'note-app', 'adjust-text'],
  ['calendar', 'remember-task', 'stay-organized'],
  ['chat-app', 'email-app', 'virtual-meeting', 'note-file-size'],
  ['image-editor', 'image-format', 'drawing-format', 'graphic-drawing', 'color-model'],
  ['video-editor', 'video-format', 'compressed-media', 'compression'],
  ['animation-app', 'game-engine', 'scale-motion', 'console', 'avoid-lost-progress'],
  ['map-feature', 'graph-algorithm', 'device-location', 'location-model', 'store-place'],
  ['screen-reader', 'web-access', 'disability-interface', 'device-screen', 'display-layout'],
  ['password-manager', 'device-security', 'defense'],
  ['protocol', 'home-network', 'network-coverage', 'disconnect'],
  ['physical-storage', 'filesystem', 'erase-or-recover', 'computer-measurement'],
  ['component', 'port', 'power-source', 'charge-battery', 'lights', 'light-message', 'inside-computer'],
  ['temperature', 'weather-tool', 'sensor', 'cooling', 'measure-distance'],
  ['database', 'data-structure', 'choose-data-display', 'summarize-numbers'],
  ['language', 'focus-languages', 'code-block', 'editor', 'code-document', 'value-types', 'focus-python-types'],
  ['code-host', 'keep-code-safe', 'find-bug', 'check-program', 'input-check'],
  ['device-clock', 'show-time', 'time-unit'],
  ['web-framework', 'focus-web-ui', 'web-page-part', 'website-speed'],
  ['kernel', 'linux-distro'],
  ['book-reader', 'translation-app'],
  ['culture-tech-founder', 'culture-tech-ceo', 'culture-computing-pioneer', 'culture-language-creator'],
  ['culture-ai-company', 'culture-ai-model', 'focus-ai-chat'],
  ['culture-game-studio', 'culture-game-franchise', 'culture-game-designer', 'culture-game-platform'],
  ['culture-social-platform', 'culture-web-history'],
  ['culture-planet-probe', 'culture-space-telescope', 'culture-rocket', 'culture-space-agency'],
  ['culture-phone-brand', 'culture-laptop-brand', 'culture-chip-maker', 'culture-historic-computer'],
  ['culture-video-platform', 'culture-digital-music'],
  ['focus-operating-systems'],
];
const familyById = new Map(families.flatMap((family, index) => family.map(id => [id, `family-${index}`] as const)));
const groups: Group[] = ['software', 'systems', 'methods'];

export function topic(id: string) {
  const atlas = atlasTopics[id];
  if (atlas === 'gaming' || id === 'knowledge-games') return familyById.get('culture-game-studio')!;
  if (atlas === 'people') return familyById.get('culture-tech-ceo')!;
  if (atlas === 'ai') return familyById.get('culture-ai-company')!;
  if (atlas === 'space') return familyById.get('culture-planet-probe')!;
  if (id === 'knowledge-selfhosted') return 'atlas-topic-software';
  return familyById.get(id) ?? (atlas ? `atlas-topic-${atlas}` : id);
}

function shuffle<T>(items: readonly T[], random: () => number) {
  const order = [...items];
  for (let i = order.length - 1; i > 0; i--) {
    const at = Math.floor(random() * (i + 1));
    [order[i], order[at]] = [order[at], order[i]];
  }
  return order;
}

export function balancedRound(pool: readonly Prompt[], random: () => number, recent: readonly string[] = []) {
  const avoid = new Set(recent);
  const familiar = new Set(recent.map(topic));
  const buckets = groups.map(group => shuffle(pool.filter(prompt => prompt.group === group), random));
  const usedTopics = new Set<string>();
  const extra = Math.floor(random() * buckets.length);
  const chosen: string[] = [];
  for (const [i, bucket] of buckets.entries()) {
    const preferred = [
      ...bucket.filter(p => !familiar.has(topic(p.id))),
      ...bucket.filter(p => familiar.has(topic(p.id)) && !avoid.has(p.id)),
      ...bucket.filter(p => avoid.has(p.id)),
    ];
    for (const p of preferred) {
      if (usedTopics.has(topic(p.id))) continue;
      usedTopics.add(topic(p.id));
      chosen.push(p.id);
      if (chosen.length === (i + 1) * 2 + Number(i >= extra)) break;
    }
  }
  return shuffle(chosen, random);
}
