import { Fragment } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { DonationTracker } from "./donation-tracker";
import { ProgramExplorer } from "./program-explorer";
import { RoomRail } from "./room-rail";
import { Circuitry } from "@phosphor-icons/react/dist/ssr/Circuitry";
import { HandHeart } from "@phosphor-icons/react/dist/ssr/HandHeart";
import { Laptop } from "@phosphor-icons/react/dist/ssr/Laptop";
import { Package } from "@phosphor-icons/react/dist/ssr/Package";
import {
  CLASS_INQUIRY_URL,
  DEVICE_FORM_URL,
  POSITIONS_URL,
  TRIBUNE_URL,
  ASHBURN_TODAY_URL,
  external,
} from "../lib/site-content";
import s from "../app/home.module.css";

const SPONSORS = [
  { name: "Yondr Group", href: "https://www.yondrgroup.com/", tone: s.wmBold },
  { name: "Vanilla Cyber", href: "https://vanillacyber.com/", tone: s.wmBold },
  { name: "Adeept", href: "https://www.adeept.com/", tone: s.wmTight },
  { name: "Ashburn Art Classes", href: "https://ashburnartclasses.com/", tone: s.wmCaps },
  { name: "Robeks of Loudoun", href: "https://order.robeks.com/menu/ashburn", tone: s.wmLight },
  { name: "Finanzeal Solutions", href: "https://finanzeal.com/", tone: s.wmBold },
  { name: "Momen", href: "https://momen.app/", tone: s.wmBold },
  { name: "Hack Club", href: "https://hackclub.com", tone: s.wmMono },
  { name: "Bulldog Tribune", href: TRIBUNE_URL, tone: s.wmBold },
  { name: "Ashburn Today", href: ASHBURN_TODAY_URL, tone: s.wmBold },
];

const ADEEPT_POST =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_3K77yucLkXD8gM0VHqAnyMSm9U2/6e40843b-289a-4a70-a0dc-28649b02cbb3.png";
const ASHBURN_POST =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_3K77yucLkXD8gM0VHqAnyMSm9U2/37a2de9b-6d01-427a-a2d6-c50f8b85f2d1.png";
const ROBEKS_POST = "https://www.canva.com/design/DAHZzstU38Y/SwgYxNDxCYcTTIwcrSMyNg/view";

const ROOM: { name: string; caption: string; alt: string; src?: string }[] = [
  { name: "room-website", caption: "Made by students.", alt: "Students demonstrating an interactive website they built" },
  { name: "room-workshop", caption: "One of our early coding workshops, photographed during Demo Day.", alt: "Real participants and student instructors at an OpenByte coding workshop" },
  { name: "workshop-arduino-build", src: "/media/openbyte-workshops/workshop-arduino-build.webp", caption: "Connecting components and testing a circuit.", alt: "Student connecting wires on a breadboard beside an Arduino board" },
  { name: "workshop-coding", src: "/media/openbyte-workshops/workshop-coding.webp", caption: "Programming an Arduino in the IDE.", alt: "Student coding an Arduino project on a laptop at an electronics workshop" },
  { name: "room-recognition", caption: "A little recognition goes a long way.", alt: "Students receiving recognition after their presentations" },
  { name: "room-demo-day", caption: "Our team presenting at a student coding Demo Day.", alt: "OpenByte team members and volunteers presenting together at a coding Demo Day" },
];

