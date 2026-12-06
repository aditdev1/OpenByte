export type AudioMix = { music: number; effects: number };
export const DEFAULT_MIX: AudioMix = { music: 42, effects: 68 };

export function readAudioMix(value: unknown): AudioMix {
  const limit = (level: unknown, fallback: number) => typeof level === 'number' && Number.isFinite(level)
    ? Math.min(100, Math.max(0, Math.round(level))) : fallback;
  if (!value || typeof value !== 'object') return { ...DEFAULT_MIX };
  const raw = value as Partial<AudioMix>;
  return { music: limit(raw.music, DEFAULT_MIX.music), effects: limit(raw.effects, DEFAULT_MIX.effects) };
}
