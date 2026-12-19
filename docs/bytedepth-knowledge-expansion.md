# ByteDepth knowledge expansion

This release adds 28,250 candidate associations across 118 questions before collision filtering. Narrow questions deliberately stay smaller; inventing entries to reach a target would undermine the game.

## Sources and attribution

- Historical video-game release and sales catalog: [pinned CSV](https://github.com/Abhishekgupta2883/Video-Games-Sales-from-Zenodo-/blob/3e6d4ca4031415f01b398c65d110a537597ec4e5/vgsales.csv), attributed to the historical Video Game Sales dataset (CC0). Platform, publisher and genre associations come from matching catalog columns; games appearing on multiple platforms are deduplicated within each prompt. Broad game coverage also includes existing curated entries. Historical sales are an approximate popularity proxy, not current player counts. New entries' rank bands by global sales (millions): >=3, >=1, >=0.35, >=0.1, >=0.03, below 0.03. Existing ranks are unchanged.
- [GitHub Linguist language registry](https://github.com/github-linguist/linguist/blob/ebda35ed17a8c60935e25f0a9845507b1417e479/lib/linguist/languages.yml), MIT license; programming-classified names and documented aliases, excluding ambiguous/duplicate aliases. Linguist classifications are not a universal definition of programming languages.
- [Awesome Selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted/tree/01783bcdb429c039f57019b5c48bba50a56f0c74), by the awesome-selfhosted contributors. Derived software-category associations are provided under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); modifications: selected categories, deduplicated names, URLs and editorial ranks; no descriptions copied.
- [Awesome Mac](https://github.com/jaywcjlove/awesome-mac/tree/cca1e925403463a31f7b69194f4fff3312f56dc5), by its contributors, CC BY 4.0; selected category names/URLs, no descriptions copied.

Software and programming imports without a popularity signal receive a conservative middle rank; the broad self-hosted question borrows existing editorial ranks where available. Existing IDs, ranks, storage schema and historical Daily roster remain unchanged; new questions enter Daily starting December 27, 2026. Exact names and aliases take precedence; ambiguous corrections require rejection, and title punctuation corrections require confirmation. The snapshot is static and does not send player guesses to a remote service.

Catalogs can contain mistakes; no claim of item-by-item manual review is made. Existing feedback reporting remains available.
