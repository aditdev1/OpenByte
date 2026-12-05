import { prompt } from './prompts.ts';

export const software = [
  prompt('language', 'software', 'Name a programming language.', 'Think of a class where you made a game or wrote your first program.', 'https://www.tiobe.com/tiobe-index/', `
0|Python||Python uses indentation to delimit blocks and is widely used in education and automation.
0|JavaScript|JS;ECMAScript|JavaScript is standardized as ECMAScript and runs natively in web browsers.
0|Java||Java typically compiles to bytecode for the Java Virtual Machine.
0|Scratch||Scratch uses visual blocks to build programs such as games and stories.
0|C++|C Plus Plus|C++ supports generic, object-oriented, and procedural programming.
1|C||C is commonly used for operating systems and embedded software.
1|C#|C Sharp|C# is a managed language commonly run on the .NET platform.
1|Swift||Swift was introduced by Apple and is widely used for Apple platform applications.
1|PHP||PHP can generate dynamic web pages on a server.
1|Ruby||Ruby exposes a large portion of its language features through objects and methods.
1|TypeScript|TS|TypeScript adds a static type system to JavaScript and emits JavaScript.
1|SQL|Structured Query Language|SQL is a declarative language that expresses operations on relational data.
2|Bash|Bash scripting|Bash is a shell and a command language that supports variables, loops, and functions.
2|PowerShell||PowerShell is a shell and scripting language that pipes structured objects between commands.
2|Assembly language|assembly;asm|Assembly languages represent the instructions of a processor with symbolic names.
2|Rust||Rust uses an ownership model to enforce memory safety without a garbage collector.
2|Go|Golang|Go supports lightweight concurrent functions called goroutines.
2|Kotlin||Kotlin can run on the JVM and interoperates with Java.
2|Lua||Lua is designed to be embedded in other applications.
2|Dart||Dart can compile to native code or JavaScript and is used by Flutter.
2|R||R specializes in statistics and working with datasets.
2|MATLAB||MATLAB centers its programming environment on numerical computing and arrays.
3|Haskell||Haskell is a pure functional language with lazy evaluation by default.
3|Scala||Scala combines object-oriented and functional features and is commonly run on the JVM.
3|Fortran||Fortran made high-level scientific programming practical and is still used for numerical workloads.
3|COBOL||COBOL was designed for business data processing and is used in some long-lived systems.
3|Perl||Perl became widely used for text processing and system administration.
3|Julia||Julia uses multiple dispatch and is designed for technical computing.
3|Elixir||Elixir runs on the Erlang virtual machine and supports actor-style concurrency.
4|OCaml||OCaml features pattern matching, type inference, and a module system.
4|Prolog||Prolog programs express relations as facts and rules and answer queries with search.
4|Erlang||Erlang uses lightweight processes and message passing for concurrent systems.
4|Ada||Ada was designed with strong typing and facilities for reliable systems.
4|Nim||Nim has a macro system and can compile through a C backend.
4|Raku||Raku evolved out of the Perl 6 design into a language with its own identity.
5|SNOBOL4|SNOBOL 4|SNOBOL4 is an early language with powerful facilities for matching and rewriting strings.|https://www.snobol4.org/
5|Self||Self uses prototypes in place of classes and influenced dynamic-language implementation.
5|Unicon||Unicon extends Icon, inheriting its goal-directed evaluation and generators.
5|Mercury||Mercury combines logic programming with static type, mode, and determinism checking.|https://mercurylang.org/
5|ATS|Applied Type System|ATS combines systems programming with a type system that can express proofs.
`),
  prompt('linux-distro', 'software', 'Name an operating system built on Linux.', 'Think of the software that runs some phones, Chromebooks, and school computers.', 'https://distrowatch.com/', `
0|Android|Android OS|Android is a mobile operating system built on the Linux kernel.|https://source.android.com/docs/core/architecture/kernel
0|ChromeOS|Chrome OS|ChromeOS is a Linux-based operating system used on Chromebooks.|https://www.chromium.org/chromium-os/
0|Ubuntu||Ubuntu is a Debian-derived distribution with desktop and server editions.
0|Linux Mint|Mint|Linux Mint is a desktop distribution associated with the Cinnamon environment.
1|Debian||Debian maintains a large package archive and underlies many other distributions.
1|Fedora|Fedora Linux|Fedora integrates emerging Linux desktop and platform features.
1|Arch Linux|Arch|Arch uses a rolling release and the pacman package manager.
1|Kali Linux|Kali|Kali is a Debian-derived distribution for security assessment and education.
1|Red Hat Enterprise Linux|RHEL|RHEL is a commercially supported enterprise distribution.
2|openSUSE||openSUSE offers rolling and fixed-release editions and uses the YaST toolset.
2|Manjaro|Manjaro Linux|Manjaro builds on Arch with its own release and packaging process.
2|Alpine Linux|Alpine|Alpine uses musl and BusyBox to keep its base system small.
2|Raspberry Pi OS|Raspbian|Raspberry Pi OS is the Debian-based system maintained for Raspberry Pi computers, formerly branded Raspbian.
2|Pop!_OS|Pop OS|System76 develops Pop!_OS as a desktop distribution.
2|Zorin OS|Zorin|Zorin OS is an Ubuntu-derived desktop distribution.
3|Gentoo|Gentoo Linux|Gentoo’s Portage package system supports configuring and building software from source.
3|NixOS||NixOS can rebuild a system from declarative configuration and supports rollback.
3|Slackware|Slackware Linux|Slackware is among the longest-running Linux distributions.
3|Rocky Linux||Rocky Linux targets compatibility with the enterprise Linux ecosystem.
3|AlmaLinux|AlmaLinux OS|AlmaLinux is a community enterprise Linux distribution.
3|elementary OS||elementary OS ships the Pantheon desktop environment.
4|Void Linux|Void|Void uses the XBPS package system and runit for service supervision.
4|Solus||Solus is an independent desktop distribution associated with the Budgie desktop.
4|Mageia||Mageia began as a community fork of Mandriva Linux.
4|Clear Linux|Clear Linux OS|Intel’s Clear Linux project focused on performance and used bundle-based updates.
4|Puppy Linux|Puppy|Puppy Linux is a family of small distributions that can run from live media.
4|Tiny Core Linux|Tiny Core|Tiny Core Linux provides a small base that users extend with packages.
4|EndeavourOS||EndeavourOS provides an Arch-based rolling system with a guided installation.
5|CRUX||CRUX is a lightweight distribution with a ports-style package system.
5|GoboLinux||GoboLinux puts installed programs in versioned directories under a Programs hierarchy.|https://gobolinux.org/
5|GNU Guix System|Guix System;GuixSD|Guix System uses Guix and Scheme-based declarations to configure a Linux system.|https://guix.gnu.org/manual/en/html_node/System-Configuration.html
5|Source Mage GNU/Linux|Source Mage|Source Mage uses a source-based package management system called Sorcery.
5|NuTyX||NuTyX uses the cards package manager and takes ideas from Linux From Scratch.
5|KISS Linux||KISS Linux is a minimalist source-based distribution with a small package manager.
`),
  prompt('database', 'software', 'Name a tool for organizing data.', 'Think of what you might use to keep a class survey or a list of scores.', 'https://db-engines.com/en/ranking', `
0|Microsoft Excel|Excel|Excel is a spreadsheet app for organizing and calculating data in rows and columns.|https://www.microsoft.com/en-us/microsoft-365/excel
0|Google Sheets|Sheets|Google Sheets lets people organize and edit spreadsheet data together.|https://workspace.google.com/products/sheets/
0|Apple Numbers|Numbers|Numbers is Apple’s spreadsheet app for organizing, calculating, and charting data.|https://www.apple.com/numbers/
1|LibreOffice Calc|Calc|Calc is an open source spreadsheet app that supports formulas and charts.|https://www.libreoffice.org/discover/calc/
0|MySQL||MySQL is a relational database widely used for web applications.
0|SQLite||SQLite embeds a SQL database engine in an application and typically stores the database in one file.
0|Microsoft Access|MS Access|Access provides a desktop database engine and tools for building forms and reports.
1|PostgreSQL|Postgres|PostgreSQL is an extensible relational database with transactions and rich indexes.
1|Microsoft SQL Server|SQL Server;MSSQL|SQL Server is a relational database that uses Transact-SQL.
1|Oracle Database|Oracle DB|Oracle Database supports relational data and uses PL/SQL for stored program logic.
1|MongoDB||MongoDB stores document records in a binary JSON-like format called BSON.
2|MariaDB||MariaDB began as a fork of MySQL and supports several storage engines.
2|Redis||Redis manages data structures in memory and offers options for persistence.
2|IBM Db2|Db2;DB2|Db2 is IBM’s family of relational database systems.
2|Apache Cassandra|Cassandra|Cassandra distributes wide-column data across nodes without a single primary node.
2|DuckDB||DuckDB embeds a SQL engine geared toward analytical workloads.
3|Apache CouchDB|CouchDB|CouchDB stores documents and supports replication between databases.
3|Neo4j||Neo4j models data as a graph of nodes and relationships.
3|ClickHouse||ClickHouse is a column-oriented system designed for analytical queries.
3|Apache HBase|HBase|HBase is a distributed wide-column store inspired by Bigtable.
3|Apache Derby|Derby;Java DB|Derby is a relational database written in Java that can run embedded.
3|CockroachDB||CockroachDB distributes SQL tables and transactions across nodes.
4|Firebird||Firebird grew from the open source release of InterBase.
4|H2|H2 Database|H2 is a Java SQL database with embedded and server modes.
4|TimescaleDB||TimescaleDB extends PostgreSQL with features for time-series data.
4|RethinkDB||RethinkDB can push query result changes to applications through changefeeds.
4|ScyllaDB||ScyllaDB is a distributed database compatible with the Cassandra query language.
4|VoltDB||VoltDB uses in-memory storage and partitioned execution for transaction processing.
5|MonetDB||MonetDB is a column-store with a long research history in analytical database execution.
5|Actian Ingres|Ingres|Ingres grew from Berkeley database research and helped shape relational systems.
5|ObjectDB||ObjectDB stores Java objects directly and exposes Java persistence interfaces.
5|Apache Kudu|Kudu|Kudu is a distributed columnar storage engine designed for fast analytics with updates.
5|RocksDB||RocksDB is an embeddable persistent key-value database built around a log-structured merge tree.|https://rocksdb.org/docs/getting-started.html
5|FoundationDB||FoundationDB exposes an ordered transactional key-value core on which higher-level models can be built.|https://apple.github.io/foundationdb/
`),
  prompt('kernel', 'software', 'Name an operating system or its core.', 'Think of the main software that runs a laptop, tablet, or phone.', 'https://wiki.osdev.org/Kernel', `
0|Windows|Microsoft Windows|Windows is an operating system family used on many desktop and laptop computers.|https://www.microsoft.com/en-us/windows/
0|macOS|Mac OS;OS X|macOS is Apple’s operating system for Mac computers.|https://www.apple.com/macos/
0|iOS|Apple iOS|iOS is the operating system that runs on the iPhone.|https://www.apple.com/ios/
0|Android|Android OS|Android is a mobile operating system built on the Linux kernel.|https://source.android.com/docs/core/architecture/kernel
0|ChromeOS|Chrome OS|ChromeOS is a Linux-based operating system used on Chromebooks.|https://www.chromium.org/chromium-os/
0|Linux|Linux kernel|Linux is the kernel used by distributions such as Debian and platforms such as Android.
1|Windows NT kernel|NT kernel;NTOSKRNL;ntoskrnl.exe|The NT kernel and executive underpin contemporary Windows systems.
1|XNU||XNU combines Mach and BSD components and underpins macOS and iOS.
1|FreeBSD kernel||FreeBSD’s kernel provides facilities including the network stack and the jail isolation mechanism.
2|OpenBSD kernel||OpenBSD maintains a BSD kernel focused on correctness and defensive design.
2|NetBSD kernel||The NetBSD kernel supports many hardware platforms through portability work.
2|Mach|Mach kernel|Mach explored microkernel ideas such as tasks, threads, and message passing.
2|Zircon||Zircon is the kernel at the core of Google’s Fuchsia operating system.
2|Solaris kernel|SunOS 5 kernel|The Solaris kernel supplies features used by facilities such as Zones and DTrace.
3|QNX Neutrino|Neutrino microkernel;QNX microkernel|QNX Neutrino uses message passing and targets real-time systems.
3|FreeRTOS kernel|FreeRTOS|FreeRTOS supplies scheduling and synchronization primitives for microcontrollers.
3|Zephyr kernel|Zephyr RTOS|Zephyr’s kernel supplies threads, scheduling, and synchronization for embedded systems.
3|MINIX 3 microkernel|MINIX 3 kernel|MINIX 3 moves many operating system services into separate user-space processes.
3|seL4||seL4 is a capability-based microkernel with machine-checked proofs for specified configurations.|https://sel4.systems/
3|GNU Mach||GNU Mach is the microkernel used by the GNU Hurd system.
4|L4Ka::Pistachio|L4Ka Pistachio;Pistachio microkernel|Pistachio implements the L4 version 4 microkernel interface.
4|Fiasco.OC|Fiasco OC|Fiasco.OC is a capability-based L4-family microkernel used with the L4Re environment.
4|illumos kernel||illumos continues open development of core Unix technologies from OpenSolaris.
4|DragonFly BSD kernel||DragonFly BSD’s kernel uses design features including lightweight kernel threads and message passing.
4|NuttX kernel|Apache NuttX;NuttX|NuttX is a small real-time operating system with POSIX-style interfaces.
4|ReactOS kernel|ReactOS NT kernel|ReactOS develops a kernel intended to implement interfaces compatible with Windows NT.
4|Haiku kernel||Haiku’s kernel descends from NewOS and supports the recreation of BeOS desktop interfaces.
5|KeyKOS nanokernel|KeyKOS kernel|KeyKOS used capabilities to control access to objects and resources.
5|EROS kernel|EROS|The Extremely Reliable Operating System explored persistence and capability-based security.
5|Coyotos kernel|Coyotos|Coyotos continued research into formally verifiable capability-based systems after EROS.
5|Aegis exokernel|Aegis kernel|MIT’s Aegis exokernel explored moving many operating-system abstractions into libraries.
5|Barrelfish CPU driver|Barrelfish kernel|Barrelfish’s multikernel design runs a small CPU driver per core and coordinates through messages.
5|Liedtke L3 microkernel|L3 microkernel;L3 kernel|L3 was an early microkernel designed by Jochen Liedtke and preceded work on L4.
`),
  prompt('web-framework', 'software', 'Name a tool or language for making websites.', 'Think of a drag-and-drop site builder or what you type to create a web page.', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks', `
0|Google Sites||Google Sites lets people publish pages using a visual editor.|https://workspace.google.com/products/sites/
0|Wix||Wix provides visual tools for building websites.|https://www.wix.com/
0|WordPress|Word Press|WordPress is a system for building and managing websites and blogs.|https://wordpress.org/about/
0|HTML|HyperText Markup Language|HTML is a markup language that gives a web page its structure.|https://developer.mozilla.org/en-US/docs/Web/HTML
0|CSS|Cascading Style Sheets|CSS is a style sheet language that controls how web pages look.|https://developer.mozilla.org/en-US/docs/Web/CSS
0|JavaScript|JS|JavaScript makes it possible to add interactive behavior to websites.|https://developer.mozilla.org/en-US/docs/Web/JavaScript
1|Squarespace||Squarespace lets people build websites using templates and visual editing tools.|https://www.squarespace.com/
0|Next.js|NextJS|Next.js is a React framework with server and static export workflows.
0|Django||Django is a batteries-included Python framework with an ORM and admin interface.
0|Express|Express.js;ExpressJS|Express provides routing and middleware for Node.js web applications.
1|Flask||Flask is a small Python framework built around WSGI.
1|Ruby on Rails|Rails|Rails popularized convention over configuration in database-driven web development.
1|Laravel||Laravel is a PHP web framework with routing, templating, and an ORM.
1|ASP.NET Core|ASP NET Core|ASP.NET Core provides cross-platform web development for .NET.
1|Spring Boot||Spring Boot simplifies configuring and deploying Spring applications.
2|SvelteKit||SvelteKit provides routing and rendering for applications built with Svelte.
2|Nuxt|Nuxt.js;NuxtJS|Nuxt builds Vue applications with features such as routing and server rendering.
2|FastAPI||FastAPI uses Python type annotations for validation and OpenAPI documentation.
2|Angular||Angular provides a component model and tools for building full web applications.
2|Astro||Astro can send mostly static HTML while hydrating selected interactive components.
2|Remix||Remix uses nested routing and web forms to coordinate data loading and updates.
3|NestJS|Nest.js|NestJS uses modules, dependency injection, and controllers in Node.js.
3|Phoenix|Phoenix Framework|Phoenix leverages Elixir and the Erlang VM for web applications and real-time features.
3|Gin|Gin Web Framework|Gin provides a router and middleware for applications written in Go.
3|Symfony||Symfony is both a PHP framework and a library of reusable components.
3|Tornado|Tornado Web Server|Tornado provides an asynchronous Python web framework and networking library.
4|Pyramid||Pyramid is a Python framework that supports both URL dispatch and resource traversal.
4|Bottle|Bottle.py|Bottle offers routing and templating in a lightweight Python module.
4|Ktor||Ktor uses Kotlin coroutines and a plugin-based architecture for servers and clients.
4|Rocket|Rocket.rs|Rocket is a Rust framework whose macros connect request handlers with routes.
4|Slim Framework|Slim|Slim is a PHP microframework built around HTTP routing and middleware.
5|Yesod||Yesod uses Haskell’s type system for features such as type-safe URLs.
5|Kitura||Kitura was developed as a web framework for server-side Swift.
5|Compojure||Compojure is a Clojure routing library used as a lightweight web framework with Ring.
5|Seaside||Seaside is a Smalltalk web framework known for continuation-based interaction.
5|Ur/Web|UrWeb|Ur/Web compiles a typed web language into code for the server, browser, and database boundary.
5|Scotty||Scotty is a lightweight Haskell web framework that uses the Web Application Interface.|https://hackage.haskell.org/package/scotty
`),
  prompt('editor', 'software', 'Name an app people use to write code.', 'Think of what you might open in a coding class or use to program a robot.', 'https://en.wikipedia.org/wiki/Comparison_of_integrated_development_environments', `
0|Scratch|Scratch editor|The Scratch editor lets you make programs by snapping code blocks together.|https://scratch.mit.edu/about
0|Arduino IDE|Arduino editor|The Arduino IDE lets you write a program and upload it to a compatible board.|https://docs.arduino.cc/software/ide/
0|Visual Studio Code|VS Code;VSCode|Visual Studio Code supports extensions and the Language Server Protocol.|https://code.visualstudio.com/docs
0|Visual Studio|Microsoft Visual Studio|Visual Studio offers project tools and debuggers for languages such as C++ and C#.
1|Notepad++|Notepad Plus Plus|Notepad++ is a Windows text editor that provides syntax highlighting for many languages.
1|Xcode||Xcode includes Apple’s development and debugging tools for its platforms.
1|Android Studio||Android Studio is based on IntelliJ and integrates Android emulators and build tools.
1|IntelliJ IDEA|IntelliJ|IntelliJ IDEA provides code inspections and refactoring for JVM projects.
1|PyCharm||PyCharm provides Python-aware navigation, refactoring, and debugging.
2|Vim||Vim is a modal editor, with separate modes for entering text and issuing editing commands.
2|Emacs|GNU Emacs|GNU Emacs can be extended by programs written in Emacs Lisp.
2|Sublime Text|Sublime|Sublime Text includes a command palette and multiple selections.
2|Eclipse|Eclipse IDE|Eclipse is an extensible IDE widely used in the Java ecosystem.
2|NetBeans|Apache NetBeans|NetBeans is an Apache project with tools for Java and other languages.
2|JupyterLab|Jupyter Lab|JupyterLab combines notebooks, a source editor, and other tools in one browser workspace.
3|Neovim|Nvim|Neovim is a Vim fork with extensive Lua support and built-in language server integration.
3|Geany||Geany is a lightweight editor with project features and basic symbol navigation.
3|Code::Blocks|Code Blocks|Code::Blocks offers C and C++ build and debugging tools through plugins.
3|Kate||Kate is the KDE Advanced Text Editor and includes syntax highlighting and project tools.
3|CLion||CLion provides C and C++ tooling with support for CMake projects.
3|BlueJ||BlueJ is an IDE built for teaching object-oriented Java.
3|Thonny||Thonny’s debugger and variable view are designed for learning Python.
4|KDevelop||KDevelop is a KDE IDE with semantic code navigation and project support.
4|Helix|Helix Editor|Helix uses modal editing, syntax trees, and language servers.
4|Kakoune||Kakoune is a modal editor centered on selections followed by actions.
4|Lite XL|Lite-XL|Lite XL is a lightweight editor extended through Lua plugins.
4|Lazarus|Lazarus IDE|Lazarus combines a visual component designer with Free Pascal.
4|CodeLite||CodeLite provides an open source development environment with C and C++ tooling.
5|Sam|Sam editor|Sam, by Rob Pike, uses structural regular expressions to address and edit text.
5|acme|Acme editor|Acme is a Plan 9 editor and environment that uses window text for many commands.
5|Yi|Yi editor|Yi is a programmable text editor written and extended in Haskell.
5|mg|Micro GNU Emacs;mg editor|mg is a small Emacs-like editor shipped with OpenBSD.
5|GNU Zile|Zile|Zile provides a small Emacs-like editing environment.
5|Lem|Lem editor|Lem is an extensible editor written in Common Lisp.
`),
  prompt('runtime', 'software', 'Name a program that can run code.', 'A web browser that runs code on a page counts. So does a programming engine.', 'https://en.wikipedia.org/wiki/Category:Programming_language_implementation', `
0|Google Chrome|Chrome|Chrome runs code on websites using its built-in JavaScript engine.|https://www.google.com/chrome/
0|Mozilla Firefox|Firefox|Firefox runs JavaScript from websites with its SpiderMonkey engine.|https://www.mozilla.org/firefox/
0|Safari|Apple Safari|Safari runs website code using the WebKit browser engine.|https://www.apple.com/safari/
0|Microsoft Edge|Edge|Microsoft Edge runs code on websites using Chromium’s browser engine.|https://www.microsoft.com/edge
0|Node.js|NodeJS;Node|Node.js runs JavaScript outside browsers and uses V8 as its JavaScript engine.
0|Java Virtual Machine|JVM|The JVM executes Java bytecode and also supports languages such as Kotlin and Scala.
1|.NET|dot net;dotnet|The .NET runtime executes managed code and provides services such as garbage collection and exception handling.|https://learn.microsoft.com/en-us/dotnet/core/introduction
1|CPython||CPython is the reference implementation of Python, written primarily in C and Python.
1|V8|Google V8|V8 is a JavaScript engine used in Chrome and Node.js.
1|Android Runtime|ART|ART runs Android applications and executes DEX code using techniques such as ahead-of-time compilation.
2|Deno||Deno is a JavaScript and TypeScript runtime with explicit controls for resource permissions.
2|Bun||Bun combines a JavaScript runtime using JavaScriptCore with development tools such as a package manager.
2|SpiderMonkey||SpiderMonkey is the JavaScript engine used in Firefox.
2|JavaScriptCore|JSC|JavaScriptCore is the JavaScript engine used by WebKit.
2|HotSpot|HotSpot JVM|HotSpot is a JVM implementation that dynamically optimizes frequently executed code.
2|PyPy||PyPy is a Python implementation that can speed up many programs through just-in-time compilation.
3|LuaJIT||LuaJIT uses tracing just-in-time compilation to accelerate Lua code.
3|GraalVM||GraalVM provides an optimizing compiler and tools for running multiple languages or producing native executables.
3|Erlang VM|BEAM;BEAM VM|BEAM executes Erlang code and also hosts languages such as Elixir.
3|Mono||Mono is a managed runtime implementation that helped bring .NET languages to more platforms.
3|Dalvik|Dalvik VM|Dalvik was the Android application virtual machine before ART and used a register-based instruction set.
3|MicroPython||MicroPython implements a subset of Python designed to run on devices with limited resources.
4|OpenJ9|Eclipse OpenJ9|OpenJ9 is a Java Virtual Machine implementation descended from IBM’s J9.
4|Jython||Jython implements Python for the JVM and can interact with Java libraries.
4|JRuby||JRuby implements the Ruby language on the Java Virtual Machine.
4|Wasmtime||Wasmtime executes WebAssembly independently of a browser and supports WASI interfaces.|https://docs.wasmtime.dev/
4|Hermes|Hermes JavaScript engine|Hermes is a JavaScript engine optimized for environments such as React Native.
5|MoarVM||MoarVM is a virtual machine used by the Rakudo implementation of Raku.|https://moarvm.org/
5|Parrot|Parrot VM|Parrot was a register-based virtual machine designed as a shared target for dynamic languages.
5|Squeak VM|Squeak virtual machine|Squeak’s VM executes Smalltalk bytecodes and was historically developed using a restricted Smalltalk dialect.
5|SquirrelFish Extreme|SFX;Nitro JavaScript engine|SquirrelFish Extreme introduced native code compilation into an early JavaScriptCore engine.
5|Dis virtual machine|Dis VM|The Inferno operating system runs programs compiled into Dis bytecode.
5|Uxn|Uxn VM|Uxn defines a small stack-based virtual machine with separate working and return stacks.
`),
];
