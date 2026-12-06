import { collection } from './read.ts';

export const methodsExpansion = collection('methods', `
number-base|Name a way to write numbers using a base.|Think of ordinary numbers, a computer’s ones and zeros, or another way to count.|https://en.wikipedia.org/wiki/List_of_numeral_systems
0|Decimal|base 10;base ten;denary|Decimal uses ten digits, and each place is ten times the place to its right.
0|Binary|base 2;base two|Binary represents numbers using the digits zero and one.
0|Hexadecimal|hex;base 16;base sixteen|Hexadecimal uses sixteen symbols and can represent four bits with one digit.
1|Octal|base 8;base eight|Octal represents three bits with one digit.
2|Ternary|base 3;base three|Ternary uses three different digits to represent numbers.
3|Base 36|base36|Base 36 can use ten digits and all twenty-six English letters.
4|Sexagesimal|base 60;base sixty|Sexagesimal uses powers of sixty and survives in subdivisions of hours and angles.
5|Negabinary|base -2;negative binary;negative base two|Negabinary uses powers of negative two to represent positive and negative integers without a separate minus sign.

boolean-operation|Name a logic operation a program could use to make a true-or-false decision.|Think about how a rule checks whether one thing, both things, or neither thing is true.|https://xlinux.nist.gov/dads/HTML/boolean.html
0|AND|logical and;conjunction|AND is true when both inputs are true.
0|OR|logical or;disjunction|Inclusive OR is true when at least one input is true.
0|NOT|logical not;negation|NOT changes true to false and false to true.
1|XOR|exclusive or|XOR is true when exactly one of its two inputs is true.
2|NAND|not and|NAND is false only when both inputs are true.
3|NOR|not or|NOR is true only when neither input is true.
4|XNOR|logical equivalence;exclusive nor|XNOR is true when both inputs have the same truth value.
5|Material implication|implication;material conditional|Material implication is false only when its first input is true and its second input is false.

find-information|Name a way to find an item in a list.|Think of looking for a name, a word, or a value when you have many to choose from.|https://xlinux.nist.gov/dads/
0|Look through it|go through it;check each item;scan the list;read one by one;linear search;sequential search|Linear search checks entries one at a time until it finds a match or runs out.
0|Find command|Ctrl F;Ctrl+F;Command F;Cmd+F;search box|A Find command helps you locate a word or phrase in a document or list.
0|Filter the list|filter;filtering|Filtering shows only entries that match a condition, which can make a target easier to spot.
1|Binary search|half interval search;divide in half|Binary search repeatedly narrows a sorted list to the half that can still contain the target.
2|Hash lookup|hash table lookup;hashing|A hash lookup uses a function to find where a key is likely to be stored.|https://docs.python.org/3/faq/design.html#how-are-dictionaries-implemented-in-cpython
3|Jump search|block search|Jump search moves ahead in blocks on a sorted list, then searches within the likely block.
4|Interpolation search||Interpolation search estimates an index from the target value and the values at the ends of a sorted range.
5|Fibonacci search||Fibonacci search uses Fibonacci numbers to divide a sorted search range.

compressed-media|Name a way to make a photo, video, or audio file smaller.|Think of what you could change to share a long video or a big picture.|https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats
0|Lower the resolution|reduce resolution;smaller dimensions;resize;make it smaller|Reducing resolution stores fewer pixels per image or frame.
0|Trim it|trim;shorten;cut it;cut the video|Removing some of a recording reduces how much content needs to be stored.
0|Compress it|compression;compress;lower quality|Media compression represents the same or a similar recording with fewer bits.
1|Lower the frame rate|reduce FPS;lower FPS;reduce framerate|A lower frame rate stores fewer frames for each second of video.
2|Reduce the bitrate|lower bitrate;reduce bit rate|A lower bitrate uses fewer bits per second for the compressed stream.
3|Chroma subsampling|color subsampling|Chroma subsampling stores color detail at lower resolution than brightness detail.
4|Predictive coding|inter-frame prediction;interframe compression|Predictive coding can store the difference between a predicted frame and the real frame.
5|Perceptual vector quantization|PVQ|Perceptual vector quantization groups transform coefficients to allocate precision in ways that reflect visible or audible differences.|https://people.xiph.org/~jm/papers/pvq_spie.pdf

graphic-drawing|Name a shape a computer can draw.|Think of a form you can make with a drawing app or put in a game.|https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element
0|Circle||A circle includes all points at a fixed distance from its center.
0|Square||A square has four equal sides and four right angles.
0|Triangle||A triangle encloses an area with three sides.
1|Ellipse|oval|An ellipse is a closed curve that includes the circle as a special case.
2|Polygon||A polygon has a closed boundary made of straight-line segments.
3|Bezier curve|Bézier curve;bezier|A Bézier curve uses control points to define a smooth shape.
4|Cardioid||A cardioid is a heart-shaped mathematical curve with a single cusp.
5|Lissajous curve|Lissajous figure|A Lissajous curve combines periodic movement along two axes.

change-view|Name a way to change how a picture or view is positioned.|Think about what you can do to move, flip, or turn a shape onscreen.|https://developer.mozilla.org/en-US/docs/Web/CSS/transform
0|Move|translation;translate|Translation shifts points by the same amount without changing their relative positions.
0|Rotate|turn;rotation|Rotation turns something around a point or axis.
0|Flip|mirror;reflection|Reflection reverses a shape across a mirror line or plane.
1|Resize|scale;scaling|Scaling changes dimensions by multiplying coordinates by a factor.
2|Skew|shear;shearing|A shear slides parts of a shape sideways in proportion to their distance from an axis.
3|Perspective projection|perspective transform|Perspective projection makes distant objects appear smaller.
4|Affine transformation|affine map;affine transform|An affine transformation preserves straight lines and parallelism while allowing translation and linear changes.
5|Projective homography|homography;projective transformation|A homography maps points between planes in a way that can describe a change in viewing angle.

code-block|Name a building block of a program.|Think of what controls when a sprite acts or how often something repeats.|https://scratch.mit.edu/ideas
0|Loop|repeat;repeat block|A loop repeats a group of steps while a rule or count allows it.
0|If statement|if;conditional;if block|A conditional runs a block when a test is true.
0|Variable||A variable gives a name to a value the program can use or update.
1|Event handler|event;when clicked;when green flag clicked|An event handler runs when something happens, such as a flag being clicked.
2|Broadcast|send message;broadcast message|A broadcast sends a named message that can start other scripts.
3|Custom block|my blocks;procedure|A custom block gives a name to steps that can be reused.
4|Recursion|recursive block|Recursion happens when a routine calls itself, often with a smaller problem.
5|Continuation|continuation passing;CPS|A continuation represents what remains to be done and can be passed to another part of a program.|https://docs.racket-lang.org/guide/conts.html

keep-code-safe|Name a way to keep track of changes to a school coding project.|Think of how you would go back to an earlier version if something broke.|https://git-scm.com/book/en/v2
0|Save a copy|make a copy;duplicate the file;copy|Saving a separate copy gives you an earlier version you can return to.
0|Version history|revision history;history|Version history keeps earlier changes so you can review or restore them.
0|Git||Git records snapshots and their relationships in a repository.
1|GitHub|Git Hub|GitHub can host a copy of a Git repository and show its changes online.
2|Commit|git commit|A commit records a snapshot and a message describing a change.
3|Branch|git branch|A branch tracks a line of changes that can develop separately.
4|Tag|git tag;release tag|A Git tag can give a stable name to a commit, often for a release.
5|Patch series|stacked patches;patch stack|A patch series keeps a related set of changes as ordered edits that can be reviewed and applied individually.

measure-program|Name something you could measure to see how a program is performing.|Think about what makes a program feel fast or slow on a laptop.|https://developer.mozilla.org/en-US/docs/Web/Performance
0|Time|speed;run time;runtime;execution time|Execution time measures how long a program or task takes to finish.
0|Memory usage|RAM usage;memory;RAM|Memory usage measures how much working storage a program uses.
0|Battery use|battery usage;power use;energy use|Energy use measures how much power the program consumes over time.
1|CPU usage|CPU use;processor usage|CPU usage estimates how much available processor time a task consumes.
2|Frame rate|FPS;frames per second|Frame rate measures how many new images are displayed each second.
3|Throughput||Throughput counts how much work finishes in a specified time.
4|Tail latency|p99 latency;99th percentile latency|Tail latency looks at the slower requests that overall averages can hide.
5|Branch misprediction rate|branch miss rate|Branch misprediction rate measures how often a processor guesses a control-flow branch incorrectly.

website-speed|Name a way to make a website load faster.|Think of what would make it easier to open a site on a slow connection.|https://developer.mozilla.org/en-US/docs/Web/Performance
0|Smaller pictures|resize images;smaller images;compress images;image compression|Smaller image files reduce how much data a browser must download.
0|Fewer videos|remove video;remove videos|Removing large videos can reduce the amount needed to load a page.
0|Caching|cache;browser caching|A cache may reuse earlier downloads instead of fetching the same response again.
1|Lazy loading|lazy load|Lazy loading delays resources that are not immediately needed, such as images far below the screen.
2|Minification|minify|Minification removes unnecessary characters from such files as CSS or JavaScript.
3|Content delivery network|CDN|A CDN can serve resources from a location nearer the user.
4|Preload|preloading;resource preload|Preloading tells a browser early about a resource it will soon use.
5|103 Early Hints|Early Hints;HTTP 103|A 103 response can let a browser begin fetching assets before the main response arrives.|https://www.rfc-editor.org/rfc/rfc8297

compare-values|Name a comparison you can make between two numbers.|Think about the signs you use when deciding whether one score beats another.|https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators
0|Equal to|equal;equals;=;==|Equality checks whether values are the same under the rules being used.
0|Greater than|greater;bigger than;>|Greater than checks whether the first number comes after the second on the number line.
0|Less than|less;smaller than;<|Less than checks whether the first number comes before the second.
1|Less than or equal|at most;less than or equal to;<=;≤|This comparison accepts either an equal value or a smaller one.
1|Not equal|not equal to;!=;≠|Inequality tests whether two values differ.
2|Greater than or equal|at least;greater than or equal to;>=;≥|This comparison accepts either an equal value or a larger one.
3|Approximate equality|nearly equal;epsilon comparison;isclose|Approximate comparison can treat values as equal if they differ within a chosen tolerance.
4|Three-way comparison|spaceship operator;<=>;compareTo|A three-way comparison can report less than, equal to, or greater than as separate outcomes.
5|IEEE 754 total order|totalOrder;floating point total order|IEEE 754 defines an ordering predicate that handles signed zeros and representations such as NaNs.|https://standards.ieee.org/ieee/754/6210/

choose-data-display|Name a way to display data from a class survey.|Think of how you could show your results on paper or on a screen.|https://www.data-to-viz.com/
0|Bar chart|bar graph|Bar charts use bar lengths to show values for categories.
0|Pie chart|pie graph|A pie chart shows how a whole is split into shares.
0|Table|data table|A table organizes values in rows and columns for lookup and comparison.
1|Line graph|line chart|A line chart joins ordered data points to show change.
2|Scatter plot|scatterplot|A scatter plot positions each entry using two measured values.
3|Box plot|box and whisker plot;boxplot|A box plot summarizes a numerical distribution with quartiles and other markers.
4|Violin plot||A violin plot uses a mirrored density shape to show the distribution of values.
5|Mosaic plot|mosaic chart;Marimekko chart|A mosaic plot uses areas of nested rectangles to display counts for combinations of categories.

summarize-numbers|Name a number that can summarize a class’s test scores.|Think of one number a teacher could use instead of reading every score.|https://www.itl.nist.gov/div898/handbook/
0|Average|mean;arithmetic mean|An arithmetic mean is the sum of the values divided by how many there are.
0|Maximum|max;highest score;highest|The maximum is the greatest value in a group.
0|Minimum|min;lowest score;lowest|The minimum is the smallest value in a group.
1|Median|middle value|The median divides the ordered values around the middle.
1|Range|score range|The range is the difference between the highest and lowest scores.
2|Mode|most frequent|The mode is a value that occurs most frequently.
3|Standard deviation|SD|Standard deviation measures spread using squared differences from the mean.
4|Interquartile range|IQR|The interquartile range is the difference between the 75th and 25th percentiles.
5|Median absolute deviation|MAD|Median absolute deviation summarizes spread using the median of distances from the median.

scale-motion|Name something a game can do when its character hits an obstacle.|Think about what could happen when a character runs into a wall or lands on a platform.|https://developer.mozilla.org/en-US/docs/Games/Techniques/2D_collision_detection
0|Stop|stop moving;stop movement|A game can set velocity to zero or prevent movement in the blocked direction.
0|Bounce|bounce back;rebound|A bounce changes the direction of motion at contact.
0|Lose health|lose a life;take damage;damage|A game can reduce a health value when contact occurs.
1|Play a sound|sound;sound effect|A collision event can start a sound effect to give immediate feedback.
2|Slide along the wall|wall slide;slide|A game can remove motion toward the wall while keeping motion along it.
3|Trigger an event|collision event;trigger|A collision event lets a game run code in response to contact or overlap.
4|Apply an impulse|impulse;collision impulse|An impulse changes velocity quickly and is often used for physics-based collisions.
5|Apply a restitution coefficient|coefficient of restitution;restitution|A restitution coefficient controls how much relative speed is retained after impact.

color-model|Name a way a computer can describe a color.|Think of the numbers, words, or sliders you might see in a color picker.|https://www.w3.org/TR/css-color-4/
0|Color name|named color;color word;colour name|Some systems map known color words such as red to defined color values.
0|RGB|red green blue|RGB describes a color using the amount of red, green, and blue light.
0|Hex color|hex;hex code;color hex code|A hex color represents components such as red, green, and blue using hexadecimal digits.
1|CMYK|cyan magenta yellow black|CMYK describes four ink components and is commonly used in printing.
2|HSL|hue saturation lightness|HSL expresses RGB-related colors through hue, saturation, and lightness.
3|HSB|HSV;hue saturation brightness;hue saturation value|HSB or HSV has a value component derived from the largest RGB component.
4|CIELAB|Lab;CIE Lab|CIELAB aims to represent lightness and opponent color dimensions in a way related to human perception.
5|OKLCH|OK LCH|OKLCH expresses Oklab color in lightness, chroma, and hue coordinates.

web-access|Name something that makes a website easier for more people to use.|Think of how you could help someone who cannot see a picture or hear a video.|https://www.w3.org/WAI/fundamentals/accessibility-intro/
0|Captions|closed captions;subtitles|Captions provide spoken words and relevant sound information in text.
0|Larger text|big text;text size|Text that can be enlarged is easier to read without relying on a fixed display size.
0|Alternative text|alt text;image description|Alternative text communicates relevant information from an image when it cannot be seen.
1|Keyboard navigation|keyboard access|Keyboard navigation lets people use controls without pointing or touch gestures.
2|Sufficient color contrast|color contrast;high contrast|Contrast helps people distinguish text and controls from their backgrounds.
3|Skip link|skip navigation;skip to content link|A skip link lets someone move past repeated page elements to the main content.
4|Accessible name|accessible label|An accessible name gives assistive technology a short label for identifying an interface object.
5|Live region|ARIA live region;aria-live|A live region can announce updated information without moving keyboard focus.|https://www.w3.org/TR/wai-aria-1.2/#aria-live

write-message|Name a way to represent a letter or message with a code.|Think of signals or patterns that can stand for words and symbols.|https://www.unicode.org/standard/standard.html
0|Morse code|Morse|Morse code represents letters and numbers with patterns of short and long signals.
0|Braille||Braille uses raised dots arranged in cells to represent letters and other symbols.
0|Emoji|emojis|Emoji are encoded characters or sequences that can stand for ideas, objects, and expressions.
1|ASCII||ASCII maps basic Latin letters, digits, and other characters to numeric codes.
2|UTF-8|UTF8|UTF-8 represents Unicode code points with sequences of one to four bytes.
3|Base64|base 64|Base64 represents bytes with a fixed set of text characters.
4|EBCDIC||EBCDIC is a family of encodings associated with IBM systems.
5|ITA2|International Telegraph Alphabet No. 2|ITA2 uses five-bit codes and shift states to represent letters and figures in teleprinter systems.|https://www.itu.int/rec/T-REC-S.1/en

note-file-size|Name a way to send a large school project when email won’t take it.|Think of sharing the same files without stuffing them into one message.|https://support.google.com/mail/answer/6584
0|Share a link|send a link;link;cloud link|A link lets the recipient fetch a file from where it is stored.
0|Google Drive|Drive|Drive lets you share a file by granting access and sending a link.
0|ZIP file|zip;compress it;zip archive|A ZIP archive can bundle and compress files before you send them.
1|USB drive|flash drive;USB stick|A removable drive can transfer the project without using email.
2|Split it into parts|split files;multiple files|Sending smaller parts separately can fit each part within an upload limit.
3|Shared folder|network share|A shared folder gives authorized users access to the same stored files.
4|File Transfer Protocol|FTP|FTP defines a protocol for sending files independently of email.
5|Syncthing||Syncthing synchronizes folders between devices without using shared cloud storage.|https://syncthing.net/

find-bug|Name a way to figure out why a program isn’t working.|Think about how you can see what the program is actually doing.|https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_went_wrong
0|Read the error|error message;check errors;check the error|An error message often provides a symptom and where it was detected.
0|Try it again|reproduce the bug;reproduce it;repeat it|Repeating the same steps can confirm a bug and help isolate its cause.
0|Print a value|print debugging;print statement;console log;logging|Logging or printing a value lets you check what the program saw at a particular step.
1|Use a debugger|debugger|A debugger lets you pause and inspect the state of a running program.
2|Set a breakpoint|breakpoint|A breakpoint pauses execution at a chosen line or condition.
3|Minimal reproduction|minimal repro;minimal reproducible example|A minimal reproduction removes unrelated code so the failure is easier to understand.
4|Binary search the changes|git bisect;bisect|Bisecting tests a middle revision at each step to narrow down when a regression appeared.
5|Watchpoint|data breakpoint|A watchpoint makes a debugger stop when a value or memory location is accessed or changed.|https://sourceware.org/gdb/current/onlinedocs/gdb.html/Set-Watchpoints.html

check-program|Name a way to check whether a program works correctly.|Think about trying a program with a known result before showing it to classmates.|https://docs.python.org/3/library/unittest.html
0|Try it yourself|manual testing;try it;run it|Manual testing checks results by using the program and observing how it behaves.
0|Use sample inputs|test case;test cases;sample input|A test case supplies inputs and checks whether the output matches an expected result.
0|Check an edge case|edge cases;edge case|An edge-case test checks behavior near an unusual limit, such as an empty list.
1|Unit test|unit testing|A unit test focuses on a small function or other component.
2|Integration test|integration testing|An integration test checks whether connected components work together.
3|End-to-end test|E2E test;end to end testing|An end-to-end test follows a complete workflow through the system.
4|Property-based testing|property testing|Property-based testing generates inputs and checks a general rule for each result.|https://hypothesis.readthedocs.io/en/latest/
5|Metamorphic testing||Metamorphic testing changes an input and checks a relationship between the original and transformed results.

show-time|Name a way an app can show how much time is passing.|Think of clocks used for sports, ovens, or school quizzes.|https://developer.mozilla.org/en-US/docs/Web/API/Performance_API
0|Clock|digital clock;wall clock|A clock displays the time using numbers or hands.
0|Stopwatch|stop watch|A stopwatch counts elapsed time after it starts.
0|Countdown|timer;countdown timer|A countdown displays the time left before it reaches zero.
1|Progress bar|time bar|A progress bar can use its filled area to represent the fraction of time elapsed.
2|Circular progress|progress ring|A progress ring uses an arc to represent part of a full timed interval.
3|Timeline||A timeline places events along a line according to when they occur.
4|Real-time plot|live graph;time series chart|A time series chart can show a value or process as it changes over time.
5|Space-time diagram|spacetime diagram|A space-time diagram can show both when something happens and where it is at that time.

repeat-pattern|Name a pattern a program could continue from earlier values.|Think of number patterns or a repeated sequence in class.|https://oeis.org/
0|Count by ones|counting;add one;consecutive integers|Counting by ones adds one to get each next value.
0|Even numbers|count by twos;skip count by two|The even numbers can be generated by starting at an even value and adding two.
0|Odd numbers|odd sequence|The odd numbers can be generated by starting at an odd value and adding two.
1|Fibonacci sequence|Fibonacci;Fibonacci numbers|Each new Fibonacci value is the sum of the two before it.
2|Powers of two|power of two;doubling|Powers of two multiply the previous value by two.
3|Triangular numbers|triangle numbers|Triangular numbers count items in rows of lengths one, two, three, and so on.
4|Catalan numbers|Catalan sequence|Catalan numbers count many structures, including ways to match pairs of parentheses.
5|Thue–Morse sequence|Thue Morse;Thue Morse sequence|Thue–Morse can be generated by appending the bitwise complement of each accumulated block.

choose-random|Name a way a game could choose a surprise outcome.|Think of how you could pick something fairly without knowing what comes next.|https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random
0|Roll a die|roll dice;dice roll;dice|A die roll chooses from a small set of outcomes, often six faces.
0|Flip a coin|coin flip;toss a coin|A coin flip is commonly used to pick between two outcomes.
0|Random number generator|random number;RNG|A random number generator supplies values that can be mapped to different outcomes.
1|Shuffle|shuffle a deck;card shuffle|Shuffling changes the order of items such as cards so a draw can be unpredictable.
2|Weighted random choice|weighted random;weighted choice|A weighted choice assigns different probabilities to different outcomes.
3|Fisher–Yates shuffle|Fisher Yates;Knuth shuffle|Fisher–Yates swaps each item with a randomly selected remaining item to get an unbiased shuffle.
4|Reservoir sampling|reservoir sample|Reservoir sampling can select uniformly from a stream whose final size is not known in advance.
5|Alias method|Walker alias method;Vose alias method|The alias method preprocesses weights so repeated sampling can use a fixed number of lookups.

store-place|Name a way to describe where something is in a grid or game world.|Think of how you locate a square on a board or place an object on a map.|https://www.khanacademy.org/math/geometry/hs-geo-analytic-geometry
0|Coordinates|x y;xy coordinates;x and y|Coordinates give numbers along axes to describe a position.
0|Row and column|rows and columns;grid position;row column|A grid can identify a location by its row and column labels.
0|Address|cell address;cell reference|A cell address uses labels or numbers to point to a cell in a grid.
1|Cartesian coordinates|Cartesian;Cartesian system|Cartesian coordinates measure position along perpendicular axes.
2|Polar coordinates|polar;radius and angle|Polar coordinates locate a point using a distance and an angle.
3|Latitude and longitude|latitude longitude;lat long|Latitude and longitude describe a location on Earth using angles.
4|Barycentric coordinates|barycentric|Barycentric coordinates describe a point as weighted contributions from reference vertices.
5|Homogeneous coordinates|homogeneous|Homogeneous coordinates use an extra coordinate to represent transformations such as translation and perspective with matrices.

avoid-lost-progress|Name a way a game could let you come back to your progress later.|Think of quitting a game and getting back to what you were doing tomorrow.|https://developer.mozilla.org/en-US/docs/Web/API/Storage
0|Save game|save;save file|A save file records game state that can be loaded again later.
0|Checkpoint|save point|A checkpoint saves progress at a specific point so play can resume nearby.
0|Autosave|auto save|Autosave records state automatically instead of requiring a manual save command.
1|Cloud save|cloud sync|A cloud save keeps state remotely for recovery or use across devices.
2|Local storage|localStorage|Browser local storage can keep small amounts of text data between visits.
3|Serialization|serialize|Serialization converts state into a form that can be stored and restored.
4|Snapshot||A snapshot stores the current state at a chosen time for future restoration.
5|Event sourcing|event log replay|Event sourcing records actions as events and can reconstruct state by replaying them.

move-data|Name a way to move data from one program to another.|Think of how you could take information from one app and use it in a different one.|https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API
0|Copy and paste|copy paste;clipboard|The clipboard temporarily holds copied data so it can be pasted elsewhere.
0|Drag and drop|drag drop;drag-and-drop|Drag and drop can pass data or a file by moving an item to a different destination.
0|Export and import|import export;export;import|Programs can save data to a shared format and load it in another program.
1|CSV file|CSV|CSV represents a table as text with separated values and is supported by many programs.
2|JSON file|JSON|JSON represents structures such as objects and arrays in a text format.
3|API|application programming interface|An API defines how programs can request operations or exchange data.
4|Message queue|queue broker|A message queue buffers work or data so programs can exchange it at different times.
5|Shared memory ring buffer|ring buffer;shared ring buffer|A shared ring buffer can let processes exchange data through a fixed-size circular area of memory.

remember-task|Name a way a computer can remind you to do something.|Think about what pops up when it’s time to leave or hand in an assignment.|https://support.apple.com/guide/iphone/create-and-edit-reminders-iph88463e18/ios
0|Alarm||An alarm alerts the user when a selected time arrives.
0|Calendar reminder|calendar notification|A calendar reminder sends an alert before or during an event.
0|Text message|SMS;text reminder|A scheduled text message can reach someone through a phone’s messaging app.
1|Push notification|notification|A push notification can deliver a short alert to a device even when the app is not in front.
2|Scheduled email|email reminder|A scheduled email can arrive at a specified time without the sender waiting to send it manually.
3|Recurring reminder|repeating reminder|A recurring reminder uses a repetition rule for several future occurrences.
4|Location reminder|geofence;geofencing|A location reminder can trigger when a device enters or leaves a defined area.
5|iCalendar VALARM|VALARM|VALARM represents an alarm and its trigger inside an iCalendar event or to-do.|https://www.rfc-editor.org/rfc/rfc5545

stay-organized|Name a way a team can organize who does what in a project.|Think of what you would write down so classmates know their assignment.|https://www.atlassian.com/agile/kanban
0|Checklist|to do list;to-do list;task list|A checklist tracks tasks and marks which ones are done.
0|Shared document|shared doc;Google Docs|A shared document lets several teammates read or update a common plan.
0|Calendar|calendar events|A calendar highlights when milestones and work are due.
1|Task board|board;Trello|A task board shows tasks and their current position in a workflow.
2|Kanban board|Kanban|A Kanban board visualizes work moving through steps and can limit work in progress.
3|Gantt chart|Gantt|A Gantt chart represents tasks as scheduled bars on a timeline.
4|Dependency graph|task dependency graph|A dependency graph uses edges to show which tasks must finish before others can start.
5|Critical path method|CPM;critical path|Critical path analysis identifies tasks whose durations determine the shortest possible completion time.

adjust-text|Name a way to format words on a screen.|Think of how you can make one word stand out in a sentence.|https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_fonts
0|Bold|boldface|Bold text uses heavier strokes to emphasize words or headings.
0|Italic|italics|Italic text often uses slanted or specially shaped letters.
0|Underline|underlined|An underline draws a line under text.
1|Change font size|font size;text size|Font size sets the scale of the letters relative to the document.
2|Strikethrough|strike through;cross out|Strikethrough draws a line through text, often to indicate a removal or correction.
3|Small caps|small capitals|Small caps use capital letter shapes at a size that fits with lowercase text.
4|Kerning||Kerning adjusts spacing between particular pairs of letters.
5|Optical sizing|optical size;opsz|Optical sizing adjusts the shape and spacing of a type design for the size where it appears.|https://www.w3.org/TR/css-fonts-4/#font-optical-sizing-def
`);
