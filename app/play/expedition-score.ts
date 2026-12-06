// “Lantern on the Line”, an original slow loop for Tern’s descent.
// MIDI pitches in D major. Leave room between phrases for the environment and cues.
export const BEAT = .76;
export const SCORE = [
  { bass: 50, chord: [57, 61, 66], melody: [[.5, 74], [1.5, 73], [3, 69]] },
  { bass: 45, chord: [57, 62, 64], melody: [[1, 66], [2.5, 69]] },
  { bass: 47, chord: [54, 62, 66], melody: [[0, 71], [1.5, 69], [3, 66]] },
  { bass: 43, chord: [55, 59, 62], melody: [[.5, 67], [2, 66], [3.25, 62]] },
  { bass: 50, chord: [54, 57, 61], melody: [[0, 66], [1, 69], [2.5, 73]] },
  { bass: 45, chord: [57, 62, 66], melody: [[.5, 74], [2.25, 69]] },
  { bass: 47, chord: [54, 57, 62], melody: [[0, 66], [2, 64], [3, 62]] },
  { bass: 43, chord: [55, 59, 62], melody: [[1.5, 67], [3, 69]] },
  { bass: 52, chord: [55, 59, 62], melody: [[0, 71], [2, 74]] },
  { bass: 45, chord: [57, 61, 64], melody: [[.5, 73], [1.5, 71], [3, 69]] },
  { bass: 50, chord: [54, 57, 61], melody: [[0, 66], [1.5, 69], [2.75, 74]] },
  { bass: 43, chord: [55, 59, 62], melody: [[1, 71], [2.5, 67]] },
  { bass: 47, chord: [54, 57, 62], melody: [[.5, 66], [2, 62], [3, 64]] },
  { bass: 52, chord: [55, 59, 62], melody: [[.5, 67], [2.5, 71]] },
  { bass: 45, chord: [57, 62, 64], melody: [[0, 69], [1.5, 66], [3, 64]] },
  { bass: 50, chord: [57, 61, 66], melody: [[1, 62], [2.5, 69]] },
] as const;

export const ANSWER_MELODIES = [
  [[66, 69], [64, 69], [62, 66]],
  [[62, 66, 69], [66, 69, 74], [64, 67, 71]],
  [[62, 66, 69, 73], [66, 69, 74, 78], [64, 67, 71, 76]],
  [[62, 69, 73, 74], [66, 69, 76, 78], [62, 67, 74, 79]],
  [[62, 66, 69, 73, 78], [66, 69, 74, 76, 81], [62, 67, 71, 74, 79]],
  [[62, 69, 73, 74, 78, 81], [66, 69, 74, 81, 78, 86], [62, 67, 71, 74, 79, 83]],
] as const;

export const ARRIVAL_MELODIES = [[54, 57, 62], [55, 59, 62], [57, 61, 64]] as const;
