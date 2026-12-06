type AnswerTerm = { id: string; answer: string; aliases: readonly string[] };
export type Match = { id: string; mark: 'correct' | 'corrected' };

export function normalize(value: string) {
  return value.normalize('NFKC').toLowerCase().trim()
    .replace(/[’‘]/g, "'")
    .replace(/(?<=\p{L})'(?=\p{L})/gu, '')
    .replace(/(^|\s)[-−](?=\d)/g, '$1−')
    .replace(/[\p{Dash_Punctuation}\s]+/gu, ' ');
}

// Restricted Damerau–Levenshtein (optimal string alignment).
const keyboardRows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
const keyboard = new Map(keyboardRows.flatMap((row, y) => [...row].map((key, x) => [key, { x: x + y * .3, y }] as const)));

function substitution(a: string, b: string) {
  if (a === b) return 0;
  const left = keyboard.get(a);
  const right = keyboard.get(b);
  return left && right && Math.abs(left.y - right.y) <= 1 && Math.abs(left.x - right.x) <= 1.05 ? 7 : 10;
}

export function editDistance(a: string, b: string, weighted = false) {
  const left = Array.from(a);
  const right = Array.from(b);
  const unit = weighted ? 10 : 1;
  const rows = Array.from({ length: left.length + 1 }, (_, i) =>
    Array.from({ length: right.length + 1 }, (_, j) => i === 0 ? j * unit : j === 0 ? i * unit : 0));
  for (let i = 1; i <= left.length; i++) {
    for (let j = 1; j <= right.length; j++) {
      rows[i][j] = Math.min(rows[i - 1][j] + unit, rows[i][j - 1] + unit,
        rows[i - 1][j - 1] + (weighted ? substitution(left[i - 1], right[j - 1]) : Number(left[i - 1] !== right[j - 1])));
      if (i > 1 && j > 1 && left[i - 1] === right[j - 2] && left[i - 2] === right[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + (weighted ? 6 : 1));
      }
    }
  }
  return rows[left.length][right.length];
}

const letters = /^[\p{L} ]+$/u;

export function buildRecognizer(entries: readonly AnswerTerm[]) {
  const lexicon = new Map<string, Set<string>>();
  for (const question of entries) {
    for (const term of [question.answer, ...question.aliases]) {
      const key = normalize(term);
      if (!lexicon.has(key)) lexicon.set(key, new Set());
      lexicon.get(key)!.add(question.id);
    }
  }

  const compact = new Map<string, Set<string>>();
  const simplify = (term: string) => term.normalize('NFD').replace(/\p{M}/gu, '').replaceAll(' ', '');
  for (const [term, ids] of lexicon) {
    if (!letters.test(term)) continue;
    const key = simplify(term);
    if (key.length < 5) continue;
    const owners = compact.get(key) ?? new Set<string>();
    for (const id of ids) owners.add(id);
    compact.set(key, owners);
  }

  return function match(input: string): Match | null {
    const guess = normalize(input);
    if (!guess || guess.length > 120) return null;
    const exact = lexicon.get(guess);
    if (exact) return exact.size === 1 ? { id: [...exact][0], mark: 'correct' } : null;
    const plain = guess.replace(/(?<=\p{L})[.!?]$/u, '');
    const common = letters.test(plain) ? compact.get(simplify(plain)) : undefined;
    if (common) return common.size === 1 ? { id: [...common][0], mark: 'corrected' } : null;
    const typed = simplify(plain);
    if (typed.length < 5 || !letters.test(plain) || new Set(typed).size < 3) return null;

    const scores = new Map<string, { cost: number; eligible: boolean }>();
    for (const [term, ids] of compact) {
      if (Math.abs(term.length - typed.length) > 2) continue;
      const length = Math.min(term.length, typed.length);
      const limit = length >= 12 ? 20 : length >= 10 ? 17 : length >= 8 ? 14 : 10;
      const cost = editDistance(typed, term, true);
      if (cost > limit + 3) continue;
      const eligible = cost <= limit;
      for (const id of ids) {
        const previous = scores.get(id);
        if (!previous || cost < previous.cost || (cost === previous.cost && eligible)) scores.set(id, { cost, eligible });
      }
    }
    // A close runner-up can block a correction even when it falls just outside its own allowance.
    const [first, second] = [...scores].sort((a, b) => a[1].cost - b[1].cost);
    if (!first?.[1].eligible || (second && second[1].cost - first[1].cost <= 3)) return null;
    return { id: first[0], mark: 'corrected' };
  };
}
