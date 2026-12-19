// Familiar answers and shorthand for existing prompts. Preserve existing ranks and IDs.
// Canonical entries are intentional; aliases are common names, not arbitrary guesses.
export const playfulCoverage = `
language|0|JavaScript|java script;JS lang|JavaScript is a web programming language.
language|1|TypeScript|type script;TS lang|TypeScript adds types to JavaScript.
language|1|C#|csharp|C# is a general-purpose programming language used with the .NET platform.
language|2|Rust|Rust lang|Rust is designed for memory safety.
language|2|Go|Go lang|Go was developed at Google for efficient, concurrent software.
language|3|Visual Basic|VB;VB.NET;Visual Basic .NET|Visual Basic is a family of programming languages.
language|3|Objective-C|Objective C;ObjC|Objective-C was widely used for Apple software.
language|3|Groovy|Apache Groovy|Groovy is a language for the JVM.
language|3|F#|F Sharp;fsharp|F# is a functional-first language for .NET.
language|3|Clojure||Clojure is a Lisp dialect that runs on the Java Virtual Machine.
language|4|Racket||Racket is a language in the Scheme family.
language|4|Scheme||Scheme is a Lisp dialect known for a compact, expressive language design.
language|4|Zig||Zig is a systems programming language.
language|4|Crystal||Crystal is a compiled programming language.
language|4|Vala||Vala is used to develop applications with GLib.
runtime|0|Node.js|node js;node dot js|Node.js runs JavaScript outside web browsers.
runtime|3|Mono|Mono runtime|Mono implements the .NET runtime.
web-browser|0|Google Chrome|Google's Chrome;Google browser|Chrome is a web browser developed by Google.
web-browser|0|Mozilla Firefox|Mozilla browser|Firefox is a web browser developed by Mozilla.
web-browser|1|Microsoft Edge|MS Edge;Edge browser|Edge is a web browser developed by Microsoft.
culture-game-franchise|0|Minecraft|MC;Minecraft series|Minecraft includes the original sandbox game and spin-offs.
culture-game-franchise|0|Sonic the Hedgehog|Sonic;Sonic series|Sonic is Sega's platforming franchise.
culture-game-franchise|1|Super Smash Bros.|Smash Bros;SSB;Smash Brothers|Super Smash Bros. is a crossover fighting game series.
culture-game-franchise|1|Mario Kart|MK|Mario Kart is Nintendo's kart racing series.
culture-game-franchise|1|Animal Crossing|Animal Crossing series;ACNH;Animal Crossing New Horizons|Animal Crossing is Nintendo's life simulation series.
culture-game-franchise|1|Five Nights at Freddy's|FNAF;Five Nights at Freddys|Five Nights at Freddy's includes horror games and spin-offs.
culture-game-franchise|1|Final Fantasy|FF|Final Fantasy is a role-playing game franchise.
culture-game-franchise|1|Assassin's Creed|Assassins Creed;AC series|Assassin's Creed is an action-adventure game franchise.
culture-game-franchise|2|The Elder Scrolls|Elder Scrolls;TES|The Elder Scrolls is a fantasy role-playing franchise.
culture-game-franchise|2|Fallout||Fallout is a post-apocalyptic game franchise.
culture-game-franchise|2|Resident Evil|RE;Biohazard|Resident Evil is a survival horror franchise.
culture-game-franchise|2|Street Fighter|SF|Street Fighter is a fighting game franchise.
culture-game-franchise|2|Mortal Kombat||Mortal Kombat is a fighting game franchise.
culture-game-franchise|2|The Sims|Sims|The Sims is a life simulation game franchise.
culture-game-franchise|2|FIFA|FIFA series|FIFA is a football video game series.
culture-game-franchise|2|NBA 2K|2K basketball;NBA2K|NBA 2K is a basketball game franchise.
culture-game-franchise|2|Borderlands||Borderlands is an action role-playing shooter franchise.
culture-game-franchise|2|Destiny||Destiny is a multiplayer science-fiction shooter series.
culture-game-franchise|2|Half-Life|Half Life;HL|Half-Life is a science-fiction game franchise.
culture-game-franchise|2|Portal||Portal is a puzzle game series.
culture-game-franchise|2|God of War|GOW|God of War is an action-adventure game series.
culture-game-franchise|3|Uncharted||Uncharted is an action-adventure game series.
culture-game-franchise|3|Ratchet & Clank|Ratchet and Clank|Ratchet & Clank is a platform action series.
culture-game-franchise|3|Kirby||Kirby is Nintendo's platform game franchise.
culture-game-franchise|3|Splatoon||Splatoon is Nintendo's third-person shooter series.
culture-game-franchise|3|Monster Hunter|MH|Monster Hunter is an action role-playing franchise.
culture-game-franchise|3|Kingdom Hearts|KH|Kingdom Hearts is an action role-playing game franchise.
culture-game-franchise|3|Dragon Quest|DQ|Dragon Quest is a role-playing game franchise.
culture-game-franchise|3|Fire Emblem|FE|Fire Emblem is a tactical role-playing game franchise.
culture-game-franchise|3|Tomb Raider||Tomb Raider is an action-adventure franchise.
culture-game-franchise|3|Civilization|Civ;Sid Meier's Civilization|Civilization is a turn-based strategy series.
culture-game-franchise|3|Age of Empires|AOE|Age of Empires is a real-time strategy series.
culture-game-franchise|3|The Witcher|Witcher|The Witcher is a role-playing game series.
culture-game-franchise|3|Dark Souls|DS series|Dark Souls is an action role-playing franchise.
culture-game-franchise|4|EarthBound|Mother;Mother series|EarthBound is part of the Mother role-playing game series.
culture-game-franchise|4|Castlevania||Castlevania is an action-adventure franchise.
culture-game-franchise|4|Mega Man|Megaman;Rockman|Mega Man is Capcom's action-platform franchise.
culture-game-franchise|4|Puyo Puyo||Puyo Puyo is a puzzle game franchise.
culture-game-franchise|4|Ace Attorney|Phoenix Wright|Ace Attorney is a courtroom adventure game series.
culture-game-franchise|4|Persona||Persona is a role-playing game series.
culture-game-franchise|4|Yakuza|Like a Dragon;Ryū ga Gotoku|Yakuza and Like a Dragon are names of the action role-playing franchise.
culture-game-studio|0|Xbox Game Studios|Microsoft Studios|Xbox Game Studios includes game development studios.
culture-game-studio|1|Ubisoft||Ubisoft develops games including Assassin's Creed.
culture-game-studio|1|Electronic Arts|EA|Electronic Arts develops and publishes games.
culture-game-studio|1|Capcom||Capcom develops Resident Evil and Street Fighter.
culture-game-studio|1|Square Enix|Square;SquareEnix|Square Enix develops Final Fantasy games.
culture-game-studio|2|Naughty Dog||Naughty Dog developed the Uncharted series.
culture-game-studio|2|Bethesda Game Studios|Bethesda|Bethesda Game Studios develops The Elder Scrolls games.
culture-game-studio|2|CD Projekt Red|CDPR|CD Projekt Red develops The Witcher games.
culture-game-studio|2|Blizzard Entertainment|Blizzard|Blizzard develops games such as Overwatch.
culture-game-studio|2|Bungie||Bungie develops Destiny games.
culture-game-studio|3|Insomniac Games|Insomniac|Insomniac develops Ratchet & Clank games.
culture-game-studio|3|Larian Studios|Larian|Larian developed Baldur's Gate 3.
culture-game-studio|3|Hazelight Studios|Hazelight|Hazelight developed It Takes Two.
culture-game-studio|4|ConcernedApe|Eric Barone|ConcernedApe is the developer behind Stardew Valley.
culture-social-platform|1|Threads|Instagram Threads|Threads is a text-based social platform.
culture-social-platform|1|Discord||Discord supports online communities.
culture-social-platform|2|BeReal|Be Real|BeReal supports social photo sharing.
culture-social-platform|2|WhatsApp|WA|WhatsApp supports group communication and channels.
culture-social-platform|3|Twitch||Twitch supports interactive live streams.
culture-social-platform|3|Nextdoor||Nextdoor connects people in local communities.
culture-social-platform|3|WeChat|We Chat|WeChat supports social communication.
culture-social-platform|4|VK|VKontakte|VK is a social networking service popular in Russian-speaking communities.
culture-social-platform|4|LINE|Line app|LINE supports messaging and social features.
culture-ai-model|0|GPT|ChatGPT's GPT models;GPT models|GPT is a family of generative language models developed by OpenAI.
culture-ai-model|1|Claude|Claude AI|Claude is a language model family.
culture-ai-model|2|Grok||Grok is a language model family from xAI.
culture-ai-model|2|DeepSeek-V3|DeepSeek V3|DeepSeek-V3 is a language model.
culture-ai-model|3|Gemma||Gemma is a language model family from Google.
culture-ai-model|3|Kimi||Kimi is a model family from Moonshot AI.
culture-ai-model|4|Falcon||Falcon is a family of language models.
`;
