# ByteDepth

ByteDepth is a free game at `/play/`. Each round presents seven open-ended technology prompts. A player can retry each prompt until a recognized answer, skip, or timeout, sees its points and rarity, and learns a fact about the term. The website runs the game locally from a static export.

## Answer bank

The current bank contains **111 prompts**, **2,057 canonical prompt–answer pairs**, and **4,193 normalized associations** including **2,136 aliases**. The bank covers 38 software prompts, 36 devices and systems prompts, and 37 problem-solving prompts. Each prompt has 9–59 canonical answers and supports all six rarities. A distinct association is one prompt paired with one normalized canonical term or documented alias. Typo corrections, case changes, duplicate punctuation variants after normalization, and legacy quiz entries are excluded from the total. The longer-term 10,000-association goal remains open.

| Rarity | Points | Canonical pairs | Editorial guide |
|---|---:|---:|---|
| Bit | 10 | 409 | Widely recognized names or first examples in beginner material |
| Byte | 15 | 225 | Mainstream tools or terms known early in their field |
| Script | 30 | 331 | Common practitioner or introductory CS vocabulary |
| Kernel | 60 | 563 | Named tools or techniques usually learned within a specialty |
| Quantum | 85 | 329 | Technical or historical answers with limited exposure outside that specialty |
| Singularity | 100 | 200 | Specialist, historical, or research-oriented terms rarely encountered in general introductory material |

Each prompt uses plain language and gives a short clue without listing answers. Categories accept familiar school and everyday examples, such as Google Sheets for organizing data and alphabetical order for sorting. Rarity is assigned to an answer within a specific prompt. For example, a widely used embedded database such as SQLite earns Bit, while RocksDB, a storage engine encountered more often in systems work, earns Singularity. The tiers estimate familiarity for a general technology audience using adoption context, where a term is taught or used, and the background a player generally needs to encounter it. These are editorial estimates and can vary across audiences. They do not represent measured guess frequency or percentiles.

The catalog is grouped in `lib/bytedepth/software.ts`, `systems.ts`, and `methods.ts`, with the new topic collections in `lib/bytedepth/expansion/`. Each prompt has a topical reference and 158 answers include an individual project, standard, or paper link. Topical references may not list every answer in that prompt. See [25 example prompts with common and rare answers](bytedepth-examples.md).

Rarity is calibrated against neighboring answers in a prompt. A familiar action such as muting a browser tab is Script, while unloading a tab from memory is Singularity. Other specialist entries describe distinct methods or tools, such as the alias method for choosing a weighted random outcome and a file format designed for astronomical images. An answer can be more recognizable in its own field than it is to a general player. Automated checks verify scoring, exact matching, and alias uniqueness. Rarity judgments and explanations are editorial, not measured from player data or certified by an external reviewer.