/** Heading words wrapped for a masked rise-in. Plain text without JS. */
function Split({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={index}>
          <span className={s.w}><span data-wi>{word}</span></span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/** Words that brighten as they scroll through the viewport. */
function ScrubWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={index}>
          <span data-w>{word}</span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

function Chip({ name, alt, src }: { name: string; alt: string; src?: string }) {
  return (
    <img
      className={s.chip}
      data-chip
      src={src ?? `/media/home/${name}-200.webp`}
      srcSet={src ? undefined : `/media/home/${name}-200.webp 200w, /media/home/${name}-400.webp 400w`}
      sizes="(max-width: 640px) 64px, 120px"
      width={200}
      height={120}
      loading="lazy"
      decoding="async"
      alt={alt}
    />
  );
}

/** Full-bleed workshop photograph: portrait crop on phones, wide crop elsewhere. */
function Band({ src, mobileSrc, alt }: { src: string; mobileSrc: string; alt: string }) {
  return (
    <picture className={s.bandPhoto} data-parallax>
      <source media="(max-width: 640px)" srcSet={mobileSrc} />
      <img
        src={src}
        sizes="calc(100vw - 48px)"
        width={1200}
        height={600}
        loading="lazy"
        decoding="async"
        alt={alt}
      />
    </picture>
  );
}

export function HomeSections() {
  return (
    <>
      {/* ---------- Progress: navy figures band ---------- */}
      <section id="progress" className={`${s.figures} ${s.impactBand}`} aria-labelledby="progress-title" data-grow>
        <div className={s.mapStage}>
          <div className={s.mapHead}>
            <p className={s.caption} data-reveal>Our impact · 2026</p>
            <h2 id="progress-title" className={s.h2} data-split>
              <Split text="What our community has built." />
            </h2>
            <a className={s.textLink} href="/impact/" data-reveal>
              View our impact report <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className={s.mapFrame} aria-hidden="true">
            <picture>
              <source media="(max-width: 640px)" srcSet="/media/home/map-m-900.webp" />
              <img
                src="/media/home/map-1300.webp"
                srcSet="/media/home/map-1300.webp 1300w, /media/home/map-2000.webp 2000w"
                sizes="calc(100vw - 48px)"
                width={1300}
                height={500}
                loading="lazy"
                decoding="async"
                alt=""
              />
            </picture>
            <span className={s.mapPin}>
              <i />
              <span>Ashburn, Virginia</span>
            </span>
          </div>
        </div>
        <div className={s.figuresInner}>
          <ul className={s.progressList} data-reveal-group>
            <li data-reveal-item>
              <span className={s.progressNum}>40+</span>
              <h3>Students Taught</h3>
              <p>Estimated reach across our programs, including 17 students with verified attendance at Brambleton Builders Lab.</p>
            </li>
            <li data-reveal-item>
              <span className={s.progressNum}>$2K+</span>
              <h3>Raised toward our $5,000 goal</h3>
              <p>Our November 20 snapshot recorded $2,295.19 from 23 gifts. <a href="/donate/">See current fundraising progress</a>.</p>
            </li>
            <li data-reveal-item>
              <span className={s.progressNum}>6</span>
              <h3>Arduino program sessions</h3>
              <p>Our fall electronics curriculum covered circuits, programming and hands-on projects through a six-session program. <a href="/classes/">Explore the curriculum</a>.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className={s.workshopStory} aria-labelledby="fall-workshops-title">
        <div>
          <p className={s.caption}>Inside the fall workshops</p>
          <h2 id="fall-workshops-title" className={s.h2}>From a first circuit to a four-note piano.</h2>
          <p className={s.lead}>17 students registered for our six-session Arduino program. The fall lab guides paired wiring with code: students could measure distance with an ultrasonic sensor, turn buttons into piano keys, and time a reaction.</p>
          <a className={s.textLink} href="/classes/#projects">Explore the Arduino projects <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
        <figure>
          <img src="/media/openbyte-workshops/workshop-arduino-build.webp" width={640} height={853} loading="lazy" alt="A student wiring an Arduino circuit beside an open electronics kit" />
          <figcaption>At the workbench during an OpenByte Arduino class.</figcaption>
        </figure>
      </section>

      {/* ---------- Why this matters: scroll-lit statement (Stellar) ---------- */}
      <section id="about" className={s.statement} aria-labelledby="statement-title">
        <div className={s.wrap}>
          <div className={s.statementGrid}>
            <h2 id="statement-title" className={s.statementText} data-scrub>
              <ScrubWords text="A first website." />
              <Chip name="chip-website" alt="Students presenting a website they built, with its code projected beside it" />{" "}
              <ScrubWords text="A working LED circuit." />
              <Chip name="chip-circuit" src="/media/openbyte-workshops/workshop-mentoring-wide.webp" alt="OpenByte students connecting a circuit during an Arduino workshop" />{" "}
              <ScrubWords text="Figuring out how to use a phone or laptop." />
              <Chip name="chip-help" alt="Participants seated at tables during an OpenByte workshop" />{" "}
              <span className={s.statementQuiet}>
                <ScrubWords text="These might seem like small steps, but they can make technology feel a lot less intimidating." />
              </span>
            </h2>
            <div className={s.statementFoot} data-reveal>
              <p>
                We teach at a pace people can follow, with enough time to ask
                questions, make mistakes, and try again.
              </p>
              <a className={s.textLink} href="/classes/">
                Explore our classes <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className={s.sponsors}>
          <div className={s.wrap}>
            <div className={s.sponsorRow} data-reveal>
              <p className={s.caption}>Supported by and featured in</p>
              <div className={s.marquee}>
                <div className={s.marqueeTrack}>
                  <ul className={s.marqueeList} aria-label="Supporters and press">
                    {SPONSORS.map((sponsor) => (
                      <li key={sponsor.name}>
                        <a className={sponsor.tone} href={sponsor.href} {...external}>{sponsor.name}</a>
                      </li>
                    ))}
                  </ul>
                  <ul className={s.marqueeList} aria-hidden="true">
                    {SPONSORS.map((sponsor) => (
                      <li key={sponsor.name}>
                        <a className={sponsor.tone} href={sponsor.href} tabIndex={-1} {...external}>{sponsor.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <a className={s.textLink} href={ASHBURN_TODAY_URL} {...external}>Read our hackathon coverage in Ashburn Today <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Programs: hover list + photo (Stellar "backyard") ---------- */}
      <section id="programs" className={s.section} aria-labelledby="programs-title">
        <div className={s.wrap}>
          <h2 id="programs-title" className={`${s.h2} ${s.sectionTitle}`} data-split>
            <Split text="Learn, build and get involved." />
          </h2>
          <div data-reveal>
            <ProgramExplorer />
          </div>
        </div>
      </section>

      {/* ---------- Class feature band (Radiating Hope) ---------- */}
      <section id="arduino" className={s.feature} aria-labelledby="class-title" data-grow>
        <Band src="/media/openbyte-workshops/workshop-overview-wide.webp" mobileSrc="/media/openbyte-workshops/workshop-overview.webp" alt="OpenByte students working with Arduino kits, laptops, and circuit components at a workshop" />
        <div className={s.featureShade} aria-hidden="true" />
        <div className={s.featureInner}>
          <Circuitry className={s.featureMark} size={64} weight="duotone" aria-hidden="true" />
          <h2 id="class-title" className={s.featureTitle} data-split>
            <Split text="Beginner Arduino & Electronics." />
          </h2>
          <p className={s.featureLead} data-reveal>
            Start with an LED and a breadboard. Then use code to measure distance, play notes on a buzzer, and time a button press.
          </p>
          <div className={s.actionsCenter} data-reveal>
            <a className={s.btnLight} href={CLASS_INQUIRY_URL}>
              Ask about upcoming classes <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className={s.btnGhostLight} href="/classes/">Class details</a>
          </div>
          <p className={s.featureFine} data-reveal>
            Ask us about the next cohort. New dates will be posted here.
          </p>
        </div>
        <dl className={s.featureSpec} data-reveal>
          <div><dt>Who</dt><dd>Grades 6–9</dd></div>
          <div><dt>Fall 2026 fee</dt><dd>$100, including a take-home starter kit</dd></div>
          <div><dt>Format</dt><dd>In-person and online lessons with hands-on kit projects</dd></div>
        </dl>
      </section>

      {/* ---------- From the room: pinned horizontal rail (Stellar / Lusion) ---------- */}
      <section id="room" className={s.section} aria-labelledby="room-title">
        <div className={s.wrap} data-pin-rail>
          <RoomRail
            heading={
              <div>
                <h2 id="room-title" className={s.h2} data-split>
                  <Split text="The best part is seeing it click." />
                </h2>
                <p className={s.lead} data-reveal>
                  Students practice problem-solving, teamwork and communication by building projects and explaining how they work.
                </p>
              </div>
            }
          >
            {ROOM.map((photo) => (
              <figure key={photo.name}>
                <div className={s.railPhoto}>
                  <img
                    src={photo.src ?? `/media/home/${photo.name}-480.webp`}
                    srcSet={photo.src ? undefined : `/media/home/${photo.name}-480.webp 480w, /media/home/${photo.name}-800.webp 800w`}
                    sizes="(max-width: 640px) 74vw, 340px"
                    width={480}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    alt={photo.alt}
                  />
                </div>
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </RoomRail>
        </div>
      </section>

      {/* ---------- Team: scroll-lit story (Radiating Hope) ---------- */}
      <section id="team" className={s.section} aria-label="Our team">
        <div className={s.story}>
          <h2>Meet the team</h2>
          <p className={s.storyBig} data-scrub>
            <ScrubWords text="We’re Adithya, Abdullah, and Bodha, three students at Stone Bridge High School. We started OpenByte after noticing how many people wanted to learn technology but didn’t always have someone nearby who could help." />
          </p>
          <p className={s.storySmall} data-reveal>
            We saw how unequal access to devices, digital skills, and patient support
            could leave people behind. We founded OpenByte to help bridge that divide:
            making technology easier to learn, safer to use, and more accessible
            to students, older adults, and families in our community.
          </p>
          <p className={s.storySmall} data-reveal>
            Our first outreach events did not go as planned. Few people showed up
            even after we handed out flyers. That experience shaped our approach:
            rather than just talk about technology, we wanted to create welcoming,
            hands-on opportunities where people could learn a skill, ask questions,
            and build something themselves.
          </p>
          <ul className={s.founders} aria-label="OpenByte team members" data-reveal-group>
            <li data-reveal-item>
              <img src="/media/team/adithya.webp" width={148} height={148} loading="lazy" decoding="async" alt="" />
              <div>
                <strong>Adithya Kandasamy</strong>
                <span>Co-founder &amp; co-president</span>
                <p>Adithya helped start OpenByte after noticing that some older adults struggled to feel confident using technology and staying safe online. He wanted people to have a welcoming place to ask questions without judgment, learn practical digital skills, and understand how to protect themselves online. For him, closing the digital divide means helping neighbors feel capable and independent with the tools they use every day.</p>
              </div>
            </li>
            <li data-reveal-item>
              <img src="/media/team/abdullah.webp" width={148} height={148} loading="lazy" decoding="async" alt="" />
              <div>
                <strong>Abdullah Ahamed</strong>
                <span>Co-founder &amp; co-president</span>
                <p>Abdullah saw that not everyone in the community had the same access to technology or the support needed to use it effectively. He brought Adithya and Bodha together to start OpenByte with the goal of making those opportunities more accessible. He believes that connecting people with resources, guidance, and hands-on learning can help more students and families participate confidently in a digital world.</p>
              </div>
            </li>
            <li data-reveal-item>
              <img src="/media/team/bodha.webp" width={148} height={148} loading="lazy" decoding="async" alt="" />
              <div>
                <strong>Bodha Achi</strong>
                <span>Co-founder &amp; co-president</span>
                <p>Bodha helped start OpenByte because he wanted more students to discover that technology is something they can create with, not just consume. He saw hands-on coding and electronics as a way for beginners to turn curiosity into real projects. His goal is to give students the encouragement and practical experience to explore ideas, solve problems, and see what they are capable of building.</p>
              </div>
            </li>
            <li data-reveal-item>
              <img src="/media/team/aarush.webp" width={148} height={148} loading="lazy" decoding="async" alt="" />
              <div>
                <strong>Aarush Katam</strong>
                <span>Officer &amp; instructor</span>
                <p>Aarush joined OpenByte to make a positive impact in his community by helping others learn valuable technology skills. He wanted to contribute to an organization where students could gain confidence through practical, approachable instruction. As an officer and instructor, he helps learners understand electronics and programming by working through hands-on activities and projects together.</p>
              </div>
            </li>
          </ul>
          <a className={s.press} href={TRIBUNE_URL} {...external} data-reveal>
            <img src="/media/home/team-founders-560.webp" width={560} height={700} loading="lazy" decoding="async"
              alt="The three OpenByte co-founders standing by their technology education display with laptop and electronics kit" />
            <span className={s.pressText}>
              <span className={s.caption}>Our three co-founders · Bulldog Tribune</span>
              <strong>OpenByte Opens Technological Pathways</strong>
              <span className={s.pressMeta}>By Saadya Bojja · October 9, 2026</span>
            </span>
            <ArrowUpRight className={s.pressArrow} size={22} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ---------- Partners: counted ledger ---------- */}
      <section id="sponsors" className={s.section} aria-labelledby="partners-title">
        <div className={s.wrap}>
          <div className={s.splitHead}>
            <h2 id="partners-title" className={s.h2} data-split>
              <Split text="Made possible by our supporters." />
            </h2>
            <p className={s.lead} data-reveal>
              We&apos;re grateful to the local businesses and STEM organizations
              helping OpenByte bring hands-on technology education to more students.
            </p>
          </div>
          <ul className={s.ledger} data-reveal-group>
            <li data-reveal-item data-draw>
              <span className={s.ledgerFigure}>11 laptops</span>
              <div className={s.ledgerName}><h3>Yondr Group</h3><span>Technology donor</span></div>
              <p>Thank you to Yondr for donating 11 laptops received December 17. The devices are being recorded and checked before distribution.</p>
              <div className={s.ledgerLinks}><a href="https://www.yondrgroup.com/" {...external}>Visit Yondr <ArrowUpRight size={16} aria-hidden="true" /></a><a href="/devices/">Device access program <ArrowRight size={16} aria-hidden="true" /></a></div>
            </li>
            <li data-reveal-item data-draw>
              <span className={s.ledgerFigure}>Tech</span>
              <div className={s.ledgerName}><h3>Vanilla Cyber</h3><span>Technology donor</span></div>
              <p>Thank you to Vanilla Cyber for supporting our community device access initiative.</p>
              <div className={s.ledgerLinks}><a href="https://vanillacyber.com/" {...external}>Visit Vanilla Cyber <ArrowUpRight size={16} aria-hidden="true" /></a></div>
            </li>
            <li data-reveal-item data-draw>
              <span className={s.ledgerFigure} data-count="3" data-suffix=" kits">3 kits</span>
              <div className={s.ledgerName}><h3>Adeept</h3><span>STEM kit sponsor</span></div>
              <p>Adeept donated <strong>three ESP32 smart-car kits</strong>, supporting hands-on robotics and electronics education.</p>
              <div className={s.ledgerLinks}>
                <a href="https://www.adeept.com/" {...external}>Visit Adeept <ArrowUpRight size={16} aria-hidden="true" /></a>
                <a href={ADEEPT_POST} {...external}>Thank-you graphic <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </li>
            <li data-reveal-item data-draw>
              <span className={s.ledgerFigure} data-count="250" data-prefix="$">$250</span>
              <div className={s.ledgerName}><h3>Ashburn Art Classes</h3><span>Community donor</span></div>
              <p>Thank you to Ashburn Art Classes for its <strong>$250 donation</strong> toward expanding accessible STEM learning in our community.</p>
              <div className={s.ledgerLinks}>
                <a href="https://ashburnartclasses.com/" {...external}>Visit Ashburn Art Classes <ArrowUpRight size={16} aria-hidden="true" /></a>
                <a href={ASHBURN_POST} {...external}>Thank-you graphic <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </li>
            <li data-reveal-item data-draw>
              <span className={s.ledgerFigure} data-count="100" data-prefix="$">$100</span>
              <div className={s.ledgerName}><h3>Robeks of Loudoun</h3><span>Local community sponsor</span></div>
              <p>Thank you to Robeks of Loudoun for its <strong>$100 donation</strong> supporting free and accessible technology education in our community.</p>
              <div className={s.ledgerLinks}>
                <a href="https://order.robeks.com/menu/ashburn" {...external}>Visit Robeks Broadlands <ArrowUpRight size={16} aria-hidden="true" /></a>
                <a href={ROBEKS_POST} {...external}>Thank-you graphic <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* ---------- Devices: one flow from ask to form (Réno panels) ---------- */}
      <section id="drives" className={s.section} aria-labelledby="drives-title">
        <div className={s.wrap}>
          <div className={s.splitHead}>
            <h2 id="drives-title" className={`${s.h2} ${s.h2Wide}`} data-split>
              <span className={s.h2Quiet}><Split text="Got a device to spare?" /></span>{" "}
              <Split text="It might be exactly what someone else needs." />
            </h2>
            <p className={s.lead} data-reveal>
              A laptop or phone sitting in a drawer can help someone learn, apply
              for a job, stay in touch, or get through an everyday task. <a href="/devices/">Need a device or want to refer a household? Visit Device Access.</a>
            </p>
          </div>

          <ol className={s.panels} data-reveal-group>
            <li className={s.panelMist} data-reveal-item>
              <a href={DEVICE_FORM_URL} {...external}>
                <span className={s.panelTop}><Laptop className={s.pictogram} size={56} weight="duotone" aria-hidden="true" /><span>01</span></span>
                <span className={s.panelBottom}>
                  <strong>Tell us what you have</strong>
                  <span>We&apos;ll let you know if it fits a current need and what to do next.</span>
                </span>
              </a>
            </li>
            <li className={s.panelTeal} data-reveal-item>
              <a href="mailto:team@openbyte-np.org?subject=Host%20a%20device%20drive">
                <span className={s.panelTop}><Package className={s.pictogram} size={56} weight="duotone" aria-hidden="true" /><span>02</span></span>
                <span className={s.panelBottom}>
                  <strong>Host a drive</strong>
                  <span>Schools, libraries, businesses, and neighbors can collect devices with us.</span>
                </span>
              </a>
            </li>
            <li className={s.panelSky} data-reveal-item>
              <a href="/donate/">
                <span className={s.panelTop}><HandHeart className={s.pictogram} size={56} weight="duotone" aria-hidden="true" /><span>03</span></span>
                <span className={s.panelBottom}>
                  <strong>Pitch in where you can</strong>
                  <span>Help with pickup, sorting, outreach, workshops, or the cost of getting devices where they need to go.</span>
                </span>
              </a>
            </li>
          </ol>

          <div id="tech-donation" className={s.formCard} data-reveal>
            <div className={s.formRow}>
              <p className={s.formText}>
                Have a laptop, tablet, phone, or another device to donate? Share
                the device details and your preferred drop-off or pickup option.
                We&apos;ll follow up to confirm the next steps before you bring or
                send anything.
              </p>
              <a className={s.btnDark} href={DEVICE_FORM_URL} {...external}>
                Open the donation form <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <details className={s.formDetails}>
              <summary>Or fill it out here</summary>
              <iframe
                src={`${DEVICE_FORM_URL}?embedded=true`}
                title="OpenByte technology donation form"
                loading="lazy"
                width="100%"
                height="900"
              >
                Loading form…
              </iframe>
              <p className={s.fine}>
                If the form does not appear, use the button above. Read our{" "}
                <a href="/privacy/">privacy policy</a> before submitting.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ---------- Donate: live tracker on photography (Radiating Hope) ---------- */}
      <section id="donate" className={s.donate} aria-labelledby="donate-title" data-grow>
        <Band src="/media/openbyte-workshops/workshop-group-wide.webp" mobileSrc="/media/openbyte-workshops/workshop-group.webp" alt="Students collaborating on a hands-on Arduino project at an OpenByte workshop" />
        <div className={s.donateShade} aria-hidden="true" />
        <div className={s.donateInner}>
          <div className={s.donateCopy}>
            <h2 id="donate-title" className={s.featureTitle} data-split>
              <Split text="Help someone get unstuck." />
            </h2>
            <p className={s.featureLead} data-reveal>
              Your donation helps us run kids&apos; workshops, sit with older adults
              as they learn, and get donated devices ready for their next home.
            </p>
            <div className={s.actions} data-reveal>
              <a className={s.btnLight} href="/donate/">
                Donate to OpenByte <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <p className={s.bandFine} data-reveal>
              OpenByte is fiscally sponsored by Hack Club, a 501(c)(3) nonprofit.
              Donations are tax-deductible.
            </p>
          </div>
          <div className={s.funding} data-rise>
            <DonationTracker />
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className={s.section} aria-labelledby="faq-title">
        <div className={`${s.wrap} ${s.faqGrid}`}>
          <div>
            <h2 id="faq-title" className={s.h2} data-split>
              <Split text="A few answers before you reach out." />
            </h2>
            <p className={s.lead} data-reveal>
              Still not sure? Email{" "}
              <a className={s.inlineLink} href="mailto:team@openbyte-np.org">team@openbyte-np.org</a>{" "}
              and tell us what you&apos;re trying to do.
            </p>
          </div>
          <div className={s.faq} data-reveal-group>
            <details data-reveal-item data-draw>
              <summary>Is OpenByte only for beginners?</summary>
              <p>No. Programs start with the person in front of us. The goal is practical progress, whether that means a first step or a new project.</p>
            </details>
            <details data-reveal-item data-draw>
              <summary>Can I give you a used device?</summary>
              <p>Yes. Fill out our <a href="#tech-donation">technology donation form</a> with details about the device. We&apos;ll follow up to confirm the next steps before you bring or send anything.</p>
            </details>
            <details data-reveal-item data-draw>
              <summary>Can my school, library, or business work with you?</summary>
              <p>Yes. We can talk about hosting a class, organizing a collection, providing space, or supporting outreach.</p>
            </details>
            <details data-reveal-item data-draw>
              <summary>Where can I see what donations are doing?</summary>
              <p>The live total and donor leaderboard above come directly from OpenByte&apos;s Hack Club Bank account.</p>
            </details>
          </div>
        </div>
      </section>

      {/* ---------- Contact (Stellar "Let's talk") + positions strip ---------- */}
      <section id="contact" className={s.contact} aria-labelledby="contact-title" data-grow>
        <Band src="/media/openbyte-workshops/workshop-overview-wide.webp" mobileSrc="/media/openbyte-workshops/workshop-overview.webp" alt="Students learning electronics with laptops and Arduino kits at an OpenByte class" />
        <div className={s.contactInner}>
          <h2 id="contact-title" className={s.contactTitle} data-split>
            <Split text="Have a question? Get in touch." />
          </h2>
          <p className={s.contactLead} data-reveal>
            For partnerships, sponsorships, volunteering, program questions,
            device donations, or general questions, reach out by email or Instagram.
          </p>
          <div className={s.actions} data-reveal>
            <a className={s.btnDark} href="mailto:team@openbyte-np.org">
              Email team@openbyte-np.org <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className={s.btnGhostOnPhoto} href="https://www.instagram.com/openbyte.nonprofit/" {...external}>
              Instagram @openbyte.nonprofit
            </a>
          </div>
        </div>
      </section>

      <div id="apply" className={s.joinStrip} data-reveal>
        <div>
          <h2 className={s.joinTitle}>Interested in joining OpenByte?</h2>
          <p>
            The volunteer and leadership application opens in a new tab. For
            students under 18, please involve a parent or guardian as appropriate.
          </p>
        </div>
        <div className={s.joinActions}>
          <a className={s.btnDark} href={POSITIONS_URL} {...external}>
            Open positions application <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className={s.fine}>You can review our <a href="/privacy/">privacy policy</a> first.</p>
        </div>
      </div>
    </>
  );
}

export function HomeFooter({ homePath = "" }: { homePath?: string }) {
  return (
    <footer className={s.footer}>
      <div className={s.footerGrid}>
        <div className={s.footerBrand}>
          <a className={s.footerLogo} href="/" aria-label="OpenByte home">
            <img
              src="/media/brand/openbyte-logo.webp"
              width={640}
              height={191}
              loading="lazy"
              decoding="async"
              alt="OpenByte — Innovate, Connect, Empower"
            />
          </a>
          <p>
            Helping kids learn, helping older adults feel confident, and getting
            good devices back into use.
          </p>
          <a className={s.footerCta} href="/donate/">
            Support OpenByte <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <nav className={s.footerCols} aria-label="Footer">
          <div>
            <p className={s.caption}>Programs</p>
            <ul>
              <li><a href={`${homePath}#programs`}>Programs</a></li>
              <li><a href="/classes/">Arduino classes</a></li>
              <li><a href="/hackathon/">OpenByte Hacks 2027</a></li>
              <li><a href="/impact/">Impact</a></li>
              <li><a href="/devices/">Device access</a></li>
            </ul>
          </div>
          <div>
            <p className={s.caption}>Organization</p>
            <ul>
              <li><a href={`${homePath}#team`}>Our team</a></li>
              <li><a href={`${homePath}#sponsors`}>Sponsors</a></li>
              <li><a href={`${homePath}#contact`}>Contact</a></li>
              <li><a href="/privacy/">Privacy</a></li>
            </ul>
          </div>
          <div>
            <p className={s.caption}>Get involved</p>
            <ul>
              <li><a href="/devices/">Request or donate a device</a></li>
              <li><a href="/donate/">Donate</a></li>
              <li><a href={`${homePath}#apply`}>OpenByte Positions</a></li>
            </ul>
          </div>
        </nav>
      </div>

      <div className={s.footerMeta}>
        <span>© 2026 OpenByte Non-Profit</span>
        <a href="mailto:team@openbyte-np.org">team@openbyte-np.org</a>
        <a href="https://www.instagram.com/openbyte.nonprofit/" {...external}>Instagram @openbyte.nonprofit</a>
        <a href="https://hackclub.com" {...external}>Fiscally sponsored by Hack Club</a>
      </div>
      <details id="photo-credits" className={s.credits}>
        <summary>Photo credits</summary>
        <p>
          Unless otherwise noted, photographs featured on this website were taken during
          OpenByte workshops, educational programs, and community activities. These images
          document our programs and participants. Some photographs illustrate our general
          teaching approach and do not represent completed senior technology assistance
          sessions or device donations.
        </p>
        <p>
          Map outlines are based on U.S. Census Bureau state boundaries (public domain).
        </p>
      </details>
    </footer>
  );
}
