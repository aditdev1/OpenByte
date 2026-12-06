export const ranks = [
  { name: 'Bit', points: 10, icon: '▪', color: '#a9b4c2', share: '⬜' },
  { name: 'Byte', points: 15, icon: '◆', color: '#74e5aa', share: '🟩' },
  { name: 'Script', points: 30, icon: '⌘', color: '#62dcff', share: '🟦' },
  { name: 'Kernel', points: 60, icon: '⬡', color: '#bc9dff', share: '🟪' },
  { name: 'Quantum', points: 85, icon: '✦', color: '#ffc579', share: '🟨' },
  { name: 'Singularity', points: 100, icon: '✹', color: '#ff96b1', share: '🟥' },
] as const;

export type Rank = 0 | 1 | 2 | 3 | 4 | 5;
