// Beginner-friendly technology prompts. Keep the historical catalog available for saved rounds,
// but select fresh rounds from this deliberately bounded, editorially curated roster.
import { prompt } from './prompts.ts';

export const focusedPrompts = [
  prompt('focus-languages', 'software', 'Name a programming language (not a markup language).', 'Think of languages used to write apps, games, or computer programs.', 'https://www.tiobe.com/tiobe-index/', `
0|Python|py;python3;python 3|Python is widely used for beginners, automation and data.
0|JavaScript|JS;ECMAScript;Java Script|JavaScript is used in web applications.
0|Java||Java is used for applications and services.
0|C++|CPP;C Plus Plus;Cplusplus|C++ is used in games and performance-critical software.
0|C||C is used for systems and embedded programming.
1|Scratch||Scratch uses blocks to teach programming.
1|C#|C Sharp;CSharp|C# is used in .NET applications and Unity games.
1|TypeScript|TS;Type Script|TypeScript extends JavaScript with types.
1|Swift||Swift is used for native Apple applications.
1|PHP||PHP is used in web development.
1|Ruby||Ruby emphasizes expressive programming.
1|Kotlin||Kotlin is used for Android and JVM applications.
2|Go|Golang;Go Lang|Go is a general-purpose language used in services.
2|Rust||Rust emphasizes memory safety and performance.
2|SQL|Structured Query Language|SQL is a language for querying relational databases.
2|Lua||Lua is a scripting language embedded in applications and games.
2|Luau|Roblox Lua;Roblox scripting language|Luau is the Lua-derived language used to script Roblox experiences.
2|R|R language|R is used for statistical computing.
2|MATLAB||MATLAB is used for numerical computing.
2|Dart||Dart is used for Flutter applications.
2|Visual Basic|VB;VB.NET;Visual Basic .NET|Visual Basic is part of the .NET ecosystem.
3|Perl||Perl is used for text processing and scripting.
3|Scala||Scala is a programming language that runs on the JVM.
3|Haskell||Haskell is a functional language.
3|Assembly|ASM;assembly language|Assembly represents processor instructions.
3|Bash|bash scripting|Bash is a shell scripting language.
3|PowerShell||PowerShell supports scripting and automation.
3|Objective-C|ObjC;Objective C|Objective-C was used extensively for Apple applications.
3|Julia||Julia is used for technical computing.
3|Pascal||Pascal was designed for structured programming.
3|COBOL||COBOL is used in business systems.
3|Fortran||Fortran is used in scientific computing.
4|Elixir||Elixir runs on the Erlang virtual machine.
4|Erlang||Erlang is used for concurrent systems.
4|Clojure||Clojure is a Lisp dialect on the JVM.
4|F#|F Sharp;FSharp|F# is a functional-first .NET language.
4|OCaml||OCaml is a functional programming language.
4|Prolog||Prolog is a logic programming language.
5|Ada||Ada is used in reliability-critical systems.
5|Smalltalk||Smalltalk helped establish object-oriented programming.
5|Zig||Zig is a systems programming language.
  `),
  prompt('focus-ai-chat', 'software', 'Name an AI chatbot that answers written questions.', 'Think of a named AI assistant, not the technology company behind it.', 'https://en.wikipedia.org/wiki/Conversational_artificial_intelligence', `
0|ChatGPT|Chat GPT;GPT|ChatGPT is OpenAI’s conversational assistant.
0|Gemini|Google Gemini;Bard;Google Bard|Gemini is Google’s AI assistant.
1|Claude|Claude AI;Anthropic Claude|Claude is Anthropic’s conversational assistant.
1|Microsoft Copilot|Copilot;Bing Chat;Bing AI|Copilot is Microsoft’s AI assistant.
2|DeepSeek|Deep Seek;DeepSeek Chat|DeepSeek provides a conversational AI interface.
2|Grok|Grok AI|Grok is a conversational AI chatbot developed by xAI.
2|Meta AI|Meta chatbot|Meta AI is an assistant integrated into Meta services.
3|Perplexity|Perplexity AI|Perplexity answers questions using search.
3|Poe|Quora Poe|Poe hosts multiple AI chatbots.
3|Character.AI|Character AI;c.ai;characterai|Character.AI provides conversational characters.
4|Le Chat|Mistral Le Chat;LeChat|Le Chat is Mistral’s conversational assistant.
4|Qwen Chat|Qwen|Qwen Chat is an AI assistant from Alibaba.
4|Pi|Pi AI;Inflection Pi|Pi is a conversational AI assistant.
5|HuggingChat|Hugging Chat|HuggingChat provides a chat interface for open models.
5|You.com|YouChat;You Chat|You.com provides conversational AI search.
  `),
  prompt('focus-operating-systems', 'systems', 'Name an operating system used on a computer, phone, or tablet.', 'Think of the system software that starts a device and runs its apps.', 'https://en.wikipedia.org/wiki/Operating_system', `
0|Windows|Microsoft Windows;Windows 10;Windows 11;Win10;Win11|Windows runs personal computers.
0|macOS|Mac OS;OS X;Mac OS X;Apple macOS|macOS is the operating system for Apple Mac computers.
0|Android|Google Android|Android runs phones and tablets.
0|iOS|Apple iOS;iPhone OS|iOS is the operating system used by Apple iPhones.
1|Linux|GNU/Linux;GNU Linux|Linux-based operating systems run computers and servers.
1|ChromeOS|Chrome OS;Chromebook OS;Google Chrome OS|ChromeOS is the operating system used on Chromebooks.
1|iPadOS|iPad OS|iPadOS is the operating system used by Apple iPads.
2|Ubuntu||Ubuntu is a Linux distribution.
2|Debian||Debian is a Linux distribution.
2|Fedora||Fedora is a Linux distribution.
2|Linux Mint|Mint|Linux Mint is a desktop Linux distribution.
3|Arch Linux|Arch|Arch Linux is a Linux distribution.
3|FreeBSD||FreeBSD is a Unix-like operating system.
3|Raspberry Pi OS|Raspbian|Raspberry Pi OS runs Raspberry Pi computers.
3|SteamOS|Steam OS|SteamOS is a Linux-based gaming operating system.
4|HarmonyOS|Harmony OS|HarmonyOS is used on compatible Huawei devices.
4|Kali Linux|Kali|Kali Linux is a distribution focused on security testing.
4|Pop!_OS|Pop OS;Pop! OS|Pop!_OS is a desktop Linux distribution.
5|Haiku|Haiku OS|Haiku is a desktop operating system.
5|OpenBSD||OpenBSD is a Unix-like operating system.
  `),
  prompt('focus-malware', 'methods', 'Name a type of malicious software (malware).', 'Think of harmful programs, rather than security apps or general online scams.', 'https://csrc.nist.gov/glossary/term/malware', `
0|Virus|computer virus|A virus infects files or programs.
0|Ransomware||Ransomware blocks access to data to demand payment.
1|Trojan|Trojan horse;trojan malware|A Trojan disguises itself as legitimate software.
1|Spyware||Spyware secretly collects information.
1|Worm|computer worm|A worm spreads between systems.
2|Adware||Malicious adware shows unwanted advertisements.
2|Keylogger|key logger|A malicious keylogger records keystrokes.
3|Rootkit|root kit|A rootkit conceals unauthorized access.
3|Backdoor|back door|A malicious backdoor bypasses ordinary access controls.
3|Bot|malware bot;zombie bot|A malicious bot lets an attacker control a device.
4|Scareware||Scareware uses alarming messages to pressure users.
4|Cryptojacker|cryptojacking malware;cryptominer malware;cryptomining malware|Cryptojacking malware uses a device to mine cryptocurrency without permission.
5|Logic bomb||A malicious logic bomb activates when a condition is met.
5|Bootkit|boot kit|A bootkit compromises the boot process.
  `),
  prompt('focus-archive', 'methods', 'Name a compressed file or archive format.', 'Think of file extensions used to reduce file size or bundle several files.', 'https://en.wikipedia.org/wiki/List_of_archive_formats', `
0|ZIP|.zip;zip file|ZIP bundles and compresses multiple files in one archive.
0|RAR|.rar;rar file|RAR is a compressed archive format.
1|7z|.7z;7zip;7-zip|7z is a compressed archive format.
1|gzip|gz;.gz|gzip compresses a stream of data.
2|tar.gz|.tar.gz;tgz;.tgz|A tar.gz archive combines tar and gzip.
2|bzip2|bz2;.bz2|bzip2 is a file compression utility and format.
3|XZ|.xz|XZ is a compressed file format.
3|Zstandard|zstd;zst;.zst|Zstandard is a fast lossless data compression format.
3|tar.bz2|.tar.bz2;tbz2;.tbz2|tar.bz2 combines an archive with bzip2 compression.
3|tar.xz|.tar.xz;txz;.txz|tar.xz combines an archive with XZ compression.
4|CAB|.cab;cabinet|CAB is a compressed archive format.
4|LZMA|.lzma|LZMA is a data compression algorithm and file format.
5|ARJ|.arj|ARJ is a compressed archive format for bundling files.
5|LZH|.lzh;LHA;.lha|LZH is a compressed archive format.
  `),
  prompt('focus-python-types', 'methods', 'Name a built-in Python data type.', 'Think of what a variable can hold in Python, such as text or a collection.', 'https://docs.python.org/3/library/stdtypes.html', `
0|str|string;text|A string stores a sequence of text characters.
0|int|integer;whole number|An integer stores whole numbers.
0|list|Python list|A list holds an ordered, mutable collection.
0|bool|boolean|A boolean stores True or False.
1|float|floating point;floating-point number;decimal|A float represents a floating-point number.
1|dict|dictionary;Python dictionary|A dictionary maps keys to values.
1|tuple||A tuple is an immutable sequence.
2|set||A set holds a collection of distinct items.
2|NoneType|none;null;None type|NoneType describes the unique None value in Python.
3|bytes|byte string|Bytes holds immutable binary data.
3|range||A range represents a sequence of integers.
3|complex|complex number|Complex represents real and imaginary components.
4|bytearray|byte array|Bytearray is a mutable binary sequence.
4|frozenset|frozen set|A frozenset is an immutable set.
5|memoryview|memory view|Memoryview accesses binary data without copying it.
5|slice||Slice represents a selection of positions.
  `),
  prompt('focus-logic-gate', 'methods', 'Name a digital logic gate.', 'Think of named gates that produce a Boolean output from their inputs.', 'https://en.wikipedia.org/wiki/Logic_gate', `
0|AND|AND gate;logical AND|AND outputs true only when all inputs are true.
0|OR|OR gate;logical OR|OR outputs true when at least one input is true.
1|NOT|NOT gate;inverter|A NOT gate reverses the value of a logical input.
2|XOR|XOR gate;exclusive OR;exclusive-or gate|XOR outputs true when its two inputs differ.
3|NAND|NAND gate;not AND|NAND reverses the output of AND.
4|NOR|NOR gate;not OR|NOR reverses the output of OR.
5|XNOR|XNOR gate;exclusive NOR;equivalence gate|XNOR outputs true when two inputs match.
3|Buffer|buffer gate;logic buffer|A buffer repeats its input at its output.
  `),
  prompt('focus-web-ui', 'methods', 'Name a JavaScript library or framework for building web user interfaces.', 'Think of tools used to make interactive web pages, not the programming language itself.', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries', `
0|React|React JS;ReactJS;React.js|React builds interfaces from components.
0|Angular|AngularJS;Angular JS;Angular.js|Angular offers tools for web applications.
1|Vue|Vue.js;VueJS;Vue JS|Vue builds interactive interfaces.
1|jQuery|JQuery JS;jquery.js|jQuery simplifies DOM interaction.
2|Svelte|SvelteKit|Svelte compiles component-based interfaces.
2|Next.js|NextJS;Next JS;Next|Next.js is a framework for building React web applications.
2|Nuxt|Nuxt.js;NuxtJS|Nuxt is a framework for building Vue web applications.
3|Preact|Preact.js|Preact provides a small component library.
3|SolidJS|Solid;Solid.js;Solid JS|Solid uses fine-grained reactivity.
3|Ember|Ember.js;EmberJS|Ember is a web application framework.
4|Alpine.js|AlpineJS;Alpine JS|Alpine adds lightweight interactivity.
4|Lit|LitElement|Lit is a library for building reusable web components.
4|Astro||Astro supports component-based websites.
5|Mithril|Mithril.js|Mithril is a client-side UI framework.
5|Knockout|Knockout.js;KnockoutJS|Knockout builds reactive interfaces.
  `),
  prompt('focus-code-editors', 'software', 'Name an app used to edit or write computer code.', 'Think of a named editor or integrated development environment.', 'https://en.wikipedia.org/wiki/Comparison_of_integrated_development_environments', `
0|Visual Studio Code|VS Code;VSCode|Visual Studio Code is a popular source code editor.
0|Scratch|Scratch editor|Scratch lets learners create programs using blocks.
0|Notepad++|Notepad Plus Plus;NotepadPP|Notepad++ supports editing source code.
1|PyCharm|Py Charm|PyCharm is an integrated development environment for Python.
1|Visual Studio|Microsoft Visual Studio|Visual Studio is an integrated development environment.
1|Replit|Repl.it|Replit provides a browser-based coding environment.
1|IntelliJ IDEA|IntelliJ|IntelliJ IDEA is a Java development environment.
1|Arduino IDE|Arduino editor;Arduino|Arduino IDE is used to program Arduino boards.
2|Xcode|X Code|Xcode is Apple's development environment.
2|Android Studio||Android Studio is used for Android development.
2|Sublime Text|Sublime|Sublime Text is a source code editor.
2|Jupyter Notebook|Jupyter;IPython Notebook|Jupyter Notebook combines executable code and notes.
2|Google Colab|Colab;Google Colaboratory|Colab runs Python notebooks in the browser.
3|Vim||Vim is a modal text editor used for coding.
3|Eclipse|Eclipse IDE|Eclipse provides an integrated development environment.
3|Thonny||Thonny is a beginner-friendly Python IDE.
3|IDLE|Python IDLE|IDLE is Python's integrated development and learning environment.
3|NetBeans|Apache NetBeans|NetBeans supports multiple programming languages.
4|Emacs|GNU Emacs|Emacs is a highly extensible text editor.
4|Geany||Geany is a lightweight integrated development environment.
4|BlueJ||BlueJ is a Java IDE designed for teaching.
4|Code::Blocks|Code Blocks;CodeBlocks|Code::Blocks is a C and C++ development environment.
5|Kate||Kate is a text editor with source code features.
5|Lazarus|Lazarus IDE|Lazarus is a development environment for Free Pascal.
  `),
  prompt('focus-chart-types', 'methods', 'Name a type of chart or graph used to visualize data.', 'Think of named visualizations you could make in spreadsheet software.', 'https://en.wikipedia.org/wiki/Chart', `
0|Bar chart|bar graph|Bar charts compare quantities using rectangular bars.
0|Pie chart|pie graph|Pie charts show proportions of a whole.
0|Line chart|line graph|Line charts show values connected by lines.
1|Scatter plot|scatterplot;scatter graph|Scatter plots show pairs of numeric values.
1|Histogram||Histograms display frequencies across numeric intervals.
2|Area chart|area graph|Area charts fill the area below a plotted line.
2|Bubble chart||Bubble charts use circle size to encode another variable.
2|Stacked bar chart|stacked bar graph|Stacked bar charts show totals and parts.
3|Box plot|boxplot;box and whisker plot|Box plots summarize a distribution of values.
3|Heatmap|heat map|Heatmaps map numerical values to colors.
3|Radar chart|spider chart|Radar charts plot values on radial axes.
4|Treemap|tree map|Treemaps show nested rectangles sized by values.
4|Waterfall chart||Waterfall charts visualize cumulative changes.
5|Violin plot||Violin plots show the shape of a distribution.
5|Sankey diagram|sankey chart|Sankey diagrams show quantities flowing between categories.
  `),
  prompt('focus-spreadsheet-formats', 'methods', 'Name a spreadsheet file format or extension.', 'Think of files that spreadsheet apps can open as rows and columns.', 'https://en.wikipedia.org/wiki/Spreadsheet', `
0|XLSX|.xlsx;Excel workbook|XLSX is the modern Excel workbook format.
0|CSV|.csv;comma separated values|CSV stores tabular data separated by commas.
1|XLS|.xls;Excel 97-2003|XLS is an older Excel workbook format.
2|ODS|.ods;OpenDocument Spreadsheet|ODS is an open spreadsheet document format.
2|TSV|.tsv;tab separated values|TSV stores tabular data separated by tabs.
3|XLSM|.xlsm|XLSM is an Excel macro-enabled workbook format.
4|XLSB|.xlsb|XLSB stores Excel workbooks in a binary format.
4|XLTX|.xltx|XLTX is an Excel spreadsheet template format.
5|FODS|.fods|FODS is a flat XML OpenDocument spreadsheet.
5|XLTM|.xltm|XLTM is an Excel macro-enabled template format.
  `),
];

// Reuse narrow existing questions whose catalog remains a manageable size.
// The larger general-knowledge and "name anything that..." catalog remains archival only.
export const focusedIds = [
  'focus-languages', 'focus-ai-chat', 'web-browser', 'image-editor', 'video-editor',
  'presentation-app', 'word-processor', 'image-format', 'sound-format', 'video-format',
  'virtual-meeting', 'password-manager', 'translation-app', 'culture-ai-company',
  'culture-social-platform', 'writing-format', 'focus-code-editors',
  'focus-operating-systems', 'inside-computer', 'input-device', 'output-device',
  'port', 'physical-storage', 'device-screen', 'computer-measurement', 'device-security',
  'home-network', 'sensor', 'culture-phone-brand', 'culture-laptop-brand', 'culture-chip-maker',
  'focus-malware', 'focus-archive', 'focus-python-types', 'focus-logic-gate', 'focus-web-ui',
  'data-structure', 'color-model', 'number-base', 'focus-chart-types', 'focus-spreadsheet-formats',
] as const;
