import { prompt } from './prompts.ts';

export const systems = [
  prompt('protocol', 'systems', 'Name a technology devices use to send data.', 'Think about getting online, tapping to pay, or connecting wireless headphones.', 'https://www.rfc-editor.org/', `
0|Wi-Fi|WiFi;Wi Fi;wireless internet|Wi-Fi lets nearby devices exchange data using radio waves.|https://www.wi-fi.org/discover-wi-fi
0|Bluetooth|Bluetooth Classic|Bluetooth connects nearby devices such as phones and wireless headphones.|https://www.bluetooth.com/learn-about-bluetooth/
0|Ethernet||Ethernet is a family of technologies commonly used for wired networking.|https://www.ieee802.org/3/
0|Cellular data|mobile data;cellular network|Cellular networks connect phones and other devices through radio base stations.
0|5G|5G cellular|5G is a generation of cellular technology for mobile data and communications.
1|NFC|Near Field Communication|NFC exchanges data over very short distances, as in some contactless payments.|https://nfc-forum.org/learn/
0|HTTP|Hypertext Transfer Protocol|HTTP defines messages for requesting and transferring representations of resources.
0|HTTPS|HTTP Secure;HTTP over TLS|HTTPS carries HTTP over a connection protected with TLS.
0|Internet Protocol|IP|Internet Protocol defines how packets are addressed and routed between networks.
1|TCP|Transmission Control Protocol|TCP provides a reliable ordered byte stream between network endpoints.
1|UDP|User Datagram Protocol|UDP provides independent datagrams without a delivery guarantee.
1|DNS|Domain Name System|DNS resolves names to records such as addresses and mail routing settings.
1|FTP|File Transfer Protocol|FTP defines separate control and data connections for file transfers.
1|SSH|Secure Shell|SSH provides protected remote access over an untrusted network.
1|SMTP|Simple Mail Transfer Protocol|SMTP transfers email between clients and servers or between servers.
2|DHCP|Dynamic Host Configuration Protocol|DHCP assigns network configuration including time-limited address leases.
2|TLS|Transport Layer Security|TLS provides authentication and protects data in transit.
2|WebSocket|WebSockets|WebSocket provides two-way message exchange over an established connection.
2|IMAP|Internet Message Access Protocol|IMAP lets clients access mailboxes and synchronize changes on a server.
2|ICMP|Internet Control Message Protocol|ICMP conveys network errors and informational messages used by tools such as ping.
2|ARP|Address Resolution Protocol|ARP associates IPv4 addresses with link-layer addresses on a local network.
3|QUIC||QUIC provides encrypted streams and congestion control over UDP.
3|BGP|Border Gateway Protocol|BGP exchanges routing information between autonomous systems.
3|OSPF|Open Shortest Path First|OSPF exchanges link state and computes paths within a routing domain.
3|NTP|Network Time Protocol|NTP estimates offsets and delays to synchronize clocks over networks.
3|MQTT||MQTT provides lightweight topic-based publish and subscribe messaging.
3|SNMP|Simple Network Management Protocol|SNMP supports monitoring and management of network devices.
4|SCTP|Stream Control Transmission Protocol|SCTP provides reliable messages and can use multiple streams in one association.
4|CoAP|Constrained Application Protocol|CoAP supports web-like requests for devices and networks with limited resources.
4|L2TP|Layer Two Tunneling Protocol|L2TP tunnels traffic associated with layer-two sessions.
4|VRRP|Virtual Router Redundancy Protocol|VRRP lets routers coordinate to present a virtual default router.
4|IS-IS|Intermediate System to Intermediate System|IS-IS is a link-state routing protocol used within an administrative domain.
5|DCCP|Datagram Congestion Control Protocol|DCCP adds congestion control to flows of unreliable datagrams.|https://www.rfc-editor.org/rfc/rfc4340
5|RPL|Routing Protocol for Low-Power and Lossy Networks|RPL is an IPv6 routing protocol designed for constrained, lossy networks.|https://www.rfc-editor.org/rfc/rfc6550
5|HIP|Host Identity Protocol|HIP separates cryptographic host identities from IP addresses used to locate hosts.|https://www.rfc-editor.org/rfc/rfc7401
5|LISP|Locator/ID Separation Protocol;Locator ID Separation Protocol|LISP distinguishes endpoint identifiers from routing locators.|https://www.rfc-editor.org/rfc/rfc9300
5|DLEP|Dynamic Link Exchange Protocol|DLEP allows a radio modem to communicate link-state information to a router.|https://www.rfc-editor.org/rfc/rfc8175
5|PIM-SM|Protocol Independent Multicast Sparse Mode|PIM-SM creates multicast delivery trees in networks with scattered receivers.|https://www.rfc-editor.org/rfc/rfc7761
`),
  prompt('cpu-architecture', 'systems', 'Name a type, brand, or design of computer chip.', 'Think of the chip that runs a phone, laptop, or game console.', 'https://en.wikipedia.org/wiki/Comparison_of_instruction_set_architectures', `
0|CPU|Central Processing Unit|A CPU runs instructions and carries out general computing tasks.
0|GPU|Graphics Processing Unit|A GPU can do many similar calculations at once, including the work needed to draw graphics.
0|Intel||Intel makes processors for laptops, desktops, and servers.
0|Intel Core|Intel i3;Intel i5;Intel i7;Intel i9;Core i3;Core i5;Core i7;Core i9|Intel Core is a family of processors used in laptops and desktops.
0|Apple silicon|Apple M series;Apple M-series;M1;M2;M3;M4;M5|Apple’s M-series chips contain processor cores and other hardware in one chip.
0|AMD||AMD makes processors such as Ryzen CPUs and Radeon GPUs.
0|AMD Ryzen|Ryzen|Ryzen is an AMD processor family used in desktops and laptops.
1|Snapdragon|Qualcomm Snapdragon|Snapdragon chips include processors used in many phones and some laptops.
0|x86|IA-32;i386|x86 grew from the Intel 8086 instruction set and includes 32-bit IA-32 implementations.
0|Arm|ARM architecture|Arm is a family of reduced instruction set architectures widely used in mobile and embedded hardware.
1|x86-64|x64;AMD64;Intel 64|x86-64 extends x86 with 64-bit registers and addressing.
1|AArch64|ARM64|AArch64 is the 64-bit execution state introduced with the Armv8-A architecture.
1|RISC-V|RISCV|RISC-V is an open instruction set architecture organized around a base and extensions.
2|AVR|Atmel AVR|AVR is best known as an 8-bit architecture used by microcontrollers including those on classic Arduino boards.
2|PowerPC|PPC|PowerPC implementations were used in computers, embedded systems, and game consoles.
2|MIPS||MIPS is a load-store RISC architecture used in workstations, consoles, and embedded hardware.
2|MOS 6502|6502|The 6502’s instruction set powered many early home computers and console designs.
2|Z80|Zilog Z80|The Z80 extended the Intel 8080 instruction set and appeared in many early microcomputers.
3|SPARC||SPARC is a RISC architecture known for its use of register windows.
3|Motorola 68000|M68k;68k;68000|The 68000 family provided the architecture used in several early desktop and workstation lines.
3|IBM POWER|POWER ISA|The original IBM POWER architecture was introduced in the RS/6000 workstation line.
3|Xtensa||Xtensa is a configurable instruction set used by processors including some ESP32 chips.
3|IBM z/Architecture|z/Architecture|IBM z/Architecture extends the instruction set of IBM mainframes with 64-bit operation.
3|Texas Instruments MSP430|MSP430|MSP430 is a 16-bit architecture used in low-power microcontrollers.
4|PA-RISC|PARISC;Precision Architecture RISC|PA-RISC was developed by HP for workstations and servers.
4|DEC Alpha|Alpha AXP;Alpha|Alpha was designed to support high-performance 64-bit computing.
4|VAX||VAX is a 32-bit architecture from DEC with rich addressing modes.
4|Itanium|IA-64|IA-64 used explicitly parallel instruction bundles to expose work to the processor.
4|LoongArch||LoongArch is an instruction set architecture developed by Loongson.
4|OpenRISC|OpenRISC 1000;OR1K|OpenRISC defines an open load-store architecture and has open implementations.
5|CRIS|Code Reduced Instruction Set|CRIS was developed by Axis Communications for embedded processors.
5|National Semiconductor NS32000|NS32000;NS32k|The NS32000 family used a 32-bit architecture with variable instruction lengths.
5|Clipper architecture|Clipper ISA|The Clipper architecture was developed by Fairchild and used in some Intergraph workstations.
5|Intel i860|i860|The i860 used a RISC design with explicit handling of parallel integer and floating-point work.
5|SuperH|SuperH architecture|SuperH used compact instructions and appeared in embedded products and consoles.
5|Intel i960|i960|The i960 was a RISC processor family used in embedded systems.
`),
  prompt('sensor', 'systems', 'Name something a robot can use to sense its surroundings.', 'Think of what could help a robot see, hear, or notice something in its way.', 'https://modernrobotics.northwestern.edu/nu-gm-book-resource/', `
0|Camera|RGB camera;vision camera|A camera provides image frames for perception tasks such as recognizing objects.
0|Touch sensor|contact sensor|A touch sensor tells a robot when it makes physical contact.
0|Temperature sensor|thermal sensor|A temperature sensor helps a robot monitor its environment or protect electronics.
1|Light sensor|photodetector|A light sensor measures light level and can help a robot track a line or a light source.
1|Ultrasonic sensor|ultrasonic rangefinder;sonar sensor|An ultrasonic range sensor estimates distance from the time a sound echo takes to return.
1|Microphone|sound sensor|A microphone detects sound for uses such as voice input or sound localization.
1|GPS receiver|GNSS receiver;GPS;GNSS|Satellite navigation receivers estimate a robot’s position from signals received from satellites.
2|LiDAR|light detection and ranging;laser scanner|LiDAR measures distances using light and can build representations of the surroundings.
2|Accelerometer||An accelerometer measures specific force, including the apparent effects of gravity when stationary.
2|Gyroscope|gyro|A gyroscope measures angular motion and helps a robot estimate its orientation.
2|Rotary encoder|shaft encoder;wheel encoder|A rotary encoder measures rotation for joint positioning or wheel odometry.
2|Force sensor|force transducer|A force sensor measures applied force and can help a robot grip objects safely.
2|Infrared proximity sensor|IR proximity sensor|An infrared proximity sensor uses reflected light to detect nearby objects.
3|Inertial measurement unit|IMU|An IMU combines inertial sensors, typically accelerometers and gyroscopes.
3|Magnetometer|magnetic compass|A magnetometer measures the local magnetic field and can provide a heading reference.
3|Depth camera|RGB-D camera;RGBD camera|A depth camera estimates the distance to surfaces across an image.
3|Hall effect sensor|Hall sensor|A Hall effect sensor detects a magnetic field and can track rotor position.
3|Load cell||A load cell converts mechanical force into a measurable signal.
3|Barometer|barometric pressure sensor|A barometer can help aerial robots estimate changes in altitude.
4|Optical flow sensor||An optical flow sensor estimates apparent motion of objects or surfaces between frames.
4|Strain gauge|strain gage|A strain gauge changes its electrical resistance as the material to which it is bonded deforms.
4|Structured-light sensor|structured light camera|A structured-light sensor estimates geometry by watching how a projected pattern changes.
4|Torque sensor|torque transducer|A torque sensor measures twisting effort at a joint or shaft.
4|Radar|radar sensor|Radar uses radio waves to estimate the range or motion of objects.
5|Event camera|dynamic vision sensor;DVS|An event camera reports pixel-level brightness changes asynchronously instead of capturing full frames at regular intervals.|https://arxiv.org/abs/1904.08405
5|Fiber Bragg grating sensor|FBG sensor|A Fiber Bragg grating shifts its reflected wavelength with strain or temperature and can sense deformation in soft robots.
5|Resolver|rotary resolver|A resolver uses transformer coupling to produce signals that encode shaft angle.
5|GelSight sensor|GelSight|A GelSight tactile sensor uses a camera to observe deformation of a soft surface during contact.|https://www.mdpi.com/1424-8220/17/12/2762
5|Linear variable differential transformer|LVDT|An LVDT measures linear displacement through changes in transformer coupling.
5|Six-axis force-torque sensor|six-axis force torque sensor;6-axis force torque sensor|A six-axis force-torque sensor measures three forces and three torques at a robot wrist or fixture.
`),
  prompt('filesystem', 'systems', 'Name a tool or system for storing or finding files.', 'Think of the app you open to find a download or save schoolwork online.', 'https://www.kernel.org/doc/html/latest/filesystems/index.html', `
0|Google Drive||Google Drive stores files online and lets people organize them into folders.|https://workspace.google.com/products/drive/
0|File Explorer|Windows Explorer;Windows File Explorer|File Explorer is the Windows tool for navigating folders and files.|https://support.microsoft.com/windows
0|Finder|Mac Finder|Finder is the macOS tool for navigating files and folders.|https://support.apple.com/guide/mac-help/see-your-files-in-the-finder-mchlp2605/mac
0|Microsoft OneDrive|OneDrive|OneDrive stores files online and can keep local copies in sync.|https://www.microsoft.com/en-us/microsoft-365/onedrive/online-cloud-storage
0|Dropbox||Dropbox stores and syncs files across devices.|https://www.dropbox.com/features/cloud-storage
0|iCloud Drive|iCloud|iCloud Drive syncs files and folders across devices.|https://support.apple.com/icloud
0|NTFS|New Technology File System|NTFS supports permissions and journaling and is widely used on Windows system drives.
0|FAT32||FAT32 is widely supported on removable storage and limits individual files to less than 4 GiB.
1|exFAT|Extensible File Allocation Table|exFAT is common on removable storage and supports files larger than FAT32’s limit.
1|APFS|Apple File System|APFS is Apple’s file system with copy-on-write metadata and snapshots.
1|ext4|Fourth Extended Filesystem|ext4 is a common Linux file system that supports extents and journaling.
1|HFS Plus|HFS+;Mac OS Extended|HFS Plus preceded APFS as the primary file system on Macs.
2|XFS||XFS is a journaling file system designed with large files and concurrency in mind.
2|Btrfs|B-tree file system|Btrfs uses copy-on-write and supports checksums and snapshots.
2|ZFS|OpenZFS|ZFS integrates a file system and volume manager with end-to-end checksumming.
2|ext3|Third Extended Filesystem|ext3 added journaling to the ext2 design.
2|ISO 9660|ISO9660|ISO 9660 defines a volume and file structure for optical discs.
3|UDF|Universal Disk Format|UDF is used on optical media such as DVD and Blu-ray.
3|F2FS|Flash-Friendly File System|F2FS is a Linux file system designed with flash storage characteristics in mind.
3|ReFS|Resilient File System|Microsoft’s ReFS focuses on data integrity and storage resilience.
3|UFS|Unix File System|The Unix File System is rooted in BSD’s Fast File System tradition.
3|JFS|Journaled File System|IBM’s JFS uses journaling and extents for allocation.
3|ext2|Second Extended Filesystem|ext2 is an early Linux file system without a journal.
4|ReiserFS||ReiserFS used tree structures to organize files and could pack small file tails.
4|SquashFS||SquashFS is a compressed read-only file system often used in live system images.
4|CephFS|Ceph File System|CephFS is a distributed POSIX-style file system backed by Ceph object storage.
4|GlusterFS||GlusterFS joins storage across multiple machines into a distributed namespace.
4|Lustre||Lustre is a parallel file system often used in high-performance computing.
4|Bcachefs||Bcachefs is a copy-on-write file system that builds on work from the Linux bcache project.
5|HAMMER2|HAMMER 2|HAMMER2 is a DragonFly BSD file system that supports snapshots and checksums.
5|NILFS2|NILFS;New Implementation of a Log-structured File System|NILFS2 is a Linux log-structured file system with continuous snapshot support.
5|UBIFS|Unsorted Block Image File System|UBIFS is designed for raw flash storage managed by the UBI layer.|https://www.kernel.org/doc/html/latest/filesystems/ubifs.html
5|EroFS|Enhanced Read-Only File System|EROFS is a Linux read-only file system designed for efficient access to compressed data.|https://www.kernel.org/doc/html/latest/filesystems/erofs.html
5|OCFS2|Oracle Cluster File System 2|OCFS2 allows multiple machines to access a shared disk with coordinated locking.
5|BFS for BeOS|Be File System;BeFS;BFS|The Be File System can index file attributes for fast queries.
`),
  prompt('component', 'systems', 'Name a part you could use in an electronic circuit.', 'Think of the pieces you need to power something, turn it on, or make it light up.', 'https://www.allaboutcircuits.com/textbook/', `
0|Resistor||A resistor opposes current and drops voltage according to Ohm’s law in its linear range.
0|Light-emitting diode|LED;light emitting diode|An LED produces light when forward current flows through its junction.
0|Switch||A switch opens or closes an electrical path.
0|Battery||A battery converts stored chemical energy into electrical energy.
1|Capacitor||A capacitor stores electrical energy in an electric field between conductors.
1|Diode||A diode is a two-terminal device that commonly conducts much more easily in one direction.
1|Transistor||A transistor uses one electrical signal to control current through another part of a circuit.
1|Fuse||A fuse opens a circuit when sustained overcurrent heats its element enough to melt it.
2|Inductor|coil|An inductor stores energy in a magnetic field and resists changes in current.
2|Transformer||A transformer transfers alternating electrical energy between coupled windings.
2|Potentiometer|variable voltage divider|A potentiometer uses a movable contact to provide an adjustable voltage division.
2|Relay||A relay allows one circuit to switch another, often using an electromagnet.
2|Thermistor||A thermistor changes resistance substantially with temperature.
2|Microcontroller|MCU|A microcontroller combines a CPU, memory, and peripheral hardware in one chip.
3|Operational amplifier|op amp;opamp|An op amp amplifies the difference between two input voltages and is often used with feedback.
3|Zener diode||A Zener diode is designed to operate in reverse breakdown at a specified voltage.
3|MOSFET|metal oxide semiconductor field effect transistor|A MOSFET uses an insulated gate to control conduction in a channel.
3|Bipolar junction transistor|BJT|A BJT uses charge carriers of both polarities and has base, collector, and emitter terminals.
3|Photodiode||A photodiode converts incident light into a measurable current.
3|Optocoupler|opto-isolator;optoisolator|An optocoupler passes a signal through light while electrically isolating two circuits.
4|Schottky diode||A Schottky diode uses a metal-semiconductor junction and typically has a low forward voltage drop.
4|TRIAC||A TRIAC is a thyristor device that can switch current in either direction.
4|Varistor|voltage-dependent resistor|A varistor’s resistance falls as voltage rises, allowing it to help clamp surges.
4|Ferrite bead||A ferrite bead impedes high-frequency noise while allowing DC current to pass.
4|IGBT|insulated gate bipolar transistor|An IGBT combines an insulated gate with bipolar conduction for power switching.
5|Tunnel diode|Esaki diode|An Esaki diode uses quantum tunneling to produce negative differential resistance over part of its current-voltage curve.
5|Gunn diode|transferred electron device|A Gunn device can generate microwaves through a transferred-electron effect in some semiconductors.
5|Avalanche photodiode|APD|An avalanche photodiode amplifies a photocurrent internally through impact ionization.
5|Unijunction transistor|UJT|A UJT has a region of negative differential resistance and has been used in timing circuits.
5|Step recovery diode|SRD|A step recovery diode switches off abruptly after stored charge is removed and can generate sharp pulses.
5|Magnetic reed switch|reed switch|A reed switch uses flexible ferromagnetic contacts that move when exposed to a magnetic field.
`),
  prompt('defense', 'systems', 'Name a way to keep an account or device safe.', 'Think of what helps when you sign in or protects your device if something goes wrong.', 'https://csrc.nist.gov/glossary', `
0|Strong password|password;passphrase;long password;unique password|A long, unique password is harder to guess and limits damage if another account is compromised.
0|Screen lock|lock screen;device PIN;PIN|A screen lock asks for proof before someone can access a device.
0|Biometric authentication|fingerprint;Face ID;Touch ID;face unlock;fingerprint unlock|A device can use a fingerprint or face scan as part of its sign-in process.
1|Passkey|passkeys|A passkey uses a cryptographic key to sign in without sending a reusable password.
0|Firewall||A firewall permits or blocks network traffic according to a policy.
0|Antivirus|antimalware;anti-malware|Antivirus software detects or blocks malicious files and behavior.
0|Backups|backup;data backup|Backups retain separate copies so information can be recovered after loss or corruption.
0|Software updates|patching;security patching|Security updates address known weaknesses in software.
1|Multifactor authentication|MFA;multi-factor authentication|MFA requires evidence from two or more types of authentication factor.
1|Encryption||Encryption uses a key to protect the confidentiality of data.
1|Password manager||A password manager helps create and store distinct credentials for different services.
1|Access control||Access controls limit which users or processes can perform actions on resources.
2|Least privilege|principle of least privilege|Least privilege limits permissions to those needed for a specific task.
2|Network segmentation||Segmentation creates network boundaries that limit communication between groups of systems.
2|Intrusion detection system|IDS|An IDS monitors for signs of intrusion and alerts defenders.
2|Intrusion prevention system|IPS|An IPS detects suspicious activity and can take action to stop it.
2|Secure Boot||Secure Boot checks signatures to enforce a boot-time code policy.
2|Sandboxing|sandbox|A sandbox limits what an application can access or change when it runs.
3|Endpoint detection and response|EDR|EDR looks for suspicious activity on endpoints and supports investigation and containment.
3|Application allowlisting|application whitelisting|Application allowlisting restricts execution to applications approved by policy.
3|Web application firewall|WAF|A WAF filters HTTP requests according to policies tailored to web applications.
3|Password salting|salted password hashing|A different salt for each password hash prevents identical passwords from producing identical stored hashes.
3|Data loss prevention|DLP|DLP tools identify sensitive data and can restrict its unauthorized movement.
3|Security information and event management|SIEM|A SIEM gathers logs and correlates events for security monitoring.
4|Address space layout randomization|ASLR|ASLR varies where program components are placed in memory between runs.
4|Data execution prevention|DEP|DEP prevents execution from memory regions intended to hold data.
4|Domain-based Message Authentication, Reporting and Conformance|DMARC|DMARC ties email authentication results to the domain in the visible From address and its published policy.
4|DNS Security Extensions|DNSSEC|DNSSEC uses signatures to authenticate DNS data and prove some records are absent.
4|Subresource integrity|SRI|SRI lets a browser verify fetched scripts or styles against an expected hash.|https://www.w3.org/TR/SRI/
5|Control-flow integrity|CFI|CFI constrains indirect jumps and calls to transfers allowed by a program’s control-flow policy.
5|Memory tagging|memory tagging extension;MTE|Memory tagging associates tags with memory and pointers so some invalid accesses can be detected.
5|Forward secrecy|perfect forward secrecy;PFS|Forward secrecy limits the impact of future long-term key exposure on past encrypted sessions.
5|Pointer authentication|PAC;ARM pointer authentication|Pointer authentication uses a keyed code to check that a pointer has not been unexpectedly modified.
5|Measured Boot||Measured Boot records cryptographic measurements of boot components for later verification.
`),
];
