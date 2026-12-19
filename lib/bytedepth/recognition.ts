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
  let older = new Uint16Array(right.length + 1);
  let previous = Uint16Array.from({ length: right.length + 1 }, (_, j) => j * unit);
  let current = new Uint16Array(right.length + 1);
  for (let i = 1; i <= left.length; i++) {
    current[0] = i * unit;
    for (let j = 1; j <= right.length; j++) {
      current[j] = Math.min(previous[j] + unit, current[j - 1] + unit,
        previous[j - 1] + (weighted ? substitution(left[i - 1], right[j - 1]) : Number(left[i - 1] !== right[j - 1])));
      if (i > 1 && j > 1 && left[i - 1] === right[j - 2] && left[i - 2] === right[j - 1]) {
        current[j] = Math.min(current[j], older[j - 2] + (weighted ? 6 : 1));
      }
    }
    [older, previous, current] = [previous, current, older];
  }
  return previous[right.length];
}

// A compact pronunciation hint, used only alongside spelling evidence.
function phoneticKey(word: string) {
  return word.replace(/^kn/, 'n').replace(/^wr/, 'r')
    .replace(/^wh/, 'w').replace(/ts/g, 's').replace(/ph/g, 'f').replace(/ck|qu/g, 'k').replace(/c(?=[eiy])/g, 's')
    .replace(/c/g, 'k').replace(/x/g, 'ks').replace(/z/g, 's')
    .replace(/([a-z])\1+/g, '$1').replace(/(?!^)[aeiouy]/g, '');
}

const letters = /^[\p{L} ]+$/u;

export function buildRecognizer(entries: readonly AnswerTerm[], options: { titlePunctuation?: boolean } = {}) {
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

  // Punctuation may differ between releases or storefronts, but numbers and technical symbols stay meaningful.
  const titleKey = (value: string) => /^[\p{L}\p{N}][\p{L}\p{N} :,.!?&'’\-]+$/u.test(value)
    ? value.replace(/[ :,.!?'-]/g, '') : '';
  const titles = new Map<string, Set<string>>();
  if (options.titlePunctuation) for (const [term, ids] of lexicon) {
    const key = titleKey(term);
    if (key.length < 5) continue;
    const owners = titles.get(key) ?? new Set<string>();
    for (const id of ids) owners.add(id);
    titles.set(key, owners);
  }
  const candidates = [...compact].map(([term, ids]) => ({ term, ids, sound: phoneticKey(term) }));

  return function match(input: string): Match | null {
    const guess = normalize(input);
    if (!guess || guess.length > 120) return null;
    const exact = lexicon.get(guess);
    if (exact) return exact.size === 1 ? { id: [...exact][0], mark: 'correct' } : null;
    if (options.titlePunctuation) {
      const key = titleKey(guess);
      const title = key && titles.get(key);
      if (title) return title.size === 1 ? { id: [...title][0], mark: 'corrected' } : null;
    }
    const plain = guess.replace(/(?<=\p{L})[.!?]$/u, '');
    // Punctuation after a known abbreviation ("JS!", "YT.") is a suggestion,
    // never a different technical token such as C+ or .NET.
    if (plain !== guess) {
      const punctuated = lexicon.get(plain);
      if (punctuated) return punctuated.size === 1 ? { id: [...punctuated][0], mark: 'corrected' } : null;
    }
    // An extra plural ending on a known full word ("monos" -> "Mono")
    // is a playful suggestion, not a guessed answer or a shortcut for acronyms.
    if (/^\p{L}{4,}s$/u.test(plain)) {
      const root = lexicon.get(plain.slice(0, -1));
      if (root?.size === 1) return { id: [...root][0], mark: 'corrected' };
    }
    const common = letters.test(plain) ? compact.get(simplify(plain)) : undefined;
    if (common) return common.size === 1 ? { id: [...common][0], mark: 'corrected' } : null;
    const typed = simplify(plain);
    if (typed.length < 5 || !letters.test(plain) || new Set(typed).size < 3) return null;

    // Friendly recovery for elongated spellings such as "gooooogle".
    // Keep only unique catalogue matches; never silently score them.
    const unStretch = (value: string) => value.replace(/(\p{L})\1{2,}/gu, '$1');
    if (unStretch(typed) !== typed) {
      const stretched = unStretch(typed);
      const matches = new Set<string>();
      for (const { term, ids } of candidates) {
        if (stretched === unStretch(term) || stretched === term.replace(/(\p{L})\1+/gu, '$1')) {
          for (const id of ids) matches.add(id);
        }
      }
      if (matches.size === 1) return { id: [...matches][0], mark: 'corrected' };
      if (matches.size > 1) return null;
    }

    const scores = new Map<string, { cost: number; eligible: boolean }>();
    const sound = phoneticKey(typed);
    for (const { term, ids, sound: candidateSound } of candidates) {
      const length = Math.min(term.length, typed.length);
      const delta = Math.abs(term.length - typed.length);
      // Complete only substantial prefixes. Other matching prefixes participate in the ambiguity check.
      const prefix = term.length > typed.length && typed.length >= 6 &&
        typed.length * 3 >= term.length * 2 && term.startsWith(typed);
      if (!prefix && delta > 3) continue;
      const spelling = prefix ? 0 : editDistance(typed, term, true);
      const anchored = typed.slice(0, 2) === term.slice(0, 2) || typed.slice(-3) === term.slice(-3);
      const phonetic = length >= 7 && sound.length >= 3 && sound === candidateSound && spelling <= (sound.length >= 4 ? 30 : 24);
      // A short but distinctive consonant pattern can recover a spoken or playful
      // spelling; require an anchor and two vowel-bearing strings, not random keys.
      const playful = length >= 5 && length <= 6 && anchored && sound.length >= 3 &&
        sound === candidateSound && /[aeiouy]/.test(typed) && /[aeiouy]/.test(term) && spelling <= 20;
      const limit = length >= 13 && anchored ? 30 : length >= 10 && anchored ? 24 : length >= 8 ? 19 : length >= 7 && anchored ? 17 : 10;
      const cost = Math.min(prefix ? 14 + Math.min(delta, 3) : spelling, phonetic ? 17 : playful ? 19 : Infinity);
      const eligible = prefix || phonetic || playful || cost <= limit;
      if (!eligible && cost > limit + 4) continue;
      for (const id of ids) {
        const previous = scores.get(id);
        if (!previous || cost < previous.cost || (cost === previous.cost && eligible)) scores.set(id, { cost, eligible });
      }
    }
    // A close runner-up can block a correction even when it falls just outside its own allowance.
    const [first, second] = [...scores].sort((a, b) => a[1].cost - b[1].cost);
    if (!first?.[1].eligible || (second && second[1].cost - first[1].cost <= 4)) return null;
    return { id: first[0], mark: 'corrected' };
  };
}
