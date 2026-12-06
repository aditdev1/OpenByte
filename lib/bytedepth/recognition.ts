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
export function editDistance(a: string, b: string) {
  const left = Array.from(a);
  const right = Array.from(b);
  const rows = Array.from({ length: left.length + 1 }, (_, i) =>
    Array.from({ length: right.length + 1 }, (_, j) => i === 0 ? j : j === 0 ? i : 0));
  for (let i = 1; i <= left.length; i++) {
    for (let j = 1; j <= right.length; j++) {
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + Number(left[i - 1] !== right[j - 1]));
      if (i > 1 && j > 1 && left[i - 1] === right[j - 2] && left[i - 2] === right[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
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
    if (guess.length < 5 || !letters.test(guess) || new Set(guess.replaceAll(' ', '')).size < 3) return null;

    let nearest = Infinity;
    const owners = new Set<string>();
    for (const [term, ids] of lexicon) {
      if (term.length < 5 || !letters.test(term) || Math.abs(term.length - guess.length) > 2) continue;
      const distance = editDistance(guess, term);
      const limit = Math.min(term.length, guess.length) >= 12 ? 2 : 1;
      if (distance > limit || distance > nearest) continue;
      if (distance < nearest) owners.clear();
      nearest = distance;
      for (const owner of ids) owners.add(owner);
    }
    return owners.size === 1 ? { id: [...owners][0], mark: 'corrected' } : null;
  };
}
