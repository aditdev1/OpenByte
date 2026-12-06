import { collection } from './read.ts';

export const journeyPrompts = [
  ...collection('software', `
calculator-app|Name an app or website you can use as a calculator.|Think of where you could solve an equation or double-check your math.|https://www.desmos.com/calculator
0|Calculator|Calculator app;phone calculator;Windows Calculator|Built-in calculators perform everyday arithmetic without requiring a separate download.
0|Desmos|Desmos Graphing Calculator|Desmos can graph equations and show how a curve changes when you adjust a value.
0|Google Search calculator|Google calculator|Google Search can display a calculator for arithmetic expressions.
0|Apple Calculator|iPhone Calculator;macOS Calculator|Apple includes a Calculator app on iPhone, iPad, and Mac.|https://support.apple.com/guide/calculator/welcome/mac
0|DuckDuckGo calculator|DuckDuckGo Instant Answer calculator|DuckDuckGo can show an interactive calculator when you search for an arithmetic expression.|https://duckduckgo.com/?q=17%2B24
1|NumWorks|NumWorks simulator;NumWorks calculator|The NumWorks web simulator reproduces the controls of its graphing calculator.|https://www.numworks.com/simulator/
2|Symbolab|Symbolab calculator|Symbolab can solve and graph equations that you enter.|https://www.symbolab.com/solver
1|GeoGebra|GeoGebra Calculator|GeoGebra connects graphs, algebra, and interactive geometry in one tool.
2|Wolfram Alpha|WolframAlpha|Wolfram Alpha can compute numeric and symbolic results from queries.
3|Qalculate!|Qalculate|Qalculate supports units, symbolic expressions, and calculations on a desktop.
4|GNU bc|bc|GNU bc is a command-line calculator language that supports arbitrary precision.
5|PARI/GP|PARI GP;gp calculator|PARI/GP is an interactive calculator and library designed for number theory.|https://pari.math.u-bordeaux.fr/

book-reader|Name an app you could use to read a digital book.|Think of what you open after downloading or borrowing an ebook.|https://www.w3.org/TR/epub-33/
0|Kindle|Amazon Kindle;Kindle app|The Kindle app can display ebooks and sync reading position across devices.
0|Apple Books|iBooks;Books|Apple Books opens and organizes ebooks and can save reading progress.
0|Libby|Libby app|Libby lets readers borrow ebooks from participating public libraries.
0|Adobe Acrobat Reader|Adobe Reader;Acrobat Reader|Acrobat Reader can open a digital book distributed as a PDF.|https://www.adobe.com/acrobat/pdf-reader.html
1|Barnes & Noble NOOK|NOOK;NOOK app|The NOOK app displays ebooks from Barnes & Noble.|https://www.barnesandnoble.com/h/nook
2|ReadEra|Read Era|ReadEra is a reader for formats including EPUB and PDF.|https://readera.org/
3|Thorium Reader|Thorium|Thorium Reader is a desktop reading app for EPUB and other publication formats.|https://www.edrlab.org/software/thorium-reader/
1|Google Play Books|Play Books|Google Play Books can display purchased or uploaded books on supported devices.
2|Kobo|Rakuten Kobo;Kobo Books|Kobo offers a reading app as well as dedicated ebook readers.
3|Calibre E-book Viewer|Calibre;calibre viewer|Calibre includes a reader and tools for managing and converting ebook files.
4|FBReader||FBReader opens ebook formats such as EPUB on several platforms.
5|KOReader|KO Reader|KOReader is an open source reader designed for e-ink devices and other platforms.|https://koreader.rocks/

translation-app|Name a tool that can translate text into another language.|Think of what you might use to understand a word or a sign in another language.|https://translate.google.com/
0|Google Translate||Google Translate can translate written text and text detected in images.
0|Apple Translate|iPhone Translate|Apple’s Translate app translates typed text, speech, and supported camera text.
0|Microsoft Translator|Bing Translator|Microsoft Translator offers text translation for many languages.
1|Reverso Context|Reverso|Reverso Context provides translations with examples of wording in context.|https://context.reverso.net/translation/
2|Yandex Translate|Yandex Translator|Yandex Translate accepts typed text and supports translation between many languages.|https://translate.yandex.com/
3|Lingva Translate|Lingva|Lingva Translate provides an alternative web interface for Google Translate.|https://github.com/thedaviddelta/lingva-translate
1|DeepL|DeepL Translator|DeepL translates text and documents between supported languages.
2|Papago|Naver Papago|Papago is a translation service developed by Naver.
3|Apertium||Apertium uses language rules and dictionaries for machine translation.
4|Argos Translate||Argos Translate can run supported translation models on a local device.
5|Bergamot|Project Bergamot|Project Bergamot developed browser-based translation that can run on the device.|https://browser.mt/
`),
  ...collection('systems', `
inside-computer|Name something you could find inside a computer.|Think of parts that let it think, remember files, or stay cool.|https://www.computerhistory.org/timeline/computers/
0|Processor|CPU;central processing unit|The processor follows instructions and performs general-purpose calculations.
0|Memory|RAM;random access memory|RAM stores working information that the processor can access quickly.
0|Fan|cooling fan|A fan moves air through a computer to carry heat away from its components.
0|Graphics card|GPU;video card;graphics processing unit|A GPU processes graphics and can also accelerate certain other parallel calculations.|https://www.intel.com/content/www/us/en/products/docs/processors/what-is-a-gpu.html
0|Hard disk drive|hard drive;HDD;hard disk|A hard disk drive stores data magnetically on spinning platters.|https://www.computerhistory.org/storageengine/first-commercial-hard-disk-drive-shipped/
1|Power supply|PSU;power supply unit|A desktop power supply converts wall power into the DC voltages used by the computer’s components.|https://www.intel.com/content/www/us/en/content-details/336521/atx-version-3-0-multi-rail-desktop-platform-power-supply-design-guide.html
1|Heat sink|heatsink;CPU heatsink|A heat sink conducts heat away from a component and exposes more surface area to cooling air.
2|Coin-cell battery|CMOS battery;RTC battery|Some computers use a coin-cell to keep the real-time clock powered while the system is off.|https://www.dell.com/support/kbdoc/en-us/000135183/how-to-replace-the-cmos-battery-in-your-dell-desktop-computer
1|Motherboard|mainboard;system board|The motherboard connects the processor, memory, storage, and other hardware.
2|Solid-state drive|SSD;solid state drive|An SSD stores files in flash memory so they remain when power is off.
3|Heat pipe|heatpipe|A heat pipe moves heat using a fluid that evaporates and condenses inside a sealed tube.
4|Voltage regulator module|VRM|A voltage regulator supplies a stable voltage to components such as the processor.
5|Baseboard management controller|BMC|Some servers have a dedicated controller for monitoring and managing the hardware independently of the main operating system.|https://www.dmtf.org/standards/redfish

light-message|Name something that uses light to send a message.|Think of a signal you can see, or a device that talks with light you can’t see.|https://www.allaboutcircuits.com/textbook/
0|Traffic light|stoplight;traffic signal|A traffic signal uses different lights to tell road users when to stop or go.
0|Flashlight|torch;blinking flashlight|A person can flash a light in a pattern to signal someone at a distance.
0|Indicator light|status light;indicator LED|A small light can show whether something is on, charging, or waiting.
0|Lighthouse||Lighthouses send a repeating light pattern that mariners can identify.|https://www.nps.gov/articles/lighthouses.htm
0|Turn signal|blinker;direction indicator;car indicator|A turn signal flashes to tell nearby road users which way the driver plans to turn.
0|SOS signal lamp|SOS flashlight;signal lamp;Morse lamp|A signal lamp can send Morse code by flashing short and long bursts of light.
3|Free-space optical communication|free space optics;FSO|Free-space optical links carry data on light traveling through air or space.|https://www.nasa.gov/technology/space-comms/laser-communications/
1|Infrared remote|TV remote;remote control;IR remote|Many remotes send instructions as patterns of infrared light.
2|Fiber optic cable|fiber optics;optical fiber|An optical fiber guides light pulses that can carry data over a distance.
3|Li-Fi|LiFi;light fidelity|Li-Fi systems communicate wirelessly by varying a light signal.
4|Optocoupler|opto-isolator;optoisolator|An optocoupler passes a signal through light while keeping two circuits electrically separate.
5|Photophone||The photophone demonstrated sending sound using changes in a beam of light.|https://www.loc.gov/collections/alexander-graham-bell-papers/about-this-collection/

measure-distance|Name something you could use to measure distance.|Think of what helps you measure a desk, a road trip, or the space in front of a robot.|https://modernrobotics.northwestern.edu/nu-gm-book-resource/
0|Ruler||A ruler compares a short distance with marks placed at known intervals.
0|Tape measure|measuring tape|A marked tape can measure lengths longer than most rulers.
0|Odometer|trip meter|An odometer estimates the distance a vehicle has traveled.
0|Measuring wheel|surveyors wheel;trundle wheel|A measuring wheel estimates distance from how many times its wheel turns.
0|Yardstick|meter stick;metre stick|A measuring stick uses a fixed set of marks to indicate lengths.
1|Map scale|scale bar;map ruler|A scale bar converts a measured distance on a map to a real-world distance.|https://www.usgs.gov/programs/national-geospatial-program/topographic-mapping
2|GPS|global positioning system;GPS receiver|Positions from a GPS receiver can be used to calculate distance between waypoints.|https://www.gps.gov/systems/gps/
2|Caliper|digital caliper;vernier caliper;calipers|Calipers measure distances such as the gap between two surfaces or the diameter of a part.
1|Laser distance meter|laser measure;laser rangefinder|A laser meter can find distance by measuring properties of returned light.
2|Ultrasonic rangefinder|ultrasonic sensor;sonar|An ultrasonic rangefinder measures how long a sound echo takes to return.
3|Radar|radar ranging|Radar can use radio echoes to estimate distance and, in some systems, speed.
4|Stereo triangulation|stereo vision;stereo ranging|Two views of the same objects allow distances to be estimated from differences in their positions.
5|FMCW lidar|frequency-modulated continuous-wave lidar|FMCW lidar compares the frequency of returned light with a reference signal to estimate range.|https://www.nist.gov/topics/lidar
`),
  ...collection('methods', `
input-check|Name a check an app can make on something you type.|Think of what happens if you leave a form blank or type the wrong kind of value.|https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation
0|Required field|required;check it is not blank;blank check|A required field must have a value before a form can be accepted.
0|Length check|minimum length;maximum length;character limit|A length check compares the number of characters with a limit.
0|Format check|email format;check format;format validation|A format check tests whether the input looks like the kind of value the form expects.
0|Only letters|letters only;alphabetic check|A form may restrict a field to letters when that is part of the field’s rules.
0|Only numbers|digits only;numeric check;number check|A digits-only check can reject letters and punctuation where a field expects digits.
1|Duplicate check|uniqueness check;unique username|A duplicate check verifies that a value such as a chosen username is still available.|https://www.postgresql.org/docs/current/ddl-constraints.html
1|Range check|check range;minimum and maximum|A range check rejects numbers outside allowed bounds.
2|Type check|check type;type validation|A type check verifies that a value is the intended kind of data, such as a number.
3|Pattern match|regex;regular expression|A regular expression can match a pattern in text, such as a consistent identifier format.
4|Cross-field validation|cross field validation;confirm password|Cross-field validation compares two or more fields for consistency.
5|Check digit|Luhn check;Luhn algorithm|A check digit lets software detect some common typing mistakes in a code. Luhn is one way of computing and checking it.|https://www.gs1.org/services/check-digit-calculator

display-layout|Name a way to arrange items on a screen.|Think of how a website lines up photos, cards, or menu options.|https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout
0|List|vertical list|A list places items in a sequence that can be scanned in order.
0|Grid|tile grid;tiles|A grid arranges items in rows and columns.
0|Row|horizontal row;side by side|A row places items next to each other along one horizontal line.
0|Tabs|tabbed layout;tab bar|Tabs let several sections share a screen area while showing one section at a time.|https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
1|Sidebar|side panel|A sidebar puts related navigation or controls beside the main content.
1|Split screen|split view;two pane layout|A split view displays two areas next to each other so both can remain visible.
2|Carousel|slideshow|A carousel shows one or a few items at a time, with navigation to reach the rest.|https://www.w3.org/WAI/ARIA/apg/patterns/carousel/
1|Columns|column layout|Columns divide content into vertical areas that can be read separately.
2|Flexbox|flex layout;CSS flexbox|Flexbox distributes space and aligns items along a chosen axis.
3|Masonry|masonry layout|A masonry layout packs items of different heights into columns like bricks.
4|Treemap|tree map|A treemap uses nested rectangles to show groups and their relative sizes.
5|Voronoi treemap|Voronoi layout;Voronoi tree map|A Voronoi treemap uses nested polygonal regions to show hierarchy and relative weight.

value-types|Name a kind of value a program can store.|Think of what you might put in a variable when writing a game or a calculator.|https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures
0|Number|numeric value|Numeric values represent quantities a program can compare or use in calculations.
0|Text|string;word|A string represents an ordered collection of text characters.
0|Boolean|true or false;true false;bool|A Boolean has one of two values, commonly described as true and false.
0|Decimal|decimal number;fractional number|A decimal value can represent a fractional quantity. Some languages offer an exact decimal type for quantities such as money.|https://docs.python.org/3/library/decimal.html
1|Null|None;null value|Many languages represent an absent value with a special value such as null or None.
2|Dictionary|map;key value map;associative array|A dictionary stores values under keys so a program can look up an entry by name.|https://docs.python.org/3/tutorial/datastructures.html#dictionaries
2|Set||A set stores distinct members and can answer questions about membership.|https://docs.python.org/3/tutorial/datastructures.html#sets
3|Tuple||A tuple stores a fixed sequence of values; some languages allow each position to have its own type.|https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences
1|Integer|int;whole number|An integer represents a number without a fractional part.
2|Array|list|An array holds several values in numbered positions.
3|Date|date and time;datetime|A date value represents a day, or a point in time in some languages.
4|Enumeration|enum|An enumeration defines a fixed set of named possibilities for a value.
5|Tagged union|sum type;discriminated union|A sum type can store one of several named variants, each with its own associated data.|https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html
`),
];
