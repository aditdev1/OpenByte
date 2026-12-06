import { collection } from './read.ts';

export const softwareExpansion = collection('software', `
web-browser|Name a web browser.|Think of the app you open to visit a website.|https://developer.mozilla.org/en-US/docs/Glossary/Browser
0|Google Chrome|Chrome|Chrome uses Chromium as its open source foundation.
0|Safari|Apple Safari|Safari is Apple’s web browser and uses WebKit.
0|Microsoft Edge|Edge|Edge is Microsoft’s browser and is built on Chromium.
1|Firefox|Mozilla Firefox|Firefox uses Mozilla’s Gecko rendering engine.
1|Opera||Opera is a web browser with built-in tools such as workspaces.
2|Chromium||Chromium is an open source browser project used as the base for several browsers.
2|Brave||Brave offers tracking protection in a Chromium-based browser.
3|Vivaldi||Vivaldi is a Chromium-based browser with customizable tab layouts.
4|GNOME Web|Epiphany|GNOME Web is a WebKit browser for the GNOME desktop.
5|Dillo||Dillo is a small graphical web browser designed for low resource use.|https://dillo-browser.github.io/

search-engine|Name a service for searching the web.|Think of where you type words to find a website you don’t know yet.|https://www.searchenginejournal.com/seo-guide/search-engines/
0|Google Search|Google|Google Search indexes web pages to retrieve relevant results.
0|Bing|Microsoft Bing|Bing is Microsoft’s web search engine.
1|Yahoo Search|Yahoo|Yahoo provides a web search service alongside its other products.
1|DuckDuckGo|Duck Duck Go;DDG|DuckDuckGo offers web search with a focus on privacy.
2|Ecosia||Ecosia is a web search service that funds climate-related projects.
3|Brave Search||Brave Search operates its own web index.
4|Mojeek||Mojeek crawls pages to build its own independent search index.
5|Stract||Stract is an open source web search project with configurable result ranking.|https://github.com/StractOrg/stract

image-editor|Name an app for editing pictures.|Think of how you crop a photo, adjust the colors, or draw on it.|https://www.gimp.org/
0|Photoshop|Adobe Photoshop|Photoshop edits images with tools such as layers and masks.
0|Microsoft Paint|MS Paint;Paint|Paint can draw on and edit images in Windows.
0|Canva||Canva is a visual design tool that also lets you edit photos.
0|Apple Photos|iPhone Photos;Photos|Apple Photos can crop photos and adjust how they look.
1|Google Photos||Google Photos includes photo cropping and adjustment tools.
2|GIMP|GNU Image Manipulation Program|GIMP is a free raster image editor with layers and plug-ins.
3|Krita||Krita specializes in digital painting and also edits raster images.
4|Photopea||Photopea is a browser image editor that reads PSD files.
5|mtPaint||mtPaint is a lightweight raster graphics editor with tools for pixel art.|https://mtpaint.sourceforge.net/

video-editor|Name an app for editing videos.|Think of what you might use to trim clips for a class project.|https://www.adobe.com/products/premiere.html
0|CapCut|Cap Cut|CapCut edits short videos and can add text, effects, and transitions.
0|iMovie|Apple iMovie|iMovie lets you arrange, trim, and combine clips on Apple devices.
0|Microsoft Clipchamp|Clipchamp|Clipchamp is Microsoft’s video editor for Windows and the web.
1|Adobe Premiere|Premiere Pro;Adobe Premiere Pro;Premiere|Premiere combines footage, audio, titles, and effects on timelines.
1|Adobe Express||Adobe Express provides templates and basic editing tools for short videos.
2|DaVinci Resolve|Resolve|DaVinci Resolve combines editing with color correction and audio tools.
3|Shotcut||Shotcut is a free video editor that can work with many media formats.
4|Kdenlive||Kdenlive is an open source editor based on the MLT multimedia framework.
5|Cinelerra-GG|Cinelerra GG;Cinelerra|Cinelerra-GG is a Linux video editor descended from Cinelerra.|https://www.cinelerra-gg.org/

presentation-app|Name a tool for making slide presentations.|Think of what your class uses to put pictures and words on a slide.|https://www.microsoft.com/en-us/microsoft-365/powerpoint
0|PowerPoint|Microsoft PowerPoint;Power Point|PowerPoint arranges content into slides with layouts, notes, and transitions.
0|Google Slides|Slides|Google Slides supports collaborative editing of presentations in a browser.
0|Canva||Canva offers templates and a visual editor for presentations.
1|Keynote|Apple Keynote|Keynote is Apple’s slide editor and includes built-in animations.
2|Prezi||Prezi can move between parts of a presentation on a zoomable canvas.
3|LibreOffice Impress|Impress|Impress is an open source slide editor that supports OpenDocument presentations.
4|Reveal.js|revealjs|Reveal.js builds browser-based slide decks from HTML or Markdown.
5|Slidev||Slidev generates web slide decks from Markdown with Vue components.|https://sli.dev/

word-processor|Name an app for writing a document.|Think of where you type an essay and change the font or spacing.|https://www.microsoft.com/en-us/microsoft-365/word
0|Microsoft Word|Word;MS Word|Word edits documents with formatting, comments, and revision tracking.
0|Google Docs|Docs;Google Documents|Google Docs lets several people edit the same document together.
0|Apple Pages|Pages|Pages is Apple’s word processor and page layout app.
1|WordPad||WordPad was a basic Windows editor with rich-text formatting.
2|LibreOffice Writer|Writer|Writer is a free word processor that uses OpenDocument Text by default.
3|ONLYOFFICE Documents|ONLYOFFICE Document Editor;OnlyOffice|ONLYOFFICE Document Editor can edit common word processing files in a browser.
4|AbiWord||AbiWord is a lightweight open source word processor.
5|Calligra Words|Words|Calligra Words is the word processor in KDE’s Calligra suite.|https://calligra.org/words/

web-page-part|Name something you can put on a web page.|Think of what you read, click, watch, or fill in on a site.|https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements
0|Image|picture;photo;img|The img element displays a picture and can provide alternative text.
0|Link|hyperlink;anchor;a tag|A link points to another page, file, or location in a document.
0|Button||A button lets someone trigger an action with a click or keyboard press.
1|Form||A form groups controls for collecting and submitting information.
2|Iframe|inline frame|An iframe embeds a separate document, such as a map, inside a page.
3|Canvas||A canvas exposes a drawing surface that scripts can paint on.
4|Details disclosure|details;details element|A details element provides a disclosure that can be opened and closed.
5|Ruby annotation|ruby;ruby element|A ruby element places pronunciation annotations alongside characters, as in Japanese text.

writing-format|Name a format for saving written documents.|Think of what you could attach when a teacher asks for your essay.|https://www.loc.gov/preservation/digital/formats/
0|PDF|.pdf;Portable Document Format|PDF preserves a document’s page layout across devices.
0|DOCX|.docx;Word document|DOCX is an Office Open XML word-processing format.
0|Plain text|.txt;txt;text file|Plain text stores characters without styling or page layout.
1|DOC|.doc|DOC was the main binary file format in older versions of Microsoft Word.
2|RTF|.rtf;Rich Text Format|RTF uses text-based commands to preserve basic styling.
3|ODT|.odt;OpenDocument Text|ODT is the OpenDocument format for text documents.
4|DocBook||DocBook is an XML vocabulary used for structured technical documentation.
5|TEI XML|TEI;Text Encoding Initiative|TEI provides XML conventions for describing the structure of texts, including historical editions.|https://tei-c.org/

image-format|Name a type of image file.|Think of the letters after the dot in a photo or screenshot filename.|https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types
0|JPEG|JPG;.jpeg;.jpg|JPEG commonly uses lossy compression to make photos smaller.
1|HEIC|.heic;HEIF;.heif|HEIC files commonly store a compressed photo in a HEIF container.
0|PNG|.png;Portable Network Graphics|PNG compresses images without changing their pixels and supports transparency.
0|GIF|.gif;Graphics Interchange Format|GIF uses a limited color palette and can store short animations.
1|SVG|.svg;Scalable Vector Graphics|SVG describes shapes that remain sharp when resized.
2|WebP|.webp|WebP supports lossy and lossless compression and transparency.
3|AVIF|.avif|AVIF stores images using AV1 compression inside an image container.
4|OpenEXR|EXR;.exr|OpenEXR can store high dynamic range image data for visual effects.
5|FITS|.fits;Flexible Image Transport System|FITS stores scientific images and metadata and is widely used in astronomy.|https://fits.gsfc.nasa.gov/

sound-format|Name a type of audio file.|Think of what the filename might end with if you save a song or recording.|https://www.loc.gov/preservation/digital/formats/fdd/sound_fdd.shtml
0|MP3|.mp3|MP3 removes some information to store audio in a smaller file.
0|WAV|Waveform Audio;.wav;WAVE|WAV is a container often used for uncompressed recordings.
0|M4A|.m4a|M4A is a common extension for audio stored in an MPEG-4 container.
1|FLAC|.flac;Free Lossless Audio Codec|FLAC compresses audio so the original samples can be recovered exactly.
2|AAC|Advanced Audio Coding;.aac|AAC is a lossy audio codec used in many media services and devices.
3|Opus|.opus|Opus was designed for speech and music, including live communications.
4|WavPack|.wv|WavPack offers lossless and hybrid audio compression modes.
5|Matroska Audio|MKA;.mka|MKA uses the Matroska container for audio streams and related metadata.

video-format|Name a type of video file.|Think of what the filename might end with when you share a clip.|https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Containers
0|MP4|.mp4|MP4 is a common container for video, audio, and other tracks.
0|MOV|.mov;QuickTime movie|MOV uses the QuickTime file format developed by Apple.
0|AVI|.avi;Audio Video Interleave|AVI is a Microsoft multimedia container based on RIFF.
1|WebM|.webm|WebM is designed for media playback on the web.
2|Matroska|MKV;.mkv|Matroska can hold several video, audio, and subtitle tracks.
3|MPEG Transport Stream|MPEG-TS;MPEG TS;.ts|MPEG transport streams carry timed media in packets suitable for broadcasting.
4|MXF|.mxf;Material Exchange Format|MXF exchanges media and metadata in professional production workflows.
5|NUT|.nut;NUT container|NUT is a multimedia container designed with simple seeking and low overhead.|https://ffmpeg.org/nut.html

note-app|Name an app that can keep notes.|Think of where you jot down homework or make a checklist.|https://www.microsoft.com/en-us/microsoft-365/onenote/digital-note-taking-app
0|Apple Notes|Notes;iPhone Notes|Apple Notes can keep text, checklists, and attachments together.
0|Google Keep|Keep|Google Keep supports quick notes, reminders, and checklists.
0|Microsoft OneNote|OneNote;One Note|OneNote organizes pages into sections and notebooks.
1|Notion||Notion combines pages with content blocks and structured databases.
2|Evernote||Evernote organizes notes and can save material from web pages.
3|Obsidian||Obsidian stores Markdown notes as local files and connects them with links.
4|Joplin||Joplin can store Markdown notes offline and sync across devices.
5|Zim Desktop Wiki|Zim|Zim links pages in a personal desktop wiki stored in plain-text files.|https://zim-wiki.org/

calendar|Name a digital calendar.|Think of where you might add an event or check when a class starts.|https://support.google.com/calendar/
0|Google Calendar||Google Calendar organizes events with reminders and shared calendars.
0|Apple Calendar|iCal;iPhone Calendar|Apple Calendar displays events from local and connected online calendars.|https://support.apple.com/guide/calendar/welcome/mac
0|Outlook Calendar|Microsoft Outlook;Outlook|Outlook includes a calendar that can send meeting invitations.
1|Samsung Calendar||Samsung Calendar displays schedules on Galaxy devices and connects to calendar accounts.
2|Proton Calendar||Proton Calendar encrypts event information for its users.
3|Thunderbird Calendar|Lightning|Thunderbird’s calendar supports invitations and remote calendar accounts.
4|GNOME Calendar||GNOME Calendar connects the GNOME desktop to local and online calendar accounts.
5|Khal||Khal lets you read and edit calendars in a terminal using local iCalendar files, which can be synced separately.|https://github.com/pimutils/khal

map-feature|Name a feature you can find in a map app.|Think about what you click to see traffic, get directions, or look at a place.|https://support.google.com/maps/
0|Directions|route;navigation|Directions connect a starting location and destination through a series of steps.
0|Traffic view|traffic;traffic layer|A traffic layer colors roads to show how quickly vehicles are moving.
0|Satellite view|satellite mode;satellite imagery|Satellite view shows the ground using photographed imagery instead of drawn roads alone.
1|Street View|street-level imagery|Street-level photos show what a road or building looks like from the ground.
2|Offline maps|offline map|Offline maps store map data locally so some features work without a connection.
3|Elevation profile|elevation chart|An elevation profile shows how height changes along a route.
4|Isochrone|isochrone map;travel time map|An isochrone shows the places reachable within a certain travel time.
5|Hillshade|hillshading;shaded relief|Hillshade renders slopes as if a light source were shining across the terrain.|https://docs.qgis.org/latest/en/docs/user_manual/working_with_raster/raster_properties.html

browser-action|Name something you can do with a browser tab.|Think of what you do when you want a new page or need to find a page again.|https://support.mozilla.org/en-US/kb/use-tabs-organize-lots-websites-single-window
0|Open a tab|new tab;open tab|A new tab lets you start another page inside the same browser window.
0|Close a tab|close tab|Closing a tab removes its page from the window.
0|Switch tabs|switch tab;change tab|Switching tabs brings a different open page to the front.
1|Duplicate a tab|duplicate tab|Duplicating a tab opens another tab at the same page.
1|Pin a tab|pin tab|Pinning keeps a tab smaller and near the start of the tab strip.
2|Mute a tab|mute tab;tab mute|Muting a tab silences that page without muting the whole device.
3|Group tabs|tab group|Tab groups help organize related pages together.
4|Send a tab to another device|send tab;send tab to device|A synced browser can send a link from an open tab to another device.
5|Discard a tab|tab discard;unload a tab|Discarding unloads the page from memory while leaving a tab that can be reloaded.|https://support.mozilla.org/en-US/kb/unload-tabs-reduce-system-memory-usage

game-engine|Name a tool for making video games.|Think of a tool that lets you create characters, worlds, or game rules.|https://www.gamedeveloper.com/
0|Scratch||Scratch lets you assemble game logic from blocks and move sprites around a stage.
0|Roblox Studio|Roblox|Roblox Studio is the editor for making Roblox experiences with Luau scripts.
0|Minecraft Education|Minecraft Education Edition|Minecraft Education supports building interactive worlds and programming with tools such as Code Builder.
1|Unity||Unity is a game engine and editor that supports development with C#.
2|Godot|Godot Engine|Godot builds games from scenes and nodes.
3|PICO-8|PICO8|PICO-8 is a fantasy console with built-in tools for small games.
4|Ren’Py|RenPy;Ren'Py|Ren’Py is a visual novel engine with its own scripting language and Python support.
5|Inform 7|Inform|Inform 7 builds interactive fiction from rules expressed in English-like source text.|https://ganelson.github.io/inform/

music-tool|Name an app for recording or making music.|Think of what you could use to record a voice or arrange beats.|https://www.audacityteam.org/
0|GarageBand|Garage Band|GarageBand includes instruments, recording, and music arrangement tools.
0|Voice Memos|Apple Voice Memos|Voice Memos records sound through an Apple device’s microphone.
0|BandLab|Band Lab|BandLab offers a browser and mobile music studio.
1|Audacity||Audacity records and edits audio tracks.
2|FL Studio|FruityLoops|FL Studio combines a sequencer and mixer for music production.
3|Ardour||Ardour is an open source digital audio workstation.
4|LMMS|Linux MultiMedia Studio|LMMS arranges instruments, patterns, and effects into songs.
5|Renoise||Renoise uses a tracker interface where notes and effects are entered in timed rows.|https://www.renoise.com/products/renoise

email-app|Name a service or app for email.|Think of where you open a message from a teacher or send one yourself.|https://support.google.com/mail/
0|Gmail|Google Mail|Gmail provides webmail and organizes messages with labels.
0|Microsoft Outlook|Outlook;Outlook.com|Outlook handles mail and integrates with a calendar.
0|Apple Mail|Mail;iPhone Mail|Apple Mail connects to accounts from different email providers.
1|Yahoo Mail|Yahoo|Yahoo Mail is a web and mobile email service.
2|Thunderbird|Mozilla Thunderbird|Thunderbird is a desktop email client that works with other providers.
3|Proton Mail|ProtonMail|Proton Mail offers end-to-end encryption between Proton accounts.
4|Claws Mail||Claws Mail is a lightweight graphical email client.
5|Mutt||Mutt is a text-based mail client operated from a terminal.|https://www.mutt.org/

3d-modeling|Name a tool for making a 3D model.|Think of what you could use to design something for a 3D printer.|https://www.tinkercad.com/
0|Tinkercad|Tinker CAD|Tinkercad builds models by combining basic shapes in a browser.
0|Blender||Blender is a free suite for 3D modeling, animation, and rendering.
0|SketchUp|Sketch Up|SketchUp lets you turn drawn surfaces into 3D features.
1|Fusion|Autodesk Fusion;Fusion 360|Fusion uses parametric features to design parts and assemblies.
2|FreeCAD|Free CAD|FreeCAD is an open source parametric CAD modeler.
3|Onshape||Onshape provides browser-based CAD with document history and collaboration.
4|OpenSCAD|Open SCAD|OpenSCAD generates 3D models from written descriptions of shapes and operations.
5|BRL-CAD|BRLCAD|BRL-CAD is a solid modeling system used for engineering geometry.|https://brlcad.org/

code-host|Name a place to store or share code online.|Think of where you might upload a project so someone else can see it.|https://docs.github.com/
0|GitHub|Git Hub|GitHub hosts Git repositories and tools for collaborating on changes.
0|Replit||Replit lets users build and share projects through a browser workspace.
0|Scratch|Scratch website|Scratch lets people share and remix the scripts in published projects.
1|GitLab|Git Lab|GitLab hosts repositories, merge requests, and automated workflows.
2|Bitbucket||Bitbucket is Atlassian’s Git hosting service.
3|Codeberg||Codeberg is a nonprofit forge that hosts free and open source projects.
4|SourceHut|Source Hut|SourceHut hosts repositories and builds with a minimal web interface and email workflows.
5|NotABug.org|NotABug|NotABug is a software forge for free projects with Git repositories.|https://notabug.org/

code-document|Name a file or feature that helps explain code.|Think of what helps a teammate figure out how a project works.|https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
0|Comment|code comment;comments|A comment explains something for readers and usually has no effect on the program.
0|README|README file;README.md|A README often introduces a project and explains how to use it.
0|Tutorial|guide;instructions|A tutorial guides someone through a task with steps and examples.
1|Code sample|example code;code example|A code sample illustrates how to use a feature in practice.
2|Docstring||A docstring can describe a function or class and be read by documentation tools.
3|Changelog|change log|A changelog describes changes from one version to the next.
4|API reference|API docs;API documentation|An API reference lists available operations and describes their inputs and outputs.
5|Man page|manual page;manpage|A man page is a formatted reference that can document a command or program interface.|https://man7.org/linux/man-pages/

screen-reader|Name a tool that reads a screen aloud.|Think of an accessibility tool that can speak menus, buttons, and text.|https://www.w3.org/WAI/people-use-web/tools-techniques/
0|VoiceOver|Voice Over;Apple VoiceOver|VoiceOver speaks and helps navigate content on Apple devices.
0|Narrator|Windows Narrator;Microsoft Narrator|Narrator is the screen reader included with Windows.
0|TalkBack|Android TalkBack;Talk Back|TalkBack is a screen reader for Android touch interfaces.
1|ChromeVox||ChromeVox is a screen reader built into ChromeOS.
2|NVDA|NonVisual Desktop Access|NVDA is a free screen reader for Windows.
3|JAWS|Job Access With Speech|JAWS is a Windows screen reader with speech and braille output.
4|Orca|GNOME Orca|Orca provides screen reading on Linux desktops using accessibility interfaces.
5|Speakup|Linux Speakup|Speakup is a Linux console screen reader that can connect to speech synthesizers.|https://www.linux-speakup.org/

chat-app|Name an app for sending instant messages.|Think of where you type a message and your friend can reply right away.|https://www.eff.org/deeplinks/2021/08/understanding-end-end-encryption
0|WhatsApp|Whats App|WhatsApp provides messages and calls protected by end-to-end encryption by default.
0|iMessage|Apple Messages;Messages|iMessage is Apple’s messaging service inside the Messages app.
0|Discord||Discord combines direct messages, text channels, and voice chat.
1|Google Chat||Google Chat supports direct messages and group spaces.
2|Signal|Signal Messenger|Signal protects private chats and calls with end-to-end encryption.
3|Element||Element is a messaging client for the Matrix protocol.
4|Pidgin||Pidgin is a chat client with plug-ins for several messaging protocols.
5|Profanity|Profanity XMPP|Profanity is an XMPP chat client designed to run in a terminal.|https://profanity-im.github.io/

virtual-meeting|Name an app for a video call.|Think of what you would open for an online class or a call with relatives.|https://www.ietf.org/technologies/webrtc/
0|Zoom|Zoom Meetings|Zoom hosts video meetings with screen sharing and participant controls.
0|FaceTime|Apple FaceTime|FaceTime provides video and audio calling on Apple platforms.
0|Google Meet|Meet|Google Meet runs group video calls in a browser or mobile app.
1|Skype||Skype was an internet calling service with voice and video calling.
1|Microsoft Teams|Teams|Teams supports video meetings, shared screens, and chat.
2|Discord||Discord can add video and screen sharing to voice channels.
3|Jitsi Meet|Jitsi|Jitsi Meet is an open source video conferencing application.
4|BigBlueButton||BigBlueButton supports online classrooms with tools such as a whiteboard and breakout rooms.
5|Galene|Galène|Galène is a lightweight browser-based videoconferencing server and client.|https://galene.org/

learning-platform|Name an app or website for taking or managing a class.|Think about where your teacher posts lessons, assignments, or quizzes.|https://edu.google.com/workspace-for-education/products/classroom/
0|Google Classroom|Classroom|Google Classroom helps teachers distribute assignments and return feedback.
0|Khan Academy|Khan|Khan Academy provides lessons and practice exercises for learners.
0|Canvas|Canvas LMS|Canvas manages lessons, assignments, grading, and course materials.
1|Schoology||Schoology is a learning management system for courses and assignments.
2|Moodle||Moodle is an open source learning management system.
3|Open edX|OpenEdX|Open edX is an open platform for delivering online courses.
4|Chamilo||Chamilo is an open source learning management system for courses and assessments.
5|ILIAS||ILIAS is an open source learning platform with course and test tools.|https://www.ilias.de/

password-manager|Name a tool that can save your passwords.|Think of the app or browser that remembers a sign-in for you.|https://www.cisa.gov/secure-our-world/use-strong-passwords
0|Google Password Manager|Chrome Password Manager;Google Passwords|Google Password Manager can save and fill sign-ins in Chrome and Android.
0|Apple Passwords|Passwords;iCloud Keychain;Keychain|Apple Passwords stores credentials and can sync them using iCloud Keychain.
0|Microsoft Edge|Edge|Edge includes a password manager that can save website sign-ins.
1|1Password|OnePassword|1Password organizes passwords and other records in vaults.
2|Bitwarden||Bitwarden is an open source password manager with client apps and browser extensions.
3|KeePass|Kee Pass|KeePass saves records in a local encrypted database.
4|KeePassXC||KeePassXC is a cross-platform application for managing KeePass databases.
5|pass|password-store;the standard unix password manager|Pass stores passwords in individual encrypted files and can track them in Git.|https://www.passwordstore.org/

drawing-format|Name a digital file format that can save shapes without pixels.|Think of what can keep a logo sharp when you enlarge it; vector files store shapes.|https://www.loc.gov/preservation/digital/formats/
0|PDF|.pdf|A PDF can store scalable lines and text alongside other page content.
0|SVG|.svg;Scalable Vector Graphics|SVG represents shapes and paths in an XML document.
1|AI|.ai;Adobe Illustrator file|Adobe Illustrator stores editable vector artwork in AI files.
1|EPS|.eps;Encapsulated PostScript|EPS can store PostScript instructions for drawing a standalone graphic.
2|DXF|.dxf;Drawing Exchange Format|DXF exchanges drawing data between computer-aided design tools.
3|WMF|Windows Metafile;.wmf|WMF records graphics operations for replay on Windows.
4|CGM|Computer Graphics Metafile;.cgm|CGM is a standardized interchange format for technical graphics.
5|PGF|PGF graphics|PGF provides a TeX graphics system for drawing vector diagrams.|https://ctan.org/pkg/pgf

animation-app|Name a tool for making an animation.|Think of software for moving a drawing, a character, or a slide across the screen.|https://www.blender.org/features/animation/
0|Scratch||Scratch can animate sprites by moving them or swapping costumes in code.
0|PowerPoint|Microsoft PowerPoint|PowerPoint can animate text and objects on slides.
0|FlipaClip||FlipaClip lets you draw and play back animation frames on a tablet or phone.
1|Blender||Blender animates scenes and characters using timelines and keyframes.
2|Adobe Animate|Animate;Flash Professional|Adobe Animate supports timeline animation with vector graphics.
3|OpenToonz||OpenToonz is a 2D animation production tool based on Toonz.
4|Synfig Studio|Synfig|Synfig interpolates vector shapes and other properties between animation keyframes.
5|TupiTube|Tupi|TupiTube is an open source tool for creating 2D animations.|https://www.tupitube.com/
`);