- Languages, distributions, frameworks, IDEs, kernels, runtimes and databases are grounded in project documentation and catalogs such as the [TIOBE index](https://www.tiobe.com/tiobe-index/), [DistroWatch](https://distrowatch.com/), [DB-Engines](https://db-engines.com/en/ranking), and [MDN’s web framework overview](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks).
- Protocols and defenses use the [RFC Editor](https://www.rfc-editor.org/) and [NIST glossary](https://csrc.nist.gov/glossary). File systems, sensors and electronics use the [Linux documentation](https://www.kernel.org/doc/html/latest/filesystems/index.html), [Modern Robotics](https://modernrobotics.northwestern.edu/nu-gm-book-resource/), and [All About Circuits](https://www.allaboutcircuits.com/textbook/).
- Algorithms and data structures use the [NIST DADS index](https://www.nist.gov/dads/) and relevant papers or specifications where listed. The ML prompt draws on the [scikit-learn user guide](https://scikit-learn.org/stable/user_guide.html) for many of its examples.

To add an answer, first check that it qualifies as a complete answer to the prompt. Use a canonical name and add only documented equivalent terms or recognizable abbreviations. Write one sentence describing what the item does or why it matters. Fit the tier to the audience and the other answers in the prompt. Record a direct source for specialist or contested terms. The acceptance test checks every registered spelling and rejects ownership collisions within a prompt. Editorial review can refine acceptance and rank assignments over time.

## Scheduling, scoring, and saves

Each Daily uses a deterministic America/New_York calendar-date seed. The expanded rotation takes effect December 6, 2026 Eastern Time and preserves the earlier Daily schedule so saved results still load. The expanded Daily uses 49 distinct prompts per Eastern calendar week. Closely related prompts are separated within each round. Unlimited excludes the current Daily’s prompts. It prefers new topics, followed by new prompts in familiar topics, before reusing anything from the three most recent Unlimited rounds. The nine expedition prompts join Unlimited immediately and the expanded Daily rotation at the next Eastern calendar week boundary. Saved rounds before that boundary keep their original prompts. Both modes draw two prompts each from software, systems, and methods, then a seventh from one group. Each match earns the selected answer’s points, with 700 available from seven Singularity answers. Results, streaks, and recent prompts remain on the device.

Exact matches are evaluated before fuzzy matching. Recognition preserves meaningful punctuation in terms like C++, C#, and .NET. Fuzzy matching is scoped to the current prompt and considers unknown letter-based guesses with at least five characters. It permits one edit, or two when both strings have at least 12 characters. Tied interpretations are rejected. Corrections and an educational note are shown after submission. The game can reject a legitimate term if it is absent from the local catalog.

The browser saves attempts, results, and sound preferences. The previous quiz version’s completed Daily and Unlimited statistics are carried over. Its in-progress rounds cannot be resumed under the new rules. Its original storage key remains intact. An Unlimited round is retired from play and review if it overlaps the next day’s Daily. Shares contain only date or mode, score, and seven result tiles.

## Interface, expedition world, and timer

The title screen has separate play controls for Daily and Unlimited, with resume or review hints where a round is saved. During play, the console combines seven rarity slots, a score readout, and a one-tap timer. The results ticket shows the deepest sector, spoiler-free share controls, and a review of all seven answers. The bundled display face is an original 5×7 drawing used for the wordmark and score. To regenerate the WOFF file, run `python3 scripts/art/draw-bytedepth-type.py` with fontTools. Prompts and explanations use the locally bundled Geist family. On touch screens, advancing focuses the question rather than opening the keyboard; the player can tap the answer slot to type.

The robot’s distance and the route indicator follow total score. Sector thresholds are Launch Deck 0, Copper District 65, Crystal Works 150, Relay River 240, Orbit Array 345, Black Archive 465, and Core Gate 585. Question category and rank names never select scenery. Seven 100-point answers can visit every sector and finish at 700 as part of normal play. Each sector has two hand-authored raster plates and its own animated prop. The far, foreground, and prop reels use different easing and durations as the camera moves vertically. Tern’s five pixel-art poses express waiting, blinking, diving, success, and a miss. Tern waves at a correct answer, gives the visor a sheepish scratch at a miss, and leans into a tether-powered dive for a high-scoring answer. The equipment labels, hand-placed lights, and larger color blocks are drawn into the plates. Browsers with CSS rounding use integer raster scaling for the scene plates. Reduced motion removes camera travel, ambient animation, and sprite motion while keeping the final sector and pose clear. The exported art is served locally. Run `python3 scripts/art/draw-bytedepth.py` with Pillow to regenerate the WebP source assets.

Every sector has a [field note](../lib/bytedepth/sector-notes.ts) with a source link, covering deep-space radio, twisted-pair copper, quartz timing, optical fiber, solar power, checksums, and heat pipes. The note collapses into a disclosure on small or short screens. Sector soundscapes crossfade as you descend. “Lantern on the Line” is an original 16-bar soundtrack that plays alongside button cues, six sets of answer chimes, rotating sector-arrival phrases, and a round-completion cadence. Web Audio synthesizes all sounds locally. Sound is off initially and starts with a user gesture. Audio settings stores an independent Music volume and Sound effects volume. The effects channel also controls sector ambience. The speaker button mutes both and keeps your saved levels.

Timed play gives each new question 20 seconds. A missed deadline scores zero for that question. Unrecognized guesses leave the deadline and score intact. The countdown stops when the question is finalized, and the next question gets a fresh deadline. A running timer continues if the tab is hidden or reloaded. The clock button toggles untimed play for either mode, and the preference is saved in the browser. An unrecognized typed answer includes a link that opens a prefilled draft to OpenByte in the player’s email app. The player must review and send it. ByteDepth itself does not collect suggestions or submit requests.

## Validation

Use Node 24 for native TypeScript stripping in the tests. The browser tests use Chromium, Playwright Core, and axe without adding website dependencies.

```bash
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test scripts/bytedepth.test.mjs scripts/bytedepth.journey.test.mjs scripts/update-hcb-donors.test.mjs
npm run typecheck
npm run build
npm install --prefix /tmp/bytedepth-browser playwright-core @axe-core/playwright
```

Start `npm run dev -- --port 3000` and run the command below, or serve `out/` with `python3 -m http.server 4174 --bind 127.0.0.1 --directory out` and set `BYTEDEPTH_BASE_URL=http://127.0.0.1:4174`. `BYTEDEPTH_SCREENSHOTS` optionally captures review states. The browser regression fixture uses the December 5, 2026 Eastern Daily round to check backward compatibility.

`scripts/bytedepth.capture.mjs` records a full seven-answer run of the December 6 Eastern Daily at real-time speed, visiting all seven sectors and including a deliberate unrecognized answer. It also captures both modes, each sector, all six rarities, autocorrect, unrecognized and timed-out guesses, untimed play, results, statistics, audio settings, help, and mobile play. It uses Playwright’s video encoder and writes to `BYTEDEPTH_SCREENSHOTS`. The capture harness also records the game’s actual Web Audio output in `recorded-audio.webm`. Use `recorded-audio-offset.txt` as the millisecond delay when muxing that stream with the screen recording.

```bash
BYTEDEPTH_QA_MODULES=/tmp/bytedepth-browser \
BYTEDEPTH_BASE_URL=http://localhost:3000 \
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/bytedepth.browser.mjs
```

## Discovery Log and learning links

The Log stores one entry per prompt and recognized canonical answer. Aliases and spelling corrections use the same entry. Existing Daily rounds and the most recent saved Unlimited round can populate the Log. Older Unlimited attempts retained only aggregate statistics, so their individual answers cannot be recovered. The Log and round review run locally.

Learn More names the publisher or website. A link labeled “Learn more about this topic” points to the prompt’s broader background material. A successful HTTP check confirms that the page was reachable when tested. It does not establish that every answer under the topic is covered by the page. The December 6 source audit attempted 261 unique URLs. Four responded successfully and 257 were blocked by the cloud proxy before an HTTP response from the destination. Those rows are recorded in the review’s source-audit CSV.

The player-feedback catalog adds a distinct canonical answer to every prompt, plus 108 normalized aliases. New ranks were assigned by familiarity and existing ranks were preserved so saved outcomes keep their point values. Some new entries use topical background links.

The next catalog expansion adds 431 canonical answers and 209 normalized aliases. Additional coverage includes languages, storage and networking protocols, accessibility, file formats, development tools, and consumer applications. The catalog uses editorial rarity estimates. Existing answer IDs and points stay stable.

Autocorrect checks registered spellings first. It then compares an accent-folded form with spaces removed. Weighted optimal string alignment gives common keyboard slips and swapped letters lower costs than arbitrary changes. Short matches and answers containing meaningful symbols still need an exact spelling or registered alias. A nearby second candidate triggers a retry. A possible correction fills the input only after submission. Players must confirm it or edit the answer while the clock continues. The reveal and score update occur only after confirmation.

An independent edit-distance reference is the [RapidFuzz project](https://github.com/rapidfuzz/RapidFuzz). ByteDepth implements its own local matching policy for trivia answers. The workspace proxy blocked the public Krillion site, so Krillion's matching rules could not be tested directly.

The field-guide expansion adds 107 canonical answers and 126 normalized aliases, with new accepted forms for all 111 prompts. Corrections can now complete substantial unique prefixes or consider closely spelled terms with matching pronunciation clues. The edit budget grows with length and evidence. A narrow lead over another answer triggers a retry. Short acronyms and meaningful symbols still use the registered dictionary. Foil is recognized as conductive shielding in the wireless disconnection prompt. Pixel density is recognized as a scaling setting where applicable.

The [independent OpenKrillion project](https://github.com/VulcanEon/openkrillion.com-service) documents answer correction and rejection as distinct outcomes. The original Krillion site was inaccessible from the workspace and no public specification for James Method was verified. ByteDepth implements independent, tested rules for the requested behavior.
