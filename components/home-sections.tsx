import { Fragment } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { TRIBUNE_URL, external } from "../lib/site-content";
import s from "../app/home.module.css";
export { HomeCompact as HomeSections } from "./home-compact";

const ADEEPT_POST =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_3K77yucLkXD8gM0VHqAnyMSm9U2/6e40843b-289a-4a70-a0dc-28649b02cbb3.png";
const ASHBURN_POST =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_3K77yucLkXD8gM0VHqAnyMSm9U2/37a2de9b-6d01-427a-a2d6-c50f8b85f2d1.png";
const ROBEKS_POST = "https://www.canva.com/design/DAHZzstU38Y/SwgYxNDxCYcTTIwcrSMyNg/view";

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

export function TeamDetails() {
  return (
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
  );
}

export function SponsorDetails() {
  return (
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
              <li><a href="/projects/">Project gallery</a></li>
              <li><a href="/events/">Events</a></li>
              <li><a href="/play/">Play</a></li>
              <li><a href="/devices/">Device access</a></li>
            </ul>
          </div>
          <div>
            <p className={s.caption}>Organization</p>
            <ul>
              <li><a href="/about/">Our team</a></li>
              <li><a href="/partners/">Partners &amp; sponsors</a></li>
              <li><a href={`${homePath}#contact`}>Contact</a></li>
              <li><a href="/privacy/">Privacy</a></li>
            </ul>
          </div>
          <div>
            <p className={s.caption}>Get involved</p>
            <ul>
              <li><a href="/devices/">Request or donate a device</a></li>
              <li><a href="/donate/">Donate</a></li>
              <li><a href="/partners/#inquiry">Become a partner</a></li>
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
          Yondr merchandise photos come from OpenByte’s December 22, 2026 raffle-prize announcement.
        </p>
      </details>
    </footer>
  );
}
