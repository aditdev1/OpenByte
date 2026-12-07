# ByteDepth broader technology catalog

## Scope

- Previous production: 111 prompts, 2,057 canonical prompt-answer associations, 4,193 accepted forms.
- Curated first group: 33 prompts, 425 answer associations and 699 registered forms.
- New atlas: 177 prompts (53 additional hand-curated prompts), 6294 answer associations and 6928 forms.
- Total expected: 321 prompts and 8776 canonical prompt-answer associations. Counts describe answer membership per prompt, not globally unique names.

The atlas broadens gaming, AI, people, brands, software, technology history, science, space, engineering, and everyday devices. Existing answer IDs, ranks, game mechanics and saved history are retained. Historical Daily rosters remain frozen before December 20, 2026 (Eastern calendar). Review the activation date if deployment is delayed beyond that date. New questions are available in Unlimited, and closely related topics share a rotation family so that a round cannot contain multiple atlas game questions.

## Source provenance and limitations

The catalog contains curated factual associations as well as data-supported associations. It is not a claim that every fact or live link has been independently verified. Individual verification and playtesting remain necessary before a public release.

- Historical game title, platform, publisher, genre and release metadata: the CC0 video game sales dataset, [Hugging Face mirror](https://huggingface.co/datasets/haoxianc/thedevastator_global-video-game-sales), [CSV copy](https://github.com/Abhishekgupta2883/Video-Games-Sales-from-Zenodo-/blob/main/vgsales.csv). Data is historical and does not cover recent releases; sales are used as an approximate familiarity proxy, not player-frequency data. Titles, publisher labels and genre associations reflect the underlying dataset.
- Software category and project homepage associations: [Awesome-Selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted), CC BY-SA 3.0, [license](https://creativecommons.org/licenses/by-sa/3.0/) and [contributors](https://github.com/awesome-selfhosted/awesome-selfhosted-data/blob/master/AUTHORS). Derived category-association data in the atlas is attributed and available under the same license; descriptions are newly written. [Awesome Mac](https://github.com/jaywcjlove/awesome-mac), CC BY 4.0, [license](https://creativecommons.org/licenses/by/4.0/). Familiar editorial examples supplement those directories. No third-party application code or images are included.
- Historical invention categories: [inventions-map Wikidata CSV](https://github.com/Tristan-Hotham/inventions-map/blob/main/data/inventions_wikidata.csv), using individual [Wikidata](https://www.wikidata.org/) identifiers and category associations. Dates and inventor claims were not imported automatically.
- Curated technology people, hardware, science, space and culture facts include educational topic references such as the Computer History Museum, ACM, NASA, NIST and W3C. Some links are broad reading rather than answer-specific verification.

Rarity is editorial or dataset-based approximation, not measured from player submissions. All content is static and local; no API keys, paid services, runtime network retrieval or dependencies are needed for play.

## Testing and review

Node regression tests assert the 300-prompt and 6,000-association targets, unique normalized aliases, all six rarity ranks, common exact matches, preserved historical Daily schedules, varied rounds, recent-round avoidance, and unchanged recognition behavior. GitHub CI also runs website preview and ByteDepth browser checks. The expanded gameplay capture script produces normal-speed desktop video, recorded Web Audio, screenshots, mobile screenshots and a round manifest. Review the workflow results and artifacts before merging.
