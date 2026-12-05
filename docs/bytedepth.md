# ByteDepth

ByteDepth is a free game at `/play/`. Each round presents seven open-ended technology prompts. A player submits one answer to each prompt, sees its points and rarity, and learns a fact about the term. The website runs the game locally from a static export.

## Answer bank

The current bank contains **18 prompts**, **613 canonical prompt–answer pairs**, and **1,152 normalized associations** including **539 aliases**. Each prompt has 29–40 canonical answers and supports all six rarities. A distinct association is one prompt paired with one normalized canonical term or documented alias. Typo corrections, case changes, duplicate punctuation variants after normalization, and legacy quiz entries are excluded from the total. The longer-term 10,000-association goal remains open.

| Rarity | Points | Canonical pairs | Editorial guide |
|---|---:|---:|---|
| Bit | 10 | 107 | Widely recognized names or first examples in beginner material |
| Byte | 15 | 82 | Mainstream tools or terms known early in their field |
| Script | 30 | 105 | Common practitioner or introductory CS vocabulary |
| Kernel | 60 | 107 | Named tools or techniques usually learned within a specialty |
| Quantum | 85 | 105 | Technical or historical answers with limited exposure outside that specialty |
| Singularity | 100 | 107 | Specialist, historical, or research-oriented terms rarely encountered in general introductory material |

Each prompt uses plain language and gives a short clue without listing answers. Categories accept familiar school and everyday examples, such as Google Sheets for organizing data and alphabetical order for sorting. Rarity is assigned to an answer within a specific prompt. For example, a widely used embedded database such as SQLite earns Bit, while RocksDB, a storage engine encountered more often in systems work, earns Singularity. The tiers estimate familiarity for a general technology audience using adoption context, where a term is taught or used, and the background a player generally needs to encounter it. These are editorial estimates and can vary across audiences. They do not represent measured guess frequency or percentiles.

The catalog is grouped in `lib/bytedepth/software.ts`, `systems.ts`, and `methods.ts`. Each prompt has a topical reference. Selected entries link directly to project docs, standards, or papers. A topical reference can be a starting point and may not list every answer in that prompt.

- Languages, distributions, frameworks, IDEs, kernels, runtimes and databases are grounded in project documentation and catalogs such as the [TIOBE index](https://www.tiobe.com/tiobe-index/), [DistroWatch](https://distrowatch.com/), [DB-Engines](https://db-engines.com/en/ranking), and [MDN’s web framework overview](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks).
- Protocols and defenses use the [RFC Editor](https://www.rfc-editor.org/) and [NIST glossary](https://csrc.nist.gov/glossary). File systems, sensors and electronics use the [Linux documentation](https://www.kernel.org/doc/html/latest/filesystems/index.html), [Modern Robotics](https://modernrobotics.northwestern.edu/nu-gm-book-resource/), and [All About Circuits](https://www.allaboutcircuits.com/textbook/).
- Algorithms and data structures use the [NIST DADS index](https://www.nist.gov/dads/) and relevant papers or specifications where listed. The ML prompt draws on the [scikit-learn user guide](https://scikit-learn.org/stable/user_guide.html) for many of its examples.

To add an answer, first check that it qualifies as a complete answer to the prompt. Use a canonical name and add only documented equivalent terms or recognizable abbreviations. Write one sentence describing what the item does or why it matters. Fit the tier to the audience and the other answers in the prompt. Record a direct source for specialist or contested terms. The acceptance test checks every registered spelling and rejects ownership collisions within a prompt. Editorial review can refine acceptance and rank assignments over time.

## Scheduling, scoring, and saves

Each Daily draws from a frozen roster and uses a deterministic UTC-date seed. Unlimited draws from the prompts outside that day’s Daily. Both modes draw at least two prompts from each of software, systems, and methods, then a seventh from one group. Each match earns the selected answer’s points. Seven Singularity answers yield 700 points in either mode. Unlimited can reuse prompts across rounds because the catalog is finite.

Exact matches are evaluated before fuzzy matching. Recognition preserves meaningful punctuation in terms like C++, C#, and .NET. Fuzzy matching is scoped to the current prompt and considers unknown letter-based guesses with at least five characters. It permits one edit, or two when both strings have at least 12 characters. Tied interpretations are rejected. Corrections and an educational note are shown after submission. The game can reject a legitimate term if it is absent from the local catalog.

The browser saves attempts, results, and sound preferences. The previous quiz version’s completed Daily and Unlimited statistics are carried over. Its in-progress rounds cannot be resumed under the new rules. Its original storage key remains intact. An Unlimited round is retired from play and review if it overlaps the next day’s Daily. Shares contain only date or mode, score, and seven result tiles.

## Validation

Use Node 24 for native TypeScript stripping in the tests. The browser tests use Chromium, Playwright Core, and axe without adding website dependencies.

```bash
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test scripts/bytedepth.test.mjs scripts/update-hcb-donors.test.mjs
npm run typecheck
npm run build
npm install --prefix /tmp/bytedepth-browser playwright-core @axe-core/playwright
```

Start `npm run dev -- --port 3000` and run the command below, or serve `out/` with `python3 -m http.server 4174 --bind 127.0.0.1 --directory out` and set `BYTEDEPTH_BASE_URL=http://127.0.0.1:4174`. `BYTEDEPTH_SCREENSHOTS` optionally captures six review states. Screenshots use the December 5, 2026 UTC challenge.

```bash
BYTEDEPTH_QA_MODULES=/tmp/bytedepth-browser \
BYTEDEPTH_BASE_URL=http://localhost:3000 \
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/bytedepth.browser.mjs
```
