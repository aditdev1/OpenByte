# ByteDepth content and maintenance

ByteDepth is OpenByte’s free, browser-based technology trivia game. Each answer reveal teaches one concept and links to a reference. The prompt bank ships as static data and the game can run with every third-party request blocked. Its saved settings, answers, results, and streak live in the current browser’s LocalStorage.

## Launch bank

The bank contains **160 distinct prompts**, **160 canonical answers**, and **311 distinct normalized prompt–answer pairs** including **151 alias pairs**. The 12 categories are programming, algorithms, data structures, cybersecurity, operating systems, networking, hardware, artificial intelligence, databases, robotics, electronics, and computer science history. The association count includes editorially selected answer forms, rather than automatically generated typos or permutations. The longer-term 10,000-association target is outstanding.

| Rank | Points | Prompts | Editorial criterion |
|---|---:|---:|---|
| Bit | 10 | 19 | Common technology vocabulary encountered by beginners or in everyday use |
| Byte | 15 | 23 | Terms taught early in a particular technical field |
| Script | 30 | 32 | Core concepts in introductory CS courses or practical technology projects |
| Kernel | 60 | 29 | Named mechanisms typically encountered after learning a domain’s foundations |
| Quantum | 85 | 37 | Specific mechanisms taught in upper-level topics or consulted in specialist references |
| Singularity | 100 | 20 | Named techniques and edge cases that require substantial domain context |

These are estimates about how likely an OpenByte learner is to know the term. They use prerequisite depth, the breadth of courses where the term appears, and how much additional context is needed to identify it. Points are editorial and fixed per prompt. They do not come from measured player response rates. For instance, *Robot* is everyday vocabulary. *Stack* is taught early in data structures. *Trie* presumes familiarity with trees. *Fenwick tree* needs context about prefix queries. *van Emde Boas tree* requires knowledge of integer universes and a comparatively specialized algorithm.

Source references sit beside the entries in `lib/bytedepth/questions.ts`. A reference can cover several related entries. These are starting points for review and further reading.

- Programming uses [MDN’s glossary](https://developer.mozilla.org/en-US/docs/Glossary), [Microsoft’s .NET docs](https://learn.microsoft.com/en-us/dotnet/), and [cppreference](https://en.cppreference.com/w/).
- Algorithms and data structures use [NIST’s Dictionary of Algorithms and Data Structures](https://www.nist.gov/dads/).
- Cybersecurity uses the [NIST CSRC glossary](https://csrc.nist.gov/glossary). Networking uses the [RFC Editor](https://www.rfc-editor.org/).
- Operating systems use [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/). Hardware uses the [Intel software developer manuals](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html).
- AI uses [Google’s ML glossary](https://developers.google.com/machine-learning/glossary); the advanced examples include the papers on [distillation](https://arxiv.org/abs/1506.02640) and [the Gumbel-max trick](https://arxiv.org/abs/1509.02971).
- Databases use [PostgreSQL’s manual](https://www.postgresql.org/docs/current/). Robotics uses [Modern Robotics](https://modernrobotics.northwestern.edu/nu-gm-book-resource/). Electronics uses the [All About Circuits textbook](https://www.allaboutcircuits.com/textbook/).
- History uses the [Computer History Museum timeline](https://www.computerhistory.org/timeline/).

For new entries, use a stable ID, a clue with a single defensible concept, a specific authoritative reference, and a brief original explanation. Accept a documented abbreviation or equivalent name only when it answers the whole clue. Check aliases across the bank for collisions and record an editorial reason when assigning an unusually high or low tier. Independent review and eventual anonymous, consented playtesting outside the game could improve the estimates. No playtest evidence was used for this release.

## Scheduling and scoring

Daily uses the UTC date, a deterministic shuffle and a frozen ID roster in `daily-v1.ts`. Preserve the order, IDs, rank, and category of those records for schedule stability. Use a dated schedule revision to change the Daily roster or algorithm in the future. New questions can join Unlimited independently of the schedule. On day rollover, an old Unlimited round that overlaps the new Daily is retired. Completed scores remain in personal statistics.

Standard rounds cover all six ranks and repeat one of the four middle ranks. Selection prefers unused topics. Standard rounds have between 315 and 385 points available. Unlimited also offers a seven-question Singularity run with 700 points available. Wrong answers and skips earn zero. Each submitted answer is final for that question.

The matcher compares exact canonical terms and aliases first. It preserves meaningful punctuation and uses restricted Damerau–Levenshtein for unknown letter-based guesses of at least five characters. It allows one edit, or up to two when both strings have at least twelve characters. The closest eligible term must map to one question across the bank. An exact match belonging to another question cannot earn points by approximation. Spelling corrections only appear after submission.

## Validation

Use Node 24 for the game tests, which use Node’s native TypeScript stripping. The browser suite uses Chromium with Playwright Core and axe installed into a temporary QA directory. Neither package becomes a website dependency.

```bash
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test scripts/bytedepth.test.mjs scripts/update-hcb-donors.test.mjs
npm run typecheck
npm run build
npm install --prefix /tmp/bytedepth-browser playwright-core @axe-core/playwright
```

Start `npm run dev -- --port 3000` to test the development app. To test the exported app, serve `out/` with `python3 -m http.server 4174 --bind 127.0.0.1 --directory out` and use port 4174 in the command below. Optionally set `BYTEDEPTH_SCREENSHOTS` to a writable destination. The rendered screenshots use the December 5, 2026 UTC challenge so reviewers see the same prompts.

```bash
BYTEDEPTH_QA_MODULES=/tmp/bytedepth-browser \
BYTEDEPTH_BASE_URL=http://localhost:3000 \
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/bytedepth.browser.mjs
```
