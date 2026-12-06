// Prompt ID and rank apply to each answer in a block. Optional aliases use semicolons.
export const coverage = `
language 4
Factor|uses a stack and concatenative syntax
Idris|uses dependent types to express constraints in programs
Pony|uses actors and reference capabilities for concurrent programs
Ballerina|includes language features for integrating network services
PureScript|compiles a Haskell-like language to JavaScript
Unison|identifies definitions using hashes of their contents
Futhark|compiles array programs for parallel execution
Red|is derived from Rebol and supports domain-specific dialects
Wren|is a small embeddable language with lightweight fibers
Gleam|compiles typed functional code for Erlang or JavaScript
Janet|is an embeddable Lisp-like language
Hy|compiles Lisp-like syntax into Python code
Chapel|expresses parallel computations over distributed data
Vala|compiles a typed language to C for the GObject ecosystem
Hare|is a systems language emphasizing explicit allocation
Pharo|provides a Smalltalk language and live programming environment
Fantom|targets both the JVM and JavaScript

linux-distro 4
Bodhi Linux|uses the Moksha desktop environment
PCLinuxOS|is a desktop distribution with rolling updates
Porteus|is designed to run from removable media
Finnix|is a live system aimed at troubleshooting and recovery
Tails|routes internet connections through Tor by default
SparkyLinux|is a Debian-based distribution
antiX|is a lightweight Debian-based distribution
Artix Linux|is Arch-derived and offers several init systems
Parabola GNU/Linux-libre;Parabola Linux|is an Arch-derived distribution using freely licensed software

database 3
Airtable|organizes records in tables and supports linked records
Baserow|provides browser-based tables and views for structured records
NocoDB|presents database records with a spreadsheet-like interface
DuckDB|is an embedded analytical database
CockroachDB|provides distributed SQL storage
SurrealDB|offers SQL-like queries for a multi-model database
Firebird|is a relational SQL database
TimescaleDB|adds time-series features to PostgreSQL
Apache Druid;Druid|queries analytical event data
Apache Pinot;Pinot|serves low-latency analytical queries over event data
InfluxDB|stores time-series data such as metrics
OpenSearch|indexes documents for search and analysis
LanceDB|stores and searches vector embeddings

kernel 4
SerenityOS|is a Unix-like operating system with its own desktop
Redox OS;Redox|is a Unix-like system with a kernel written in Rust
MenuetOS|is an operating system written in assembly language
KolibriOS|is a small desktop operating system derived from MenuetOS
FreeRTOS|is a real-time kernel commonly used on microcontrollers
Zephyr RTOS;Zephyr|runs on embedded devices including microcontrollers
MINIX 3;MINIX|uses a microkernel architecture
Plan 9 from Bell Labs;Plan 9|represents many system resources as files
Inferno|runs applications using the Dis virtual machine
RISC OS|originated on ARM-based Acorn computers

web-framework 3
Astro|builds content-focused websites and can ship interactive components selectively
Fresh|is a web framework for the Deno runtime
Hono|provides web routing across multiple JavaScript runtimes
Fastify|is a Node.js web framework with a plugin system
Hanami|is a Ruby framework for web applications
Bottle|is a minimal Python web framework
Lit|helps build standards-based web components
Stencil|compiles reusable web components from TypeScript
Alpine.js;Alpine JS|adds interactive behavior using attributes in HTML
HTMX|lets HTML elements trigger HTTP requests and update portions of a page
Pelican|generates static sites from files such as Markdown
Zola|generates static sites and includes a template engine

editor 3
Kate|provides source highlighting and editing for many languages
Code::Blocks;Code Blocks|is a development environment commonly used for C and C++
Lazarus|is a visual development environment for Free Pascal
Qt Creator|supports editing and debugging Qt applications
Eric IDE;Eric Python IDE|provides editing and debugging tools for Python
Spyder|provides a Python editor and interactive scientific tools
Pulsar|is a source editor descended from Atom
CodeLite|supports C and C++ development
Lapce|is a code editor written in Rust
Kakoune|is a modal code editor centered on selections
Textadept|can be extended using Lua
Nova;Panic Nova|is a macOS code editor by Panic

runtime 4
MicroPython|runs a compact implementation of Python on microcontrollers
CircuitPython|runs Python programs on supported electronics boards
QuickJS|is a small embeddable JavaScript engine
JerryScript|executes JavaScript on resource-constrained devices
Hermes;Hermes engine|is a JavaScript engine used by React Native
Duktape|embeds JavaScript execution in other programs
GJS|uses SpiderMonkey to run JavaScript with GNOME libraries
Ruffle|executes supported Flash content as an emulator
DOSBox|emulates an environment for running DOS programs
Bochs|emulates an x86 computer and can run guest software

protocol 4
NNTP|transfers Usenet articles between clients and servers
Gopher|retrieves indexed documents from a Gopher server
WebDAV|extends HTTP to manage remote files
CalDAV|uses WebDAV to access calendar data
CardDAV|uses WebDAV to access address books
XMPP|exchanges messages using XML streams
Matrix protocol;Matrix|provides federated communication between homeservers
WireGuard|carries encrypted IP packets between VPN peers
RTP|transports real-time media such as audio and video
RTSP|controls streaming media sessions
SIP|sets up and manages multimedia communication sessions
Modbus|exchanges messages between industrial devices
CAN bus;Controller Area Network|carries messages among controllers on a shared bus
Zigbee|supports low-power wireless networks
Z-Wave|supports wireless communication among smart-home devices
Thread networking;Thread protocol|carries IPv6 traffic over a low-power mesh

sensor 3
Magnetometer|measures magnetic fields for heading or detection
Hall effect sensor;Hall sensor|detects magnetic fields using the Hall effect
Photodiode|converts incident light into electrical current
Strain gauge|changes resistance when stretched or compressed
Load cell|measures force applied to a mechanical structure
Reed switch|can detect a nearby magnet for position sensing
PIR sensor;passive infrared sensor|detects changes in infrared radiation
Thermopile|uses multiple thermocouples to detect radiant heat
Ultrasonic array|uses multiple sound transducers to locate reflecting surfaces
Capacitive proximity sensor|detects objects through a change in capacitance

filesystem 4
Restic|stores encrypted snapshots used to recover files
BorgBackup;Borg Backup|stores deduplicated file backups
Duplicati|creates encrypted backups on storage providers
Kopia|creates snapshots with compression and deduplication
Rclone|copies and synchronizes files across storage services
Everything search;Voidtools Everything|indexes filenames for fast Windows searches
Agent Ransack|searches filenames and file contents
Thunar|is the Xfce file manager
Nemo file manager;Nemo|is the Cinnamon desktop file manager
PCManFM|is a graphical file manager used by LXDE
Midnight Commander;GNU Midnight Commander|uses a two-pane terminal interface for working with files
ranger file manager;ranger|organizes file navigation in terminal columns

component 3
Schottky diode|uses a metal and semiconductor junction
Zener diode|can maintain a reference voltage in reverse breakdown
TVS diode;transient voltage suppressor diode|limits brief voltage spikes
JFET;junction field-effect transistor|controls a semiconductor channel with a junction
IGBT;insulated-gate bipolar transistor|switches substantial currents using an insulated gate
Darlington pair|connects two transistors to obtain higher current gain
Trimmer potentiometer;trimpot|provides an adjustable resistance for calibration
PTC thermistor|increases in resistance as its temperature rises
NTC thermistor|decreases in resistance as its temperature rises
Reed relay|uses a coil to operate magnetically actuated contacts
Flyback transformer|stores energy during part of a switching cycle for later transfer
Current transformer|transforms current for measurement or protection

sorting 4
Flashsort|uses classification by key value before completing the order
Library sort|leaves gaps between sorted entries to make insertions easier
Bead sort|models ordering through beads settling under gravity
Postman sort|partitions keys using their most significant digits
Topological sort;topological ordering|orders graph nodes so dependencies come before dependents
Natural sort;natural order|compares embedded numbers numerically when sorting text

data-structure 4
Interval tree|supports searching for overlapping intervals
Suffix array|stores suffix positions in lexicographic order
Suffix automaton|compactly represents a string's substrings
Treap|combines binary-search ordering and heap priorities
Splay tree|moves recently accessed nodes toward the root
B-tree;B tree|keeps multiple sorted keys per node to reduce tree height
B+ tree;B plus tree|stores searchable records at leaf nodes under an index
AA tree|uses restricted level rules for balancing
Van Emde Boas tree;vEB tree|supports ordered operations on integer keys in a bounded universe
R-tree;R tree|indexes spatial objects with bounding regions
BK-tree;Burkhard Keller tree|uses a metric to index nearby values
Disjoint-set forest;union find forest|tracks which elements belong to the same partition
Rope data structure;rope|organizes text fragments in a tree to make edits efficient
Count-min sketch|estimates item frequencies using multiple hash tables
Quotient filter|tracks approximate membership by storing parts of hashed values

graph-algorithm 4
Aho Hopcroft Ullman algorithm;AHU tree isomorphism|can compare trees by encoding their branching structure
Bidirectional search|searches from both ends until the frontiers meet
Warshall’s algorithm;Warshall algorithm|computes reachability between vertices
Bron–Kerbosch algorithm;Bron Kerbosch|enumerates maximal cliques
Christofides algorithm;Christofides heuristic|approximates metric traveling-salesperson tours
Leaf pruning|repeatedly removes leaves to find the center of a tree
Welsh–Powell algorithm;Welsh Powell|greedily colors graph vertices in degree order
Transitive reduction|removes redundant edges without changing reachability
Reverse-delete algorithm;reverse delete|finds a minimum spanning tree by removing expensive edges that are not bridges
Bidirectional Dijkstra|runs shortest-path searches from source and destination

compression 4
LZHAM|uses dictionary-based compression designed for fast decompression
Lagarith|is a lossless video codec
HuffYUV|compresses video losslessly using prediction and Huffman coding
JPEG-LS;JPEG LS|supports lossless image compression using prediction
JPEG XL lossless|provides a mode that preserves original image samples
FLIF;Free Lossless Image Format|encodes images losslessly using adaptive entropy coding
FLAC;Free Lossless Audio Codec|compresses digital audio without discarding samples
Apple Lossless;ALAC|uses lossless coding to shrink audio data
WavPack lossless|has a mode that reconstructs the original audio samples
LZJB|is a lossless compressor originally used in Solaris
ZPAQ|compresses data losslessly using context modelling
LZ4HC;LZ4 high compression|uses a more expensive match search while retaining the LZ4 format

web-browser 3
LibreWolf|is a Firefox-derived browser with privacy-oriented defaults
Floorp|customizes Firefox for desktop browsing
Falkon|uses Qt WebEngine to display web pages
GNOME Web;Epiphany|is a WebKit-based browser for GNOME
Nyxt|is a programmable browser that can be extended with Lisp
qutebrowser|emphasizes keyboard-driven web navigation
Lynx|renders websites as text in a terminal
w3m|is a terminal browser that renders HTML
NetSurf|uses its own lightweight web layout engine
Pale Moon|uses the Goanna browser engine
Basilisk browser;Basilisk|is a Goanna-based desktop browser
Mullvad Browser|uses Firefox-derived technology with anti-fingerprinting settings

search-engine 3
Mojeek|maintains its own web search index
Brave Search|indexes the web independently
Kagi|offers a subscription web search service
Qwant|is a general-purpose web search service
Swisscows|provides general web search with content filtering
Baidu|provides general web search with a focus on Chinese-language results
Naver Search;Naver|offers web search and organized result categories
Seznam Search;Seznam|serves general web searches with a focus on Czech pages
Sogou|is a Chinese-language web search engine
Marginalia Search;Marginalia|indexes primarily text-focused independent sites

image-editor 3
Photopea|edits layered images in a browser
Pixlr|offers image editing through a browser
darktable|processes raw digital photography
RawTherapee|develops raw camera images
digiKam|includes editing tools alongside photo management
Pixelmator Pro|provides layered image editing on macOS
Acorn image editor;Acorn|is a raster image editor for macOS
Pinta|provides a lightweight drawing and photo editor
KolourPaint|provides basic raster painting and image editing
PhotoScape X|edits and processes photos including batches

video-editor 3
Avid Media Composer;Media Composer|is an editor used for film and television workflows
Lightworks|is a nonlinear video editor
VEGAS Pro;Vegas Pro|edits video and audio on a timeline
Pinnacle Studio|provides multitrack video editing
PowerDirector;CyberLink PowerDirector|edits and produces video
LumaFusion|provides multitrack editing on mobile platforms
VN Video Editor;VN|provides a timeline editor for video projects
VSDC Free Video Editor;VSDC|edits and exports video projects
MAGIX Movie Studio;Movie Studio|combines video clips and effects in timeline projects

presentation-app 3
Prezi|organizes material on a zoomable presentation canvas
Pitch|provides collaborative slide editing
Zoho Show|creates presentations in a browser
SoftMaker Presentations|creates and edits slide decks
Apple Keynote;Keynote|creates slide-based presentations
Apache OpenOffice Impress;OpenOffice Impress|edits slide presentations in the OpenOffice suite
Marp|turns Markdown documents into slides
Quarto presentations;Quarto slides|renders source documents as slide presentations
Beamer;LaTeX Beamer|creates slides using LaTeX
Sway;Microsoft Sway|creates interactive presentations from blocks of content

word-processor 3
WordPerfect;Corel WordPerfect|edits formatted documents and exposes formatting codes
ONLYOFFICE Document Editor|edits rich-text documents in the ONLYOFFICE suite
Zoho Writer|provides browser-based word processing
TextMaker;SoftMaker TextMaker|is the word processor in SoftMaker Office
LibreOffice Writer;Writer|is LibreOffice's word-processing application
Apache OpenOffice Writer;OpenOffice Writer|is the word processor in Apache OpenOffice
Apple Pages;Pages|supports writing and laying out documents
WPS Writer|is the word processor in WPS Office
Calligra Words|is the Calligra suite’s word processor
iA Writer|supports writing in plain text with Markdown formatting
Scrivener|organizes sections of long-form writing into a project

image-format 3
OpenEXR;EXR;.exr|stores high dynamic range image data
Radiance HDR;RGBE;.hdr|stores high dynamic range pixels with a shared exponent per pixel
DDS;DirectDraw Surface;.dds|stores texture data used by graphics applications
KTX;Khronos Texture;.ktx|stores texture data for graphics APIs
ICNS;Apple Icon Image;.icns|contains multiple representations of a macOS icon
PBM;Portable Bitmap;.pbm|stores monochrome bitmap pixels
PGM;Portable Graymap;.pgm|stores grayscale image samples
PPM;Portable Pixmap;.ppm|stores color image samples
APNG;Animated PNG;.apng|extends PNG to store animation frames
PNM;Portable Anymap;.pnm|names a family of portable bitmap formats
JBIG2;.jb2|compresses bi-level images such as scanned text
DJVU;DjVu image;.djvu|stores scanned pages using a layered image representation

sound-format 3
WavPack;WV;.wv|supports lossless compression of audio
Monkey’s Audio;APE;.ape|uses lossless audio compression
TTA;True Audio;.tta|is a lossless audio format
Musepack;MPC;.mpc|compresses audio using a lossy codec
Speex;.spx|was designed to compress speech
AMR;Adaptive Multi-Rate;.amr|compresses speech for mobile communication
CAF;Core Audio Format;.caf|is an extensible audio container
RF64;.rf64|extends WAV-style storage to files beyond 4 GiB
AU audio;.au|stores audio in the Sun or NeXT AU format
SoundFont;SF2;.sf2|stores sampled sounds and instruments for synthesis

video-format 3
WebM;.webm|is an open media container commonly used for web video
AVCHD|stores high-definition recordings from supported cameras
VOB;Video Object;.vob|carries synchronized media on DVD-Video
M2TS;.m2ts|stores media in a transport-stream container used by Blu-ray
DV;.dv|stores digital camcorder video
Ogg Theora;Theora video;.ogv|commonly stores Theora video in an Ogg container
RealMedia;RM;.rm|is a multimedia container for RealAudio and RealVideo
Bink Video;BIK;.bik|is used for video playback in games
YUV4MPEG2;Y4M;.y4m|stores raw video frames with simple text headers

note-app 3
Joplin|organizes Markdown notes in notebooks
Standard Notes|stores notes with encryption
Notesnook|organizes encrypted notes
Logseq|supports linked outlines and notes
TriliumNext;Trilium Notes|organizes notes into a hierarchy
QOwnNotes|edits Markdown notes stored as files
Zettlr|organizes Markdown notes and longer writing projects
CherryTree|organizes notes in a tree
Notable note app;Notable|stores notes in Markdown files

calendar 3
Thunderbird Calendar;Lightning Calendar|integrates reminders and events with Thunderbird
KOrganizer|manages calendars in KDE
GNOME Calendar|manages calendars in the GNOME desktop
Fantastical|manages calendar events and can parse natural-language entries
BusyCal|provides calendar and scheduling tools
TimeTree|supports shared calendars
Etar|is an Android calendar app
Fossify Calendar|is an Android calendar app with local calendar support

game-engine 3
GDevelop|provides event-based game development
Construct;Construct 3|creates games using visual event sheets
Stencyl|supports visual game development
RPG Maker|provides tools for building role-playing games
Ren’Py;RenPy|builds visual novels
PICO-8;Pico 8|is a fantasy console with built-in game creation tools
TIC-80;TIC 80|provides an integrated environment for making retro-style games
LÖVE;Love2D;LÖVE2D|provides Lua tools for making games
raylib|provides a programming library for graphics and game development
libGDX|is a Java library for cross-platform game development
Phaser|is a JavaScript framework for browser games

music-tool 3
Bitwig Studio;Bitwig|records and arranges music using clips and tracks
Cubase|records audio and sequences MIDI
Nuendo|supports audio editing and post-production
REAPER|records and edits multitrack audio
Waveform;Tracktion Waveform|is a digital audio workstation
Mixcraft|supports recording and music arrangement
Rosegarden|provides MIDI sequencing and score editing
Hydrogen drum machine;Hydrogen|sequences drum patterns
MilkyTracker|creates tracker music using samples and patterns
OpenMPT;Open ModPlug Tracker|edits tracker modules
MuseScore Studio;MuseScore|writes and plays back musical scores

email-app 3
Claws Mail|manages email in a lightweight desktop client
Sylpheed|is a desktop email client
Evolution Mail;GNOME Evolution|provides mail and calendar tools
Geary|provides a conversation-oriented email interface
KMail|is an email client integrated with the KDE desktop
SeaMonkey Mail;SeaMonkey Mail and Newsgroups|handles email and newsgroups in SeaMonkey
The Bat!;The Bat email|is a desktop email client
Roundcube|lets users read email from a browser
Fastmail|provides hosted email and webmail
Tuta;Tutanota|provides hosted encrypted email
mailbox.org|provides hosted email and webmail
FairEmail|is an email client for Android

3d-modeling 3
FreeCAD|creates parametric models for engineering and design
OpenSCAD|generates solid models from code
SolveSpace|supports constraint-based 2D and 3D design
Rhino;Rhinoceros 3D|creates models based on curves and surfaces
Houdini|builds 3D geometry and effects using node networks
ZBrush|sculpts detailed 3D models
Blockbench|models and textures low-poly assets
Plasticity|creates 3D geometry for design
AliceVision Meshroom;Meshroom|reconstructs 3D meshes from overlapping photos
Daz Studio|lets creators assemble and pose 3D scenes
Shapr3D|provides solid modeling for design
MoI 3D;Moment of Inspiration|models solids and NURBS surfaces

chat-app 3
Element|provides messaging over the Matrix protocol
Delta Chat|uses email infrastructure to send chat messages
Briar|communicates through Tor or nearby connections
SimpleX Chat;SimpleX|provides messaging without permanent user identifiers
Xabber|provides Android instant messaging over XMPP
Conversations;Conversations XMPP|is an Android XMPP chat client
Pidgin|supports instant messaging through multiple protocols
Adium|is a macOS instant messaging client
Revolt Chat;Revolt|provides text conversations in online communities

password-manager 3
KeePassXC|stores passwords in a local encrypted database
KeePassDX|opens encrypted KeePass-compatible databases on Android
Strongbox|manages KeePass and Password Safe vaults
Buttercup|stores credentials in encrypted archives
Psono|offers password vaults that can be self-hosted
Passbolt|lets teams share credentials through a password manager
PWSafe;Password Safe|uses an encrypted vault to store credentials
Firefox Password Manager;Firefox Lockwise|stores website logins in Firefox
Apple Passwords;Passwords app|manages credentials stored through Apple’s password system

animation-app 3
OpenToonz|supports 2D animation production
Tahoma2D|provides frame-based animation tools derived from OpenToonz
TVPaint|supports hand-drawn digital animation
Clip Studio Paint|supports creating frame-based animation
Animation Desk|provides frame-by-frame animation tools
FlipaClip|supports drawing and playing animation frames
Procreate Dreams|provides animation tracks and drawing tools
Dragonframe|captures individual frames for stop-motion animation

console 3
Neo Geo AES;Neo Geo|is SNK’s cartridge-based home console
Vectrex|uses a built-in vector display for games
Intellivision|is a cartridge-based console introduced by Mattel
Magnavox Odyssey|is an early home video game console
ColecoVision|is a cartridge console made by Coleco
Fairchild Channel F;Channel F|uses interchangeable game cartridges
Philips CD-i;CD-i|is an optical-disc multimedia console
Bandai WonderSwan;WonderSwan|is a handheld game console
Neo Geo Pocket Color;NGPC|is a color handheld console from SNK
Gizmondo|is a handheld console released by Tiger Telematics
Playdate|is a handheld console with a crank controller
Evercade|is a console family that runs games from cartridges
Atari Jaguar;Jaguar|is a cartridge-based Atari console

measure-distance 3
Tape measure;measuring tape|uses marked graduations to measure a length
Surveyor’s chain;Gunter’s chain|uses links of known total length to measure land
Pacing;count steps|estimates distance using a known average step length
Odometer|estimates distance traveled from vehicle motion
Wheel encoder|estimates traveled distance from rotation
Interferometer|can measure distances by comparing light-wave phase
Stadiametric rangefinding;stadiametric rangefinder|estimates distance from apparent size and known object size
Sonar rangefinder;sonar|measures distance from the travel time of sound echoes
Laser triangulation sensor|uses image position and fixed geometry to estimate distance

calculator-app 3
NumWorks simulator;NumWorks|provides a browser version of a graphing calculator
TI SmartView;SmartView|emulates supported Texas Instruments calculators
Qalculate!;Qalculate|calculates expressions and converts units
GNU bc;bc|evaluates arithmetic expressions using arbitrary precision
KCalc|provides scientific calculator functions on KDE
SpeedCrunch|evaluates expressions in a keyboard-oriented calculator
Soulver|combines written notes with interactive calculations
Numbat|calculates expressions with physical units
Insect calculator;Insect|evaluates scientific expressions with units

book-reader 3
Foliate|displays e-books on Linux
KOReader|reads e-books on e-ink and other devices
Cool Reader|reads formats such as EPUB and FictionBook
Aquile Reader|reads e-books on Windows and Android
PocketBook Reader|opens e-books and audiobooks
Moon+ Reader;Moon Plus Reader|reads e-books on Android
ReadEra|opens EPUB, PDF, and other document formats
Librera Reader;Librera|opens multiple e-book formats on Android
Icecream Ebook Reader|reads EPUB and other e-book formats on Windows

port 3
SATA data connector;SATA connector|carries storage data between a drive and a controller
SAS connector;Serial Attached SCSI connector|connects storage equipment using Serial Attached SCSI
BNC connector;BNC|uses a bayonet lock on a coaxial connection
TOSLINK;optical audio connector|carries digital audio as light
SC fiber connector;SC connector|joins optical fibers using a push-pull housing
LC fiber connector;LC connector|connects optical fibers through a small latching housing
M.2 connector;M.2 slot|connects compact modules such as solid-state drives
RJ11;RJ-11|is commonly used for telephone line connections

physical-storage 3
Bernoulli disk;Bernoulli cartridge|stores files on removable flexible magnetic disks
MiniDisc data;MD Data|stores computer data on a magneto-optical disc
DAT data tape;DDS tape|stores digital data on a magnetic tape cassette
Microdrive|is a miniature hard drive in a CompactFlash form factor
Jaz cartridge;Iomega Jaz|stores data on removable rigid magnetic platters
xD-Picture Card;xD card|is a removable flash storage format used in digital cameras
SmartMedia;SmartMedia card|is a thin removable flash memory card

power-source 2
Coin cell;button cell|powers small devices using a compact round battery
Supercapacitor;ultracapacitor|can supply stored electrical energy for short periods
Fuel cell;hydrogen fuel cell|supplies electricity through an electrochemical reaction
Thermopile generator|produces electrical power from a temperature difference
Dynamo|converts mechanical rotation to electrical energy
Power bank;portable battery pack|supplies power from a rechargeable battery

input-device 2
Light pen|uses light emitted by a display to identify a pointing location
TrackPoint;pointing stick|moves the pointer when pressure is applied to a small stick
Eye tracker;eye-tracking device|can use gaze direction to control a pointer
Sip-and-puff controller|lets a user send commands using air pressure changes
MIDI controller;MIDI keyboard|sends note or control input to music software
Stenotype machine;stenotype|enters text using chords of pressed keys
Barcode scanner|reads codes and can enter decoded values into a computer
NFC reader;contactless reader|can send information from a nearby tag to a computer

output-device 2
Plotter;pen plotter|draws computer-generated lines by moving a pen
Receipt printer;point of sale printer|prints a physical record of a transaction
Thermal label printer;label printer|makes printed labels from data sent by software
E-ink display;electrophoretic display|presents visual output using electrically moved pigment particles
LED matrix display;LED matrix|shows visual output using an array of individually controlled lights
Subwoofer|produces low-frequency audio output

robot-movement 3
Cable drive;cable-driven actuator|pulls cables to transmit motion to another part
Linear motor|creates direct motion along a line
Piezoelectric actuator;piezo actuator|moves by changing shape under an applied voltage
Harmonic drive;strain wave gear|transmits motor motion through a compact high-ratio gear system
Mecanum wheel|uses slanted rollers to enable sideways motion
Omni wheel;omniwheel|has rollers that let it slip freely in one direction
Ball screw;ballscrew|converts rotary motion to linear motion with rolling balls

cooling 3
Rear-door heat exchanger|takes heat out of the air leaving a server rack
Direct-to-chip liquid cooling;cold plate cooling|circulates coolant through a plate attached to a hot chip
Heat sink fins;cooling fins|give a heat sink more surface in contact with cooling air
Phase-change cooling;refrigeration cooling|moves heat by evaporating and condensing a refrigerant
Thermal gap pad;thermal pad|fills gaps between a hot component and a cooling surface
Fan duct;air shroud|guides cooling air through hot components

weather-tool 3
Pyrheliometer|measures direct solar radiation from the direction of the Sun
Wind profiler|uses remote sensing to determine wind at different heights
Snow gauge|collects snowfall so it can be measured
Transmissometer|estimates visibility from how much a light beam weakens over a path
Radiosonde|measures conditions such as pressure and temperature while rising on a balloon
Weather satellite|measures atmospheric and surface conditions from orbit
Lightning detector|detects signals produced by lightning discharges

identifier 2
Container number;ISO 6346 code|identifies a freight container using an owner code and serial number
ISSN;International Standard Serial Number|identifies serial publications
ISRC;International Standard Recording Code|identifies an individual sound recording or music video
Digital object identifier;DOI|provides a persistent identifier for a digital or physical object
UUID;universally unique identifier|labels an entity with a 128-bit identifier
CUSIP|identifies securities traded in North America
ISIN;International Securities Identification Number|identifies a security internationally
URN;Uniform Resource Name|provides a persistent name in a defined identifier namespace

computer-measurement 3
Terabit;Tbit|equals one trillion bits
Petabit;Pbit|equals one quadrillion bits
Gibibit;Gibit|equals two to the power of thirty bits
Tebibit;Tibit|equals two to the power of forty bits
Exbibyte;EiB|equals two to the power of sixty bytes
Zebibyte;ZiB|equals two to the power of seventy bytes
Yobibyte;YiB|equals two to the power of eighty bytes
Zettabyte;ZB|equals ten to the power of twenty-one bytes
Yottabyte;YB|equals ten to the power of twenty-four bytes

device-clock 3
Rubidium clock;rubidium frequency standard|uses a transition in rubidium atoms as a frequency reference
Cesium clock;caesium clock|uses a transition of cesium atoms as a time reference
OCXO;oven-controlled crystal oscillator|stabilizes its frequency by keeping the crystal at a controlled temperature
TCXO;temperature-compensated crystal oscillator|adjusts oscillator behavior to limit drift with temperature
Real-time clock module;RTC module|maintains calendar time from a local oscillator
Manual time setting;set clock by hand|assigns the time from user input

graphic-drawing 1
Trapezoid;trapezium|is a quadrilateral that has a pair of parallel sides
Crescent|is a curved shape often made from overlapping circles
Chevron|forms a V-shaped mark
Regular pentagon|has five equal sides and angles
Star polygon|connects vertices in a skipping order
Spiral|winds around a center while changing its distance from it
Arc|is a curved portion of a circle or another curve
Sector|uses two radii and the arc between them as boundaries
Annulus;ring shape|is the region between concentric circles

choose-data-display 2
Dot plot|places one or more dots on a scale to represent values
Waffle chart|uses a grid of squares to show proportions
Slope chart|connects values between two ordered positions to show change
Bump chart|compares changes in rank across ordered positions
Heatmap;heat map|uses color to encode values in a grid
Mosaic plot|uses tile area to compare combinations of categories
Lollipop chart|shows values as points attached to a common baseline
Small multiples;faceted chart|uses repeated panels with matching scales to compare groups

summarize-numbers 3
Interquartile range;IQR|subtracts the first quartile from the third to summarize spread
Median absolute deviation;MAD|summarizes spread using the median distance from the median
Harmonic mean|divides the number of observations by the sum of their reciprocals
Winsorized mean;Winsorised mean|limits extreme values before averaging
Root mean square;RMS|takes the square root of the mean of squared observations
Standard error of the mean;SEM|estimates how much the sample mean varies across samples
Coefficient of variation;relative standard deviation|expresses spread relative to the mean

web-access 2
Text equivalents for charts;chart descriptions|explain visual data in a form that screen readers can read
Keyboard shortcuts help;keyboard shortcut guide|explains how to perform actions without a mouse
Error summary|lists form errors in one place so users can find and correct them
Use semantic headings;semantic headings|helps assistive technology present the page structure
Descriptive link text;meaningful link text|tells users what destination or action to expect
Captions toggle;caption controls|lets viewers turn captions on or off when needed
Pause moving content;pause animation|gives users time to read or interact without continuous movement
`;
