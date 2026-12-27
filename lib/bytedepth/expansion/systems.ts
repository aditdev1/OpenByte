import { collection } from './read.ts';

export const systemsExpansion = collection('systems', `
input-device|Name an input device that lets you control a computer.|Think of devices that send commands or input, not displays that only show results.|https://www.computerhistory.org/timeline/input-output/
0|Keyboard||A keyboard sends key presses to a computer.
0|Mouse|computer mouse|A mouse tracks movement and clicks to control a pointer.
0|Touchscreen|touch screen;touchscreen monitor;touch screen monitor;touch-sensitive monitor|A touchscreen detects contact directly on the display.
1|Gamepad|controller;game controller|A gamepad sends button and stick positions to a game.
2|Trackball||A trackball moves a pointer when you roll a stationary ball.
3|Graphics tablet|drawing tablet;digitizer tablet|A graphics tablet detects pen position and often pressure.
4|Eye tracker|eye tracking camera|An eye tracker estimates where a person is looking and can help control an interface.
5|Sip-and-puff switch|sip and puff;SNP switch|A sip-and-puff switch translates changes in air pressure into control signals.|https://www.w3.org/WAI/people-use-web/tools-techniques/

output-device|Name something a computer uses to show, play, or print a result.|Think of how you see a picture, hear a sound, or get a page on paper.|https://www.computerhistory.org/timeline/input-output/
0|Monitor|screen;display|A monitor turns video signals into visible text and pictures.
0|Speaker|speakers;loudspeaker|Speakers turn a changing electrical signal into sound.
0|Printer||A printer puts a digital design or document onto paper or another material.
1|Headphones|earphones;earbuds|Headphones deliver separate audio channels close to the ears.
2|Projector||A projector casts an enlarged image onto a surface.
3|Plotter|pen plotter|A pen plotter moves a pen along paths to draw on a surface.
4|Refreshable braille display|braille display|A refreshable braille display raises movable dots so text can be read by touch.
5|Tactile graphics embosser|tactile embosser|A tactile graphics embosser prints patterns of raised dots for diagrams that can be understood by touch.

port|Name a connector you might plug a device into.|Think of how you plug in a charger, monitor, or headset.|https://www.usb.org/
0|USB-C|USB C;USB Type C|USB-C is a reversible connector used for power and data, with capabilities that vary by device.
0|HDMI||HDMI carries digital video and audio to displays and receivers.
0|Headphone jack|audio jack;3.5 mm jack;aux jack|A common headphone jack connects analog audio with a small plug.
1|USB-A|USB A;USB Type A;USB|USB-A is the familiar rectangular connector on many computers and accessories.
2|DisplayPort|DP|DisplayPort carries digital display signals and can also carry audio.
3|DVI|Digital Visual Interface|DVI includes connector variants that can carry digital and sometimes analog video.
4|Mini-DIN|Mini DIN;PS/2 connector;PS2 port|Some mini-DIN connectors were used for keyboards and mice through the PS/2 interface.
5|SCSI Centronics 50|Centronics 50;50-pin Centronics|Some older external SCSI devices used a 50-contact connector with metal clips.|https://www.computerhistory.org/timeline/memory-storage/

physical-storage|Name something that can physically store computer files.|Think of where files can stay after you turn off a device.|https://www.computerhistory.org/timeline/memory-storage/
0|USB flash drive|flash drive;thumb drive;USB stick|A flash drive keeps files in flash memory and connects through USB.
0|Hard disk drive|hard drive;hard disk;HDD|A hard drive stores bits magnetically on spinning platters.
0|SD card|memory card|An SD card uses flash memory and is often used in cameras and small computers.
1|Solid-state drive|SSD;solid state drive|An SSD stores data in flash chips instead of on spinning disks.
1|CD|CD-ROM;compact disc|A CD stores data in an optical disc that a laser reads.
1|Floppy disk|floppy;diskette|A floppy disk uses a flexible magnetic disk to store data.
2|DVD|DVD-R|A DVD records or stores data in an optical disc read by a laser.
3|Magnetic tape|data tape;LTO tape|Data tape stores bits along a long strip and is used for backups and archives.
4|Magneto-optical disk|MO disk;magneto optical disc|A magneto-optical disk uses a laser and magnetic field to write data.
5|Iomega Jaz disk|Jaz disk;Jaz drive|The Jaz system used removable magnetic disks for storing computer files.

power-source|Name something that can supply power to an electronic device.|Think about what keeps a phone, remote, or calculator running.|https://www.energy.gov/energysaver/estimating-appliance-and-home-electronic-energy-use
0|Battery|batteries|A battery turns stored chemical energy into electricity.
0|Wall charger|power adapter;wall adapter;charger;AC adapter|A wall adapter converts wall power into the form a device needs.
0|Solar panel|solar cell;photovoltaic cell|A solar cell converts light directly into electricity.
1|Power bank|portable charger;battery bank|A power bank stores charge in a battery and provides power to another device.
2|USB Power Delivery|USB PD|USB Power Delivery lets a device and power supply agree on the power to deliver.
3|Uninterruptible power supply|UPS;battery backup|A UPS supplies backup power when a regular power source fails.
4|Fuel cell||A fuel cell produces electricity from a reaction involving fuel and an oxidizer.
5|Thermoelectric generator|TEG|A thermoelectric generator converts a temperature difference directly into electrical power.|https://www.energy.gov/eere/vehicles/articles/thermoelectric-generators

home-network|Name a device that helps connect a home to the internet.|Think of the box with lights or the device you join to get online.|https://www.cloudflare.com/learning/network-layer/what-is-a-router/
0|Router|Wi-Fi router;wifi router;wireless router|A router forwards data between networks, such as between a home and its internet provider.
0|Modem|cable modem|A modem handles signaling over a service link such as a cable line.
0|Wi-Fi extender|wifi extender;range extender;wireless repeater|An extender adds wireless coverage by relaying traffic.
1|Network switch|Ethernet switch|A switch forwards frames among wired devices in a local network.
2|Wireless access point|access point;WAP|An access point connects Wi-Fi devices to a local network.
3|Mesh Wi-Fi node|mesh router;mesh wifi;mesh access point|Mesh nodes coordinate to provide wireless coverage in different parts of a building.
4|Optical network terminal|ONT|An ONT connects a fiber service to equipment in a home or business.
5|MoCA adapter|MoCA;Multimedia over Coax Alliance adapter|MoCA adapters carry network traffic over coaxial cables already installed in some homes.|https://mocalliance.org/

console|Name a video game console.|Think of any system built mainly for playing games, old or new.|https://www.computerhistory.org/timeline/graphics-games/
0|Nintendo Switch|Switch|Switch can run as a handheld or connect to a television through a dock.
0|PlayStation 5|PS5;Sony PlayStation 5|PlayStation 5 is a Sony console with digital and optical-disc editions.
0|Xbox Series X|Series X|Xbox Series X is a Microsoft console that can play games from a compatible disc or storage.
0|Nintendo Switch 2|Switch 2|Nintendo Switch 2 is Nintendo’s successor to the original Switch.
0|PlayStation 4|PS4|PlayStation 4 is a Sony console from the generation before PlayStation 5.
1|Nintendo Wii|Wii|The Wii used a wireless controller that could sense motion.
2|Sega Genesis|Genesis;Mega Drive;Sega Mega Drive|Sega sold the same console family as Genesis in North America and Mega Drive in many other regions.
3|Sega Dreamcast|Dreamcast|The Dreamcast included a modem for online features in compatible games.
4|Neo Geo AES|Neo Geo;SNK Neo Geo|The Neo Geo AES was a home system closely related to SNK’s arcade hardware.
5|Fairchild Channel F|Channel F|The Channel F was an early home console with interchangeable ROM cartridges.

robot-movement|Name something that can make a robot move.|Think of what could roll, spin, push, or pull part of a robot.|https://modernrobotics.northwestern.edu/nu-gm-book-resource/
0|Wheel|wheels|A wheel turns rotation into movement against a surface.
0|Motor|electric motor|An electric motor converts electricity into mechanical movement.
0|Propeller|propellers|A propeller pushes air or water to produce thrust.
1|Servo|servo motor;servomotor|A servo responds to a target position or motion and uses feedback to control it.
2|Stepper motor|stepper|A stepper motor turns in small controlled increments.
3|Pneumatic cylinder|air cylinder;pneumatic actuator|A pneumatic cylinder uses compressed air to push or pull a piston.
4|Voice-coil actuator|voice coil;voice coil actuator|A voice-coil actuator moves a coil or magnet using electromagnetic force.
5|Series elastic actuator|SEA|A series elastic actuator places an elastic element between the drive and the load to help measure or control force.|https://robots.mit.edu/

temperature|Name a way to measure temperature.|Think of how you could check whether a person, room, or device is hot.|https://www.nist.gov/thermodynamic-metrology-group/temperature
0|Thermometer||A thermometer is an instrument that reports temperature.
0|Digital thermometer||A digital thermometer reads an electronic sensor and displays the result as a number.
0|Infrared thermometer|no-touch thermometer;IR thermometer|An infrared thermometer estimates surface temperature from emitted infrared radiation.
1|Liquid-in-glass thermometer|mercury thermometer;alcohol thermometer|A liquid thermometer uses expansion to move liquid along a marked tube.
2|Thermistor||A thermistor’s electrical resistance varies strongly with temperature.
3|Thermocouple||A thermocouple uses a small voltage from two different conductors to infer a temperature difference.
4|Resistance temperature detector|RTD;platinum resistance thermometer|An RTD estimates temperature from electrical resistance in a material such as platinum.
5|Acoustic gas thermometer|acoustic thermometry|Acoustic gas thermometry relates the speed of sound in a gas to thermodynamic temperature.|https://www.nist.gov/thermodynamic-metrology-group/acoustic-gas-thermometry

cooling|Name a way to cool down a hot computer.|Think of what lets heat escape when a game makes a computer work harder.|https://www.intel.com/content/www/us/en/gaming/resources/how-to-choose-a-cpu-cooler.html
0|Fan|cooling fan|A fan moves air across hot parts to carry away heat.
0|Vent|vents;ventilation;airflow|Vents let heated air leave and cooler air enter an enclosure.
0|Cooling pad|laptop cooler|A cooling pad can improve airflow beneath a laptop.
1|Heat sink|heatsink|A heat sink spreads heat and uses fins to expose more surface area to air.
2|Liquid cooling|water cooling|Liquid cooling moves heat to a radiator using a circulating coolant.
3|Heat pipe|heatpipe|A heat pipe uses evaporation and condensation to move heat efficiently.
4|Vapor chamber|vapour chamber|A vapor chamber uses phase change to spread heat across a flat area.
5|Two-phase immersion cooling|immersion cooling|In two-phase immersion cooling, a fluid boils near hot components and condenses to be reused.

weather-tool|Name a tool that measures the weather.|Think of what tells you how hot, windy, wet, or cloudy it is.|https://www.noaa.gov/education/resource-collections/weather-atmosphere
0|Thermometer||A thermometer measures air temperature when placed in a suitable shelter.
0|Rain gauge|rain gage|A rain gauge collects rain to measure how much has fallen.
0|Weather balloon||A weather balloon can lift instruments to sample the atmosphere above the ground.
1|Weather radar|Doppler radar;radar|Weather radar uses reflected radio waves to estimate precipitation and movement.
2|Anemometer||An anemometer measures wind speed.
3|Hygrometer||A hygrometer measures humidity, or moisture in the air.
4|Ceilometer||A ceilometer uses a light beam to estimate the height of a cloud base.
5|Disdrometer||A disdrometer measures the size distribution of falling rain or other particles.|https://www.weather.gov/jetstream/remote-sensing

device-location|Name a way a phone can figure out where it is.|Think about signals your phone can receive when you open a map.|https://www.gps.gov/systems/gps/
0|GPS|Global Positioning System|GPS receivers estimate their position using timing signals from satellites.
0|Wi-Fi positioning|Wi-Fi;wifi;WiFi location|A device can estimate position by comparing nearby access points with a location database.
0|Cell tower location|cell tower;cell towers;cellular positioning|A device can estimate its area using information from nearby cell towers.
1|Bluetooth beacons|Bluetooth;BLE beacons|Known nearby beacons can help locate a device inside a building.
2|Galileo||Galileo is Europe’s satellite navigation system and can supplement GPS receivers.
3|Ultra-wideband ranging|UWB;ultrawideband|Ultra-wideband radios can estimate short distances from signal travel time.
4|Visual-inertial odometry|VIO|Visual-inertial odometry estimates movement using camera images and inertial sensors together.
5|Geomagnetic positioning|magnetic fingerprinting|Magnetic positioning can compare local magnetic field patterns with a surveyed indoor map.

erase-or-recover|Name a way to get back a file you deleted or lost.|Think of where deleted files or older copies might still be stored.|https://support.microsoft.com/windows
0|Recycle Bin|Trash;trash folder;recently deleted|Many devices retain recently deleted files in a temporary folder before permanently removing them.
0|Backup|restore backup;file backup|A backup is a separate copy you can restore when the original is lost.
0|Version history|previous versions|Some apps let you recover an earlier version of a document.
1|Time Machine|Apple Time Machine|Time Machine restores files from earlier Mac backups.
2|File History|Windows File History|File History can keep earlier copies of Windows files on another drive.
3|File system snapshot|snapshot;storage snapshot|A snapshot preserves a view of a file system at a moment in time.
4|TestDisk||TestDisk can recover lost partitions and files in supported situations.
5|PhotoRec||PhotoRec can recover file content by recognizing known file structures on storage media.|https://www.cgsecurity.org/wiki/PhotoRec

identifier|Name a code or label that can identify something.|Think of the marks on a package, a book, or a device.|https://www.gs1.org/standards/barcodes
0|Barcode|bar code|A barcode represents information using marks a scanner can read.
0|QR code|QR;quick response code|A QR code uses a square grid of cells to encode text or other data.
0|Serial number||A serial number helps distinguish an item from other units of the same product.
1|ISBN|International Standard Book Number|An ISBN identifies a specific edition and format of a published book.
2|Universal Product Code|UPC|A UPC typically encodes a retail item identifier in a linear barcode.
3|DOI|Digital Object Identifier|A DOI gives a persistent identifier to a publication or another digital object.
4|Data Matrix|DataMatrix|A Data Matrix code fits data into a grid and is used on small manufactured parts.|https://www.gs1.org/standards/gs1-datamatrix
5|ISNI|International Standard Name Identifier|ISNI identifies public identities of contributors such as authors and researchers.|https://isni.org/

charge-battery|Name a way to recharge a battery or battery-powered device.|Think of what you do when a phone or camera is nearly out of charge.|https://www.usb.org/
0|Plug it in|charging cable;wall charger;plug in|A wired charger supplies power through a cable and charging circuit.
0|Wireless charging|charging pad;wireless charger;Qi|A charging pad transfers energy over a small gap through coupled coils.
0|Power bank|portable charger|A power bank supplies power to a phone or another device from its own battery.
1|Car charger|car adapter;vehicle charger|A car charger converts power from a vehicle outlet into charging power.
2|Solar charger|solar charging|A solar charger uses photovoltaic cells to turn sunlight into charging power.
3|Battery charging dock|charging dock;battery dock|A charging dock supplies power when the device or battery is placed into its contacts.
4|Constant-current constant-voltage charging|CCCV;CC CV|This method starts with controlled current and finishes while holding voltage constant.
5|Negative delta V charging|negative delta voltage;delta peak charging|Some nickel battery chargers detect a small drop in voltage near full charge.|https://www.analog.com/en/resources/technical-articles/nimh-battery-charger-terminates-charge-using-temperature-or-negative-deltav.html

disability-interface|Name a setting that makes a screen easier to see.|Think of how you might make words bigger or make controls stand out.|https://www.w3.org/WAI/people-use-web/tools-techniques/
0|Increase text size|larger text;larger font;big text;text size|Larger text makes letters easier to read without changing the words.
0|Zoom|magnifier;screen magnification|Magnification enlarges part or all of the screen.
0|Brightness|brightness control;screen brightness|Display brightness changes how much light the screen emits.
1|Dark mode|dark theme|A dark theme uses light content on darker surfaces.
2|High contrast mode|high contrast|High contrast modes increase the visual difference between interface elements.
3|Invert colors|color inversion;invert colours|Color inversion swaps colors with their opposites or uses a corresponding contrast treatment.
4|Grayscale filter|greyscale;grayscale|A grayscale filter replaces colors with different levels of gray.
5|Reduce white point|white point reduction|Reduce White Point is an Apple accessibility option that lowers the intensity of bright colors.|https://support.apple.com/guide/iphone/adjust-display-settings-iph3e2e1fb0/ios

device-screen|Name a type of screen or display technology.|Think of the screen on a phone, TV, calculator, or e-reader.|https://www.displaydaily.com/
0|LCD|liquid crystal display|An LCD uses liquid crystals to control how light passes through its pixels.
0|LED display|LED screen;LED|LED displays use light-emitting diodes directly or as the backlight for an LCD.
0|Touchscreen|touch screen;touchscreen monitor;touch screen monitor;touch-sensitive monitor|A touchscreen combines a display with a surface that can detect touches.
1|OLED|organic light emitting diode|Each OLED pixel emits its own light and can turn all the way off.
2|E Ink|electronic ink;e-reader display|E Ink displays typically move charged pigment particles and can hold an image with very little power.
3|CRT|cathode ray tube|CRTs sweep an electron beam over a phosphor-coated surface.
4|Plasma display|plasma screen|Plasma displays use small cells of gas that excite phosphors to create light.
5|Vacuum fluorescent display|VFD|A VFD uses electrons in a vacuum to make phosphor-coated segments glow.

lights|Name something that can turn electricity into visible light.|Think of how a lamp, screen, or sign lights up.|https://www.energy.gov/energysaver/lighting-choices-save-you-money
0|Light-emitting diode|LED;LED bulb;LED light|An LED gives off light when current flows through its semiconductor junction.
0|Incandescent bulb|light bulb;incandescent lamp|An incandescent bulb heats a thin filament until it glows.
0|Fluorescent lamp|fluorescent tube;fluorescent light;CFL|A fluorescent lamp uses a gas discharge and a coating that turns ultraviolet into visible light.
1|Neon lamp|neon light;neon sign|An electric discharge in a neon-filled tube can make it glow reddish orange.
2|Halogen lamp|halogen bulb|A halogen bulb uses a gas that helps keep the hot filament from wearing away as quickly.
3|OLED panel|OLED|An OLED panel uses light-emitting organic materials.
4|High-pressure sodium lamp|HPS;sodium vapor lamp|A high-pressure sodium lamp produces light through a discharge containing sodium vapor.
5|Electroluminescent wire|EL wire|EL wire glows when an alternating electric field excites its phosphor layer.

network-coverage|Name something that can make a wireless signal easier to reach.|Think of what helps when a room has a weak connection.|https://www.wi-fi.org/discover-wi-fi
0|Move closer|get closer;closer to router|A shorter distance usually helps the signal reach a device with less loss.
0|Wi-Fi extender|wifi extender;repeater|A repeater relays traffic to extend wireless coverage.
0|Move the router|move router;reposition router|Moving a router into the open can reduce obstacles between it and devices.
1|Mesh Wi-Fi|mesh network;mesh wifi|Mesh networks use several coordinated nodes for wider coverage.
2|Add an access point|access point;add access point|An additional access point can serve devices in an area that the first one cannot reach well.
3|Directional antenna|high gain antenna|A directional antenna concentrates energy in some directions to increase coverage there.
4|Beamforming||Beamforming coordinates signals from antennas to focus energy in useful directions.
5|Leaky feeder|radiating cable;leaky feeder cable|A leaky feeder cable radiates along its length to carry radio signals through places such as tunnels.

computer-measurement|Name a unit for measuring how much data a device can store.|Think of the numbers you see when buying a phone or checking a file size.|https://physics.nist.gov/cuu/Units/binary.html
0|Byte|bytes;B|A byte is eight bits in modern computing.
0|Kilobyte|KB;kilobytes|A kilobyte is one thousand bytes in SI units.
0|Megabyte|MB;megabytes|A megabyte is one million bytes in SI units.
0|Gigabyte|GB;gigabytes|A gigabyte is one billion bytes in SI units.
1|Terabyte|TB;terabytes|A terabyte is one trillion bytes in SI units.
2|Petabyte|PB;petabytes|A petabyte equals one thousand terabytes in SI units.
3|Kibibyte|KiB;kibibytes|A kibibyte is exactly 1,024 bytes.
4|Exbibyte|EiB;exbibytes|An exbibyte is 2 to the power of 60 bytes.
5|Yobibyte|YiB;yobibytes|A yobibyte is 2 to the power of 80 bytes, a binary multiple distinct from a yottabyte.

time-unit|Name a unit a computer might use to measure time.|Think of what a stopwatch, game timer, or computer clock keeps track of.|https://www.nist.gov/pml/owm/si-units-time
0|Second|seconds;sec|A second is the SI base unit of time.
0|Minute|minutes;min|A minute equals sixty seconds.
0|Hour|hours;hr|An hour contains sixty minutes, or 3,600 seconds.
1|Millisecond|ms;milliseconds|A millisecond is one thousandth of a second.
2|Microsecond|us;μs;microseconds|A microsecond is one millionth of a second.
3|Nanosecond|ns;nanoseconds|A nanosecond is one billionth of a second.
4|Clock cycle|CPU cycle;clock tick|A clock cycle is a period of a clock signal, so its duration depends on frequency.
5|Femtosecond|fs;femtoseconds|A femtosecond is one quadrillionth of a second, a unit used in ultrafast timing.

device-security|Name a sign-in method a device can ask you for.|Think of what your phone or computer asks for when you unlock it.|https://pages.nist.gov/800-63-4/sp800-63b.html
0|Password|passphrase|A password or passphrase proves knowledge of a secret.
0|Fingerprint|fingerprint scan;Touch ID|Fingerprint authentication compares a scan with a reference stored by the system.
0|Face recognition|Face ID;face scan;face unlock|Face recognition can check whether the person in front of a device matches an enrolled user.
1|PIN|passcode;PIN code|A PIN is usually a short numeric secret used to unlock a device or authenticator.
2|Pattern lock|unlock pattern|A pattern lock asks you to connect onscreen points in a remembered order.
3|Security key|hardware key;YubiKey|A security key can prove possession of a device using public-key cryptography.
4|Smart card|PIV card;CAC|A smart card can hold credentials and carry out cryptographic operations.
5|Iris recognition|iris scan|Iris recognition checks patterns in the colored part of the eye.

e-waste|Name a useful thing to do with an old electronic device.|Think of ways to keep an old phone or computer out of the trash.|https://www.epa.gov/recycle/electronics-donation-and-recycling
0|Donate|donation;give it away|Donating a working device can let someone else use it.
0|Recycle|recycling;e-waste recycling|Electronics recycling sends equipment to a facility that can recover materials and handle hazardous parts.
0|Repair|fix it;fix|Repair can extend the usable life of a device instead of replacing it.
1|Sell it|sell;resell;trade in;trade-in|Reselling or trading in a working device can extend its time in use.
2|Refurbish|refurbishment|Refurbishing checks, repairs, and prepares hardware for another user.
3|Salvage parts|parts harvesting;part out|Usable components can be recovered to repair other devices.
4|Manufacturer take-back|take-back program;producer takeback|A take-back program lets people return equipment to the manufacturer or one of its partners.
5|Urban mining||Urban mining recovers useful materials such as metals from discarded manufactured products.

device-clock|Name a way an electronic device keeps or sets the time.|Think of what keeps a device on time after a restart or while online.|https://www.nist.gov/pml/time-and-frequency-division
0|Internet time|online time;automatic time;network time|A device can ask a remote service for the current time over a network.
0|Set it manually|manual time;manual clock setting|A manual setting lets the user enter a time when automatic synchronization is unavailable.
0|GPS time|GPS clock;GPS|GPS satellites broadcast precise timing information as part of their signals.
1|Real-time clock|RTC|A real-time clock can keep time separately from a computer’s main processor.
2|Quartz crystal|quartz clock;crystal oscillator|An oscillator with a quartz crystal can provide steady ticks for timekeeping.
3|Network Time Protocol|NTP|NTP estimates clock differences and network delay to synchronize a device.
4|Precision Time Protocol|PTP;IEEE 1588|PTP synchronizes networked clocks and can use hardware timestamps for improved accuracy.
5|White Rabbit|White Rabbit protocol|White Rabbit extends network timing techniques to achieve precise synchronization across fiber links.|https://white-rabbit.web.cern.ch/

analog-control|Name something you can use to adjust volume or brightness.|Think of a control that can change a setting by degrees instead of just on or off.|https://www.allaboutcircuits.com/textbook/
0|Knob|dial;volume knob|A knob gives people a physical control they can turn to change a value.
0|Slider|volume slider;brightness slider|A slider lets a person choose a value within a range.
0|Buttons|volume buttons;brightness buttons|Buttons can adjust a value one step at a time.
1|Touch controls|touch slider;touch controls|Touch controls can use tap or drag positions to change a setting.
2|Potentiometer|pot;variable resistor|A potentiometer uses a movable contact to vary an electrical division.
3|Rotary encoder|encoder;digital knob|A rotary encoder reports motion in steps so software can adjust a value.
4|Pulse-width modulation|PWM;pulse width modulation|PWM controls how much of each cycle a signal stays on, which can change average power.
5|Logarithmic audio taper|audio taper potentiometer;log pot|An audio-taper potentiometer changes resistance nonlinearly so volume adjustment feels more gradual.

location-model|Name a way a computer can represent the shape of a place.|Think of how a screen can show the layout or height of real-world features.|https://www.usgs.gov/programs/national-geospatial-program
0|Map|digital map|A map can represent locations and relationships using symbols and coordinates.
0|Photo|aerial photo;aerial photograph|A photograph from above shows visible land features in two dimensions.
0|Floor plan|floorplan|A floor plan shows the arrangement of rooms and walls from above.
1|Satellite image|satellite photo|Satellite imagery records views of Earth from orbit.
2|3D model|3-D model;three dimensional model|A 3D model describes features with three-dimensional geometry.
3|Point cloud||A point cloud records many sampled locations in space, often gathered with laser scanning.
4|Digital elevation model|DEM|A DEM stores terrain height values at a series of positions, often on a grid.
5|Triangulated irregular network|TIN|A TIN represents a surface as connected triangles with vertices at sampled points.

disconnect|Name a setting or action that stops wireless connections.|Think of what you do if a phone must go offline or disconnect from a nearby device.|https://support.google.com/android/
0|Airplane mode|flight mode|Airplane mode disables radios by default, though some may be re-enabled separately.
0|Turn off Wi-Fi|disable wifi;turn off wifi;wifi off|Turning off Wi-Fi stops the device’s Wi-Fi connections.
0|Turn off Bluetooth|disable bluetooth;bluetooth off|Turning off Bluetooth disconnects most nearby Bluetooth connections.
1|Turn off mobile data|mobile data off;disable cellular data|Turning off mobile data stops cellular internet traffic while possibly allowing calls.
2|Forget network|forget this network;remove saved network|Forgetting a saved network removes credentials and prevents automatic reconnection.
3|Unpair device|unpair;forget bluetooth device|Unpairing removes a saved Bluetooth relationship with a device.|https://support.google.com/android/answer/9075925
4|Disable network adapter|disable adapter;disable network interface|Disabling the relevant adapter blocks connections using that interface.
5|Hardware radio switch|radio kill switch;hardware rfkill|Some computers have a hardware control that can disable a radio independently of an application.
`);
