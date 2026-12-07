import { collection } from './read.ts';

// Curated first installment; topic links are broader reading, not individual verification.
export const culturePrompts = [
  ...collection('software', `
culture-ai-company|Name a company or research organization that develops AI models.|Think of familiar apps, services, games, or brands.|https://huggingface.co/organizations
0|OpenAI||OpenAI develops the GPT family.
0|Google|Google DeepMind;DeepMind|Google develops Gemini and other models.
1|Meta|Facebook|Meta develops the Llama family.
1|Anthropic||Anthropic develops Claude models.
2|Microsoft||Microsoft develops the Phi family.
2|DeepSeek||DeepSeek develops reasoning and language models.
3|Mistral AI|Mistral|Mistral AI develops Mistral and Mixtral models.
3|Cohere||Cohere develops language models for enterprise tasks.
4|Black Forest Labs|BFL|Black Forest Labs develops FLUX image models.
4|AI21 Labs|AI21|AI21 Labs develops Jamba models.
5|Allen Institute for AI|Ai2;Allen AI|Allen Institute for AI develops OLMo models.
5|Liquid AI||Liquid AI develops Liquid Foundation Models.
1|NVIDIA||NVIDIA develops AI models including the Nemotron family.
2|Alibaba|Alibaba Cloud|Alibaba develops the Qwen model family.
3|Stability AI||Stability AI develops generative image models.
3|Moonshot AI|Moonshot|Moonshot AI develops the Kimi language model family.
3|xAI|x AI|xAI develops the Grok model family.
4|IBM||IBM develops the Granite language model family.

culture-game-studio|Name a studio or company that develops video games.|Think of familiar apps, services, games, or brands.|https://store.steampowered.com/publisher
0|Nintendo||Nintendo develops games in the Mario series.
0|Mojang Studios|Mojang|Mojang Studios develops Minecraft.
1|Epic Games|Epic|Epic Games develops Fortnite, a multiplayer video game.
1|Rockstar Games|Rockstar|Rockstar Games develops Grand Theft Auto games.
2|Valve||Valve developed Half-Life and Portal.
2|Riot Games|Riot|Riot Games develops League of Legends.
3|FromSoftware|From Software|FromSoftware developed Dark Souls and Elden Ring.
3|Team Cherry||Team Cherry developed Hollow Knight.
4|Supergiant Games|Supergiant|Supergiant Games developed Hades and Bastion.
4|Double Fine Productions|Double Fine|Double Fine Productions developed Psychonauts.
5|Subset Games||Subset Games developed FTL and Into the Breach.
5|Klei Entertainment|Klei|Klei Entertainment developed Don't Starve.

culture-social-platform|Name a social media platform.|Think of familiar apps, services, games, or brands.|https://www.britannica.com/topic/social-media
0|Instagram|Insta;IG|Instagram supports photo and video sharing.
0|TikTok|Tik Tok|TikTok supports short video sharing.
1|Facebook|FB|Facebook supports social profiles and groups.
1|Snapchat|Snap|Snapchat supports messaging and stories.
2|Reddit||Reddit organizes discussions into subreddits.
2|Pinterest||Pinterest supports collections of visual ideas.
3|Tumblr||Tumblr supports blogging and reblogging.
3|Bluesky||Bluesky uses the AT Protocol for social networking.
4|Mastodon||Mastodon connects independently operated social servers.
4|Pixelfed||Pixelfed supports federated photo sharing.
5|Friendica||Friendica supports decentralized social networking.
5|Diaspora|diaspora*|Diaspora is a distributed social networking project.
0|YouTube|YT|YouTube lets people publish videos and interact with other users.
1|X|Twitter|X is the social platform formerly known as Twitter.
2|LinkedIn||LinkedIn is a platform focused on professional networking.

culture-online-market|Name an online marketplace where people buy products.|Think of familiar apps, services, games, or brands.|https://www.ftc.gov/business-guidance
0|Amazon||Amazon hosts third-party sellers.
0|eBay||eBay supports product listings and auctions.
1|Etsy||Etsy hosts handmade and vintage goods.
1|Facebook Marketplace|FB Marketplace|Facebook Marketplace lets users list items for sale.
2|AliExpress||AliExpress connects consumers with online merchants.
2|Mercari||Mercari hosts new and used goods.
3|Rakuten||Rakuten operates an online marketplace in Japan.
3|Depop||Depop supports secondhand fashion sales.
4|Reverb||Reverb specializes in musical equipment.
4|Discogs Marketplace|Discogs|Discogs Marketplace connects buyers and sellers of recorded music.
5|BrickLink||BrickLink specializes in LEGO parts and sets.
5|AbeBooks||AbeBooks connects independent booksellers with customers.

culture-game-franchise|Name a video game franchise.|Think of familiar apps, services, games, or brands.|https://store.steampowered.com/
0|Super Mario|Mario|Super Mario includes platform games starring Mario.
0|Pokémon|Pokemon|Pokémon includes creature collecting games.
1|The Legend of Zelda|Zelda|The Legend of Zelda includes adventure games starring Link.
1|Grand Theft Auto|GTA|Grand Theft Auto includes open-world action games.
2|Call of Duty|COD|Call of Duty includes shooter games.
2|Halo||Halo includes science-fiction shooter games.
3|Metroid||Metroid includes exploration games starring Samus.
3|Pikmin||Pikmin includes strategy games with small plantlike creatures.
4|Katamari Damacy|Katamari|Katamari Damacy includes games about rolling objects.
4|Professor Layton|Layton|Professor Layton includes mystery and puzzle games.
5|Disgaea||Disgaea includes tactical role-playing games.
5|Etrian Odyssey||Etrian Odyssey includes dungeon-crawling role-playing games.

culture-ai-model|Name a generative AI language model or model family.|Think of familiar apps, services, games, or brands.|https://huggingface.co/models
0|GPT|Generative Pre-trained Transformer|GPT is a language model family developed by OpenAI.
0|Gemini||Gemini is Google's multimodal model family.
1|Claude||Claude is Anthropic's model family.
1|Llama|Meta Llama|Llama is Meta's family of generative language models.
2|DeepSeek-R1||DeepSeek-R1 is a reasoning model from DeepSeek.
2|Mistral||Mistral is a language model family from Mistral AI.
3|Qwen||Qwen is Alibaba's model family.
3|Phi|Microsoft Phi|Phi is Microsoft's compact model family.
4|Granite|IBM Granite|Granite is IBM's model family.
4|Command R|Cohere Command R|Command R is a language model from Cohere.
5|OLMo|Open Language Model|OLMo is a model family developed by Ai2.
5|Jamba||Jamba is a model family developed by AI21.

culture-video-platform|Name an online platform where people can watch videos.|Think of familiar apps, services, games, or brands.|https://www.britannica.com/topic/streaming-media
0|YouTube|YT|YouTube hosts uploaded videos and live streams.
0|Netflix||Netflix streams films and television programs.
1|TikTok|Tik Tok|TikTok hosts short videos that users can publish and share.
1|Twitch||Twitch hosts live broadcasts, including video game streams.
2|Disney+|Disney Plus|Disney+ streams films and television.
2|Prime Video|Amazon Prime Video|Prime Video streams video entertainment.
3|Vimeo||Vimeo hosts uploaded videos and offers tools for video creators.
3|Dailymotion||Dailymotion hosts video content.
4|Nebula||Nebula hosts videos from independent creators.
4|Bilibili||Bilibili hosts videos and community content.
5|PeerTube||PeerTube supports federated video hosting.
5|Niconico|Nico Nico|Niconico hosts videos with timed comments.

culture-digital-music|Name an app or service used to listen to digital music.|Think of familiar apps, services, games, or brands.|https://www.ifpi.org/
0|Spotify||Spotify streams music and audio.
0|Apple Music||Apple Music streams songs from a licensed digital music catalog.
1|YouTube Music|YT Music|YouTube Music provides music streaming.
1|Amazon Music||Amazon Music offers music streaming.
2|SoundCloud||SoundCloud hosts creator-uploaded audio.
2|Pandora||Pandora offers personalized music stations.
3|Deezer||Deezer provides music streaming.
3|Tidal||Tidal offers music including lossless audio.
4|Bandcamp||Bandcamp lets artists sell and stream music.
4|Qobuz||Qobuz offers music streaming and downloads.
5|Jamendo||Jamendo hosts independent music.
5|Funkwhale||Funkwhale supports federated audio streaming.

culture-collaboration|Name a digital service that lets people collaborate on a project.|Think of familiar apps, services, games, or brands.|https://www.microsoft.com/en-us/microsoft-365
0|Google Docs||Google Docs lets people edit shared documents.
0|Microsoft Teams|Teams|Microsoft Teams provides team collaboration.
1|Notion||Notion lets teams share workspaces.
1|Slack||Slack organizes team conversations into channels.
2|Trello||Trello uses cards and boards for planning.
2|Figma||Figma supports collaborative design.
3|Miro||Miro supports online whiteboards.
3|Asana||Asana lets teams organize tasks.
4|Basecamp||Basecamp provides project communication.
4|Mattermost||Mattermost provides team messaging.
5|Taiga||Taiga provides open-source project management.
5|CryptPad||CryptPad supports encrypted collaborative documents.

culture-digital-art|Name a program artists can use to draw digitally.|Think of familiar apps, services, games, or brands.|https://krita.org/
0|Procreate||Procreate provides drawing tools on iPad.
0|Adobe Photoshop|Photoshop|Adobe Photoshop includes painting tools.
1|Microsoft Paint|MS Paint|Microsoft Paint offers basic drawing tools.
1|Krita||Krita provides open-source painting tools.
2|ibisPaint|ibis Paint|ibisPaint offers illustration tools.
2|Clip Studio Paint|CSP|Clip Studio Paint supports digital illustration and comics.
3|Adobe Fresco|Fresco|Adobe Fresco provides digital painting brushes.
3|FireAlpaca|Fire Alpaca|FireAlpaca offers digital painting tools.
4|PaintTool SAI|SAI|PaintTool SAI provides illustration tools.
4|MyPaint||MyPaint offers brush-focused painting.
5|Drawpile||Drawpile supports collaborative drawing.
5|LazPaint||LazPaint provides image editing and painting tools.

culture-game-platform|Name a digital storefront or service that distributes video games.|Think of familiar apps, services, games, or brands.|https://store.steampowered.com/
0|Steam||Steam distributes computer games.
0|Roblox||Roblox distributes user-created experiences.
1|Epic Games Store|EGS|Epic Games Store distributes PC games.
1|PlayStation Store|PS Store|PlayStation Store distributes digital PlayStation games.
2|Nintendo eShop|eShop|Nintendo eShop distributes digital Nintendo games.
2|Microsoft Store|Xbox Store|Microsoft Store distributes games for Windows and Xbox.
3|GOG|Good Old Games|GOG distributes DRM-free computer games.
3|itch.io|itch io|itch.io hosts independent games and other digital creative projects.
4|Humble Store|Humble Bundle|Humble Store distributes digital games.
4|Game Jolt|GameJolt|Game Jolt hosts indie games and online gaming communities.
5|DLsite||DLsite distributes digital creative works and games.
5|IndieGala||IndieGala distributes digital PC games.
`),
  ...collection('systems', `
culture-phone-brand|Name a smartphone brand.|Think of devices, companies, and real-world technology.|https://www.britannica.com/technology/smartphone
0|Apple|iPhone|Apple markets iPhone smartphones.
0|Samsung|Galaxy|Samsung markets Galaxy smartphones.
1|Google|Pixel|Google markets Pixel smartphones.
1|Motorola|Moto|Motorola markets Moto smartphones.
2|OnePlus|One Plus|OnePlus markets Android phones.
2|Xiaomi|Mi|Xiaomi markets smartphones and other consumer electronic devices.
3|Sony|Xperia|Sony markets Xperia smartphones.
3|Huawei||Huawei markets smartphones including the Mate line.
4|Oppo||Oppo markets Android smartphones.
4|Fairphone||Fairphone designs repairable smartphones.
5|Unihertz||Unihertz makes compact and specialized smartphones.
5|F(x)tec|Fxtec|F(x)tec marketed phones with physical keyboards.

culture-robot-company|Name a company that makes robots.|Think of devices, companies, and real-world technology.|https://ifr.org/
0|iRobot||iRobot developed Roomba robot vacuum cleaners.
0|Boston Dynamics||Boston Dynamics develops Spot robots.
1|Tesla||Tesla develops the Optimus humanoid.
1|LEGO|Lego Group|LEGO develops programmable robotics kits.
2|ABB||ABB makes industrial robots for manufacturing and automation.
2|FANUC||FANUC makes industrial robot arms.
3|KUKA||KUKA makes industrial robotics systems.
3|Universal Robots|UR|Universal Robots makes collaborative robot arms.
4|Yaskawa|Yaskawa Electric|Yaskawa makes Motoman industrial robots.
4|Agility Robotics||Agility Robotics develops the Digit robot.
5|ANYbotics||ANYbotics develops industrial inspection robots.
5|PAL Robotics||PAL Robotics develops service and humanoid robots.

culture-space-agency|Name a national or international space agency.|Think of devices, companies, and real-world technology.|https://www.nasa.gov/missions/
0|NASA|National Aeronautics and Space Administration|NASA runs civilian space missions for the United States.
0|ESA|European Space Agency|ESA coordinates European space missions.
1|ISRO|Indian Space Research Organisation|ISRO runs India's civilian space program.
1|JAXA|Japan Aerospace Exploration Agency|JAXA conducts Japanese space research.
2|CNSA|China National Space Administration|CNSA oversees Chinese civilian space activities.
2|Roscosmos||Roscosmos manages Russia's state space program.
3|CSA|Canadian Space Agency|CSA coordinates Canadian space activities.
3|UK Space Agency|UKSA|UK Space Agency supports British civil space activities.
4|ASI|Italian Space Agency|ASI coordinates Italian space activities.
4|DLR|German Aerospace Center|DLR conducts aerospace research and manages German space activities.
5|CONAE|National Space Activities Commission|CONAE runs Argentina's civil space program.
5|AEM|Mexican Space Agency|AEM coordinates Mexican space activities.

culture-planet-probe|Name an uncrewed spacecraft sent to explore a planet.|Think of devices, companies, and real-world technology.|https://www.nasa.gov/missions/
0|Voyager 1||Voyager 1 flew past Jupiter and Saturn.
0|Voyager 2||Voyager 2 flew past all four giant planets.
1|Perseverance|Mars 2020|Perseverance is a rover sent to study Mars.
1|Curiosity|Mars Science Laboratory;MSL|Curiosity is a rover studying Mars geology.
2|Cassini||Cassini orbited Saturn and studied its rings and moons.
2|Juno||Juno was sent to study Jupiter.
3|Magellan||Magellan mapped Venus using radar.
3|MESSENGER||MESSENGER orbited Mercury and studied its surface and composition.
4|Mars Express||Mars Express was sent to study Mars.
4|Akatsuki|PLANET-C|Akatsuki was sent to study Venus.
5|Pioneer Venus Orbiter|Pioneer Venus 1|Pioneer Venus Orbiter studied Venus from orbit.
5|Mariner 10||Mariner 10 flew past Venus and Mercury.

culture-space-telescope|Name a telescope launched into space.|Think of devices, companies, and real-world technology.|https://science.nasa.gov/universe/telescopes/
0|Hubble|Hubble Space Telescope;HST|Hubble observes the universe from orbit.
0|James Webb Space Telescope|JWST;Webb|James Webb Space Telescope observes primarily infrared light.
1|Chandra|Chandra X-ray Observatory|Chandra observes astronomical X-rays.
1|Kepler|Kepler Space Telescope|Kepler searched for exoplanet transits.
2|Spitzer|Spitzer Space Telescope|Spitzer observed infrared light.
2|TESS|Transiting Exoplanet Survey Satellite|TESS searches for exoplanets by measuring changes in stellar brightness.
3|Gaia||Gaia measured stellar positions and motions.
3|Herschel|Herschel Space Observatory|Herschel observed far-infrared and submillimeter wavelengths.
4|XMM-Newton||XMM-Newton is an ESA X-ray observatory.
4|Hipparcos||Hipparcos measured stellar positions.
5|IUE|International Ultraviolet Explorer|IUE observed ultraviolet light.
5|ASTRO-H|Hitomi|ASTRO-H was a Japanese X-ray observatory.

culture-rocket|Name a rocket designed to launch payloads into space.|Think of devices, companies, and real-world technology.|https://www.nasa.gov/missions/
0|Falcon 9|Falcon Nine|Falcon 9 is a SpaceX orbital launch vehicle.
0|Saturn V|Saturn 5|Saturn V launched Apollo missions.
1|Falcon Heavy||Falcon Heavy uses three Falcon first-stage cores.
1|Space Launch System|SLS|Space Launch System is NASA's Artemis launch vehicle.
2|Soyuz|Soyuz rocket|Soyuz is a Russian orbital launcher family.
2|Atlas V|Atlas 5|Atlas V is a United Launch Alliance rocket.
3|Ariane 5|Ariane V|Ariane 5 is a European orbital launch vehicle.
3|Electron|Rocket Lab Electron|Electron is a small orbital launcher.
4|Vega||Vega is a European small-payload launcher.
4|H-IIA|H2A|H-IIA is a Japanese orbital launcher.
5|Scout|Scout rocket|Scout was a solid-fueled American launch vehicle.
5|Pegasus|Pegasus rocket|Pegasus is an air-launched orbital rocket.

culture-laptop-brand|Name a laptop computer brand.|Think of devices, companies, and real-world technology.|https://www.computerhistory.org/timeline/computers/
0|Apple|MacBook|Apple markets MacBook laptops.
0|Dell||Dell markets XPS and Inspiron laptops.
1|HP|Hewlett Packard|HP markets Pavilion and EliteBook laptops.
1|Lenovo|ThinkPad|Lenovo markets ThinkPad and IdeaPad laptops.
2|ASUS||ASUS markets Zenbook laptops designed for portable computing.
2|Acer||Acer markets Aspire laptops for personal and everyday computing.
3|Microsoft|Surface|Microsoft markets Surface laptops.
3|MSI|Micro-Star International|MSI markets gaming and productivity laptops.
4|Razer|Razer Blade|Razer markets Blade laptops designed for gaming and creative workloads.
4|Framework|Framework Computer|Framework makes repairable modular laptops.
5|System76||System76 markets Linux laptops.
5|TUXEDO Computers|Tuxedo|TUXEDO Computers markets Linux laptops.

culture-chip-maker|Name a company that designs or manufactures computer chips.|Think of devices, companies, and real-world technology.|https://www.semiconductors.org/
0|Intel||Intel designs and manufactures processors.
0|AMD|Advanced Micro Devices|AMD designs central processing units and graphics processing units.
1|NVIDIA||NVIDIA designs graphics and AI chips.
1|Qualcomm||Qualcomm designs mobile chips.
2|Apple||Apple designs custom system-on-chip products.
2|Samsung||Samsung makes memory and logic chips.
3|TSMC|Taiwan Semiconductor Manufacturing Company|TSMC manufactures chips for other companies.
3|MediaTek||MediaTek designs mobile chips.
4|Broadcom||Broadcom designs communication chips.
4|Micron|Micron Technology|Micron manufactures memory chips.
5|NXP|NXP Semiconductors|NXP designs automotive and embedded chips.
5|Lattice Semiconductor|Lattice|Lattice Semiconductor designs programmable logic chips.

culture-wearable|Name a wearable electronic device.|Think of devices, companies, and real-world technology.|https://www.britannica.com/technology/wearable-technology
0|Smartwatch|smart watch|Smartwatch displays information and tracks activities.
0|Fitness tracker|activity tracker|Fitness tracker measures activity with wearable sensors.
1|Wireless earbuds|Bluetooth earbuds|Wireless earbuds play sound while worn.
1|VR headset|virtual reality headset|VR headset displays immersive environments.
2|Smart glasses||Smart glasses display information or capture data.
2|Smart ring||Smart ring can track metrics using compact sensors.
3|Hearing aid|digital hearing aid|Hearing aid processes sound for the wearer.
3|Continuous glucose monitor|CGM|Continuous glucose monitor tracks glucose with a wearable sensor.
4|Wearable ECG monitor|ECG patch|Wearable ECG monitor measures electrical heart activity.
4|Haptic vest||Haptic vest produces tactile sensations.
5|Electronic skin patch|epidermal sensor|Electronic skin patch can monitor body signals.
5|Wearable EMG sensor|EMG armband|Wearable EMG sensor measures muscle electrical activity.

culture-historic-computer|Name a computer model introduced before 1985.|Think of devices, companies, and real-world technology.|https://www.computerhistory.org/timeline/computers/
0|Apple Macintosh|Macintosh;Macintosh 128K|Apple Macintosh was introduced in 1984.
0|IBM PC|IBM 5150|IBM PC was introduced in 1981.
1|Apple II|Apple 2|Apple II was introduced in 1977.
1|Commodore 64|C64|Commodore 64 was introduced in 1982.
2|Atari 800||Atari 800 was a home computer introduced in 1979.
2|TRS-80||TRS-80 was introduced in 1977.
3|ZX Spectrum|Sinclair ZX Spectrum|ZX Spectrum was introduced in 1982.
3|Altair 8800|MITS Altair|Altair 8800 was introduced in 1975.
4|BBC Micro||BBC Micro was introduced for the BBC Computer Literacy Project.
4|PDP-8||PDP-8 was a DEC minicomputer introduced in 1965.
5|Ferranti Mark 1||Ferranti Mark 1 was delivered in 1951.
5|LINC|Laboratory Instrument Computer|LINC was developed in the early 1960s.

culture-electric-car-brand|Name a brand that has sold battery-electric cars.|Think of devices, companies, and real-world technology.|https://afdc.energy.gov/vehicles/electric
0|Tesla||Tesla sells battery-electric vehicles.
0|Ford||Ford sells electric vehicles including Mustang Mach-E.
1|BMW||BMW sells battery-electric i models.
1|Hyundai||Hyundai sells electric vehicles including Ioniq models.
2|Kia||Kia sells electric vehicles including EV6.
2|Volkswagen|VW|Volkswagen sells battery-electric ID models.
3|Nissan||Nissan introduced the Leaf electric car.
3|BYD||BYD sells battery-electric cars.
4|Rivian||Rivian sells electric vehicles.
4|Polestar||Polestar sells battery-electric cars.
5|Lucid|Lucid Motors|Lucid makes electric luxury cars.
5|VinFast||VinFast sells battery-electric vehicles.
`),
  ...collection('methods', `
culture-tech-founder|Name someone who founded or co-founded a technology company.|Think of real people, events, and ideas from technology history.|https://computerhistory.org/timelines/
0|Steve Jobs|Jobs|Steve Jobs co-founded Apple with Steve Wozniak and Ronald Wayne.
0|Bill Gates|Gates|Bill Gates co-founded Microsoft.
1|Mark Zuckerberg|Zuckerberg|Mark Zuckerberg co-founded Facebook.
1|Jeff Bezos|Bezos|Jeff Bezos founded Amazon, which started as an online bookseller.
2|Steve Wozniak|Wozniak;Woz|Steve Wozniak co-founded Apple.
2|Elon Musk|Musk|Elon Musk founded SpaceX in 2002 to develop space launch technology.
3|Jensen Huang|Huang|Jensen Huang co-founded NVIDIA.
3|Michael Dell|Dell|Michael Dell founded the company that became Dell Technologies.
4|Marc Benioff|Benioff|Marc Benioff co-founded Salesforce.
4|Melanie Perkins|Perkins|Melanie Perkins co-founded Canva.
5|An Wang|Wang|An Wang founded Wang Laboratories.
5|Sandra Lerner|Lerner|Sandra Lerner co-founded Cisco Systems.

culture-tech-ceo|Name someone who has been CEO of a technology company.|Think of real people, events, and ideas from technology history.|https://computerhistory.org/timelines/
0|Steve Jobs|Jobs|Steve Jobs served as CEO of Apple.
0|Bill Gates|Gates|Bill Gates served as CEO of Microsoft.
1|Mark Zuckerberg|Zuckerberg|Mark Zuckerberg served as CEO of Facebook and Meta.
1|Elon Musk|Musk|Elon Musk served as CEO of Tesla.
2|Tim Cook|Cook|Tim Cook became Apple's CEO in 2011.
2|Satya Nadella|Nadella|Satya Nadella became Microsoft's CEO in 2014.
3|Jensen Huang|Huang|Jensen Huang served as CEO of NVIDIA.
3|Lisa Su|Su|Lisa Su became AMD's CEO in 2014.
4|Ginni Rometty|Virginia Rometty;Rometty|Ginni Rometty served as IBM's CEO.
4|Meg Whitman|Whitman|Meg Whitman served as CEO of eBay and Hewlett-Packard.
5|John Sculley|Sculley|John Sculley served as Apple's CEO in the 1980s and 1990s.
5|Ellen Hancock|Hancock|Ellen Hancock served as CEO of Exodus Communications.
0|Sam Altman|Altman|Sam Altman has served as CEO of OpenAI.
1|Sundar Pichai|Pichai|Sundar Pichai became CEO of Google in 2015.
1|Jeff Bezos|Bezos|Jeff Bezos served as CEO of Amazon until 2021.
2|Andy Jassy|Jassy|Andy Jassy became Amazon's CEO in 2021.
2|Steve Ballmer|Ballmer|Steve Ballmer served as CEO of Microsoft from 2000 to 2014.
2|Susan Wojcicki|Wojcicki|Susan Wojcicki served as CEO of YouTube.
3|Eric Schmidt|Schmidt|Eric Schmidt served as CEO of Google.
3|Larry Page|Page|Larry Page served as CEO of Google and Alphabet.
3|Reed Hastings|Hastings|Reed Hastings served as CEO of Netflix.
3|Pat Gelsinger|Gelsinger|Pat Gelsinger served as CEO of Intel.
4|Shantanu Narayen|Narayen|Shantanu Narayen has served as CEO of Adobe.
4|Arvind Krishna|Krishna|Arvind Krishna has served as CEO of IBM.
4|Dara Khosrowshahi|Khosrowshahi|Dara Khosrowshahi has served as CEO of Uber.
5|Carol Bartz|Bartz|Carol Bartz served as CEO of Autodesk and Yahoo.

culture-computing-pioneer|Name a person who made an important contribution to computing history.|Think of real people, events, and ideas from technology history.|https://www.computerhistory.org/timeline/
0|Alan Turing|Turing|Alan Turing developed foundational ideas about computation.
0|Ada Lovelace|Lovelace|Ada Lovelace wrote notes about the Analytical Engine.
1|Charles Babbage|Babbage|Charles Babbage designed mechanical computing machines.
1|Grace Hopper|Hopper|Grace Hopper helped develop early compilers.
2|Tim Berners-Lee|Berners-Lee|Tim Berners-Lee invented the World Wide Web.
2|John von Neumann|von Neumann|John von Neumann contributed to stored-program computer architecture.
3|Claude Shannon|Shannon|Claude Shannon developed foundational information theory.
3|Donald Knuth|Knuth|Donald Knuth authored foundational works on algorithms.
4|Barbara Liskov|Liskov|Barbara Liskov contributed to programming language and systems design.
4|Konrad Zuse|Zuse|Konrad Zuse built early programmable computers.
5|Jean Sammet|Sammet|Jean Sammet contributed to languages including COBOL.
5|Maurice Wilkes|Wilkes|Maurice Wilkes led development of EDSAC.

culture-tech-conference|Name a technology conference or industry convention.|Think of real people, events, and ideas from technology history.|https://www.ces.tech/
0|CES|Consumer Electronics Show|CES is a consumer technology convention.
0|WWDC|Worldwide Developers Conference|WWDC is Apple's developer conference.
1|Google I/O|Google IO|Google I/O is Google's developer event.
1|Microsoft Build|MS Build|Microsoft Build is Microsoft's developer conference.
2|DEF CON|Defcon|DEF CON is a computer security conference.
2|GDC|Game Developers Conference|GDC is an event for the game industry.
3|MWC|Mobile World Congress|MWC focuses on mobile technology.
3|SIGGRAPH||SIGGRAPH focuses on computer graphics and interactive techniques.
4|AWS re:Invent|AWS reInvent|AWS re:Invent is an AWS cloud conference.
4|FOSDEM||FOSDEM is a gathering for free and open-source developers.
5|SPLASH|Systems Programming Languages and Applications Software for Humanity|SPLASH is an ACM software conference.
5|OSDI|Operating Systems Design and Implementation|OSDI is a systems research conference.
1|Apple Event|Apple keynote|Apple hosts technology product announcement events.
2|Black Hat|Black Hat USA|Black Hat is an information security conference series.
3|PyCon|Python Conference|PyCon is a conference series about Python.
3|SXSW|South by Southwest|SXSW includes technology, interactive media, and cultural programming.
4|KubeCon|KubeCon CloudNativeCon|KubeCon focuses on cloud-native and Kubernetes technologies.
5|USENIX ATC|USENIX Annual Technical Conference|USENIX ATC is a research conference on computing systems.

culture-language-creator|Name someone who created or helped create a programming language.|Think of real people, events, and ideas from technology history.|https://www.computerhistory.org/timeline/software-languages/
0|Guido van Rossum|Guido;van Rossum|Guido van Rossum created Python.
0|James Gosling|Gosling|James Gosling led the creation of Java.
1|Brendan Eich|Eich|Brendan Eich created JavaScript.
1|Dennis Ritchie|Ritchie|Dennis Ritchie created C, a language widely used in systems programming.
2|Bjarne Stroustrup|Stroustrup|Bjarne Stroustrup created C++.
2|Yukihiro Matsumoto|Matsumoto;Matz|Yukihiro Matsumoto created Ruby.
3|Anders Hejlsberg|Hejlsberg|Anders Hejlsberg led the design of C# and TypeScript.
3|Rob Pike|Pike|Rob Pike helped create Go with Robert Griesemer and Ken Thompson.
4|Graydon Hoare|Hoare|Graydon Hoare initiated development of Rust.
4|Niklaus Wirth|Wirth|Niklaus Wirth created Pascal, a language designed to encourage structured programming.
5|John Backus|Backus|John Backus led the team that developed Fortran.
5|Kristen Nygaard|Nygaard|Kristen Nygaard co-created Simula.

culture-game-designer|Name a person known for designing video games.|Think of real people, events, and ideas from technology history.|https://www.museumofplay.org/
0|Shigeru Miyamoto|Miyamoto|Shigeru Miyamoto helped create Mario and Zelda games.
0|Markus Persson|Notch;Persson|Markus Persson created the original Minecraft.
1|Hideo Kojima|Kojima|Hideo Kojima designed Metal Gear games.
1|Toby Fox|Fox|Toby Fox created Undertale, an independent role-playing video game.
2|Sid Meier|Meier|Sid Meier designed Civilization.
2|Will Wright|Wright|Will Wright designed SimCity and The Sims.
3|Jonathan Blow|Blow|Jonathan Blow designed Braid and The Witness.
3|Masahiro Sakurai|Sakurai|Masahiro Sakurai created Kirby and directed the Super Smash Bros. series.
4|Roberta Williams|Williams|Roberta Williams designed King's Quest games.
4|Richard Garriott|Garriott;Lord British|Richard Garriott created Ultima.
5|Yu Suzuki|Suzuki|Yu Suzuki designed arcade games and Shenmue.
5|Jordan Mechner|Mechner|Jordan Mechner created Prince of Persia.

culture-historic-media|Name a physical format historically used to distribute software or digital data.|Think of real people, events, and ideas from technology history.|https://www.computerhistory.org/timeline/memory-storage/
0|CD|CD-ROM;compact disc|CD stores digital data on optical discs.
0|DVD|DVD-ROM|DVD stores digital data on higher-capacity optical discs.
1|Floppy disk|diskette;floppy|Floppy disk stores data on magnetic disks.
1|USB flash drive|thumb drive;USB stick|USB flash drive stores data on portable solid-state memory.
2|Game cartridge|ROM cartridge|Game cartridge stores software in chips.
2|Magnetic tape|data tape|Magnetic tape stores data on magnetic material.
3|Zip disk|Iomega Zip|Zip disk is a removable magnetic disk format.
3|Punch card|punched card|Punch card stores data as holes in cards.
4|Jaz disk|Iomega Jaz|Jaz disk is a removable hard disk format.
4|Magneto-optical disc|MO disc|Magneto-optical disc combines magnetic and optical recording.
5|Bernoulli disk|Bernoulli Box|Bernoulli disk is a removable magnetic storage format.
5|Paper tape|punched tape|Paper tape stores instructions as holes in paper.

culture-web-history|Name a website or online service that existed before 2005.|Think of real people, events, and ideas from technology history.|https://www.computerhistory.org/timeline/networking-the-web/
0|Google||Google began as a search service in the 1990s.
0|Amazon||Amazon started as an online bookseller in the 1990s.
1|eBay||eBay launched as an online auction service in the 1990s.
1|Wikipedia||Wikipedia launched in 2001 as a collaboratively edited encyclopedia.
2|Yahoo||Yahoo began as a web directory in the 1990s.
2|Facebook||Facebook launched in 2004 as a social networking service.
3|Myspace||Myspace launched in 2003 as an online social networking service.
3|LiveJournal||LiveJournal started in 1999 as an online blogging and journaling service.
4|GeoCities||GeoCities hosted personal websites in the 1990s.
4|Friendster||Friendster launched in 2002 as an early social networking service.
5|AltaVista||AltaVista launched as a search engine in 1995.
5|The WELL|Whole Earth Lectronic Link|The WELL began as an online community in 1985.

culture-tech-invention|Name an invention that changed how people communicate over distance.|Think of real people, events, and ideas from technology history.|https://www.computerhistory.org/timeline/networking-the-web/
0|Telephone|phone|Telephone transmits voice over distance.
0|Radio||Radio uses electromagnetic waves to transmit signals.
1|Internet||Internet connects computer networks worldwide.
1|Telegraph||Telegraph transmits encoded signals over distance.
2|Email|electronic mail|Email sends messages over computer networks.
2|Communication satellite|communications satellite|Communication satellite relays signals between distant locations.
3|Fax machine|fax|Fax machine transmits document images over links.
3|Fiber-optic cable|optical fiber|Fiber-optic cable transmits information as pulses of light.
4|Packet switching||Packet switching divides network data into packets.
4|Optical telegraph|semaphore telegraph|Optical telegraph uses visible signals between stations.
5|Heliograph||Heliograph uses reflected sunlight for signaling.
5|Photophone||Photophone transmitted sound using modulated light.

culture-open-source|Name an open-source software project.|Think of real people, events, and ideas from technology history.|https://opensource.org/
0|Linux|Linux kernel|Linux is distributed under the GPL.
0|Firefox|Mozilla Firefox|Firefox is an open-source web browser.
1|Blender||Blender is an open-source 3D creation suite.
1|Python|CPython|Python is an openly licensed programming language implementation.
2|VLC|VLC media player|VLC is an open-source multimedia player.
2|GIMP||GIMP is an open-source image editor.
3|LibreOffice||LibreOffice is an open-source office suite.
3|Kubernetes|K8s|Kubernetes is an open-source container orchestration system.
4|Apache HTTP Server|Apache httpd|Apache HTTP Server is an open-source web server.
4|Inkscape||Inkscape is an open-source vector graphics editor.
5|Plan 9 from Bell Labs|Plan 9|Plan 9 from Bell Labs is an openly licensed operating system.
5|GNU Octave|Octave|GNU Octave is an open-source numerical computing program.

culture-tech-award|Name a prize or award recognizing contributions to science, engineering, or computing.|Think of real people, events, and ideas from technology history.|https://awards.acm.org/
0|Nobel Prize|Nobel|Nobel Prize recognizes contributions in several scientific disciplines.
0|Turing Award|ACM Turing Award|Turing Award recognizes major contributions to computing.
1|Fields Medal||Fields Medal recognizes achievements in mathematics.
1|IEEE Medal of Honor||IEEE Medal of Honor recognizes outstanding electrical engineering achievements.
2|National Medal of Technology and Innovation||National Medal of Technology and Innovation recognizes technological achievements in the United States.
2|National Medal of Science||National Medal of Science recognizes contributions to science in the United States.
3|Queen Elizabeth Prize for Engineering|QEPrize|Queen Elizabeth Prize for Engineering recognizes major engineering innovations.
3|Draper Prize|Charles Stark Draper Prize|Draper Prize recognizes engineering achievements.
4|Millennium Technology Prize||Millennium Technology Prize recognizes beneficial technological innovations.
4|Japan Prize||Japan Prize recognizes contributions in science and technology.
5|Kyoto Prize||Kyoto Prize recognizes achievements including advanced technology.
5|Lovelace Medal||Lovelace Medal recognizes contributions to computing.
`),
];
