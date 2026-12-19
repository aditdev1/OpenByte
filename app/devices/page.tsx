import type { Metadata } from "next";
import { SiteNav } from "../../components/site-nav";
import { HomeFooter } from "../../components/home-sections";
import { DEVICE_FORM_URL, external } from "../../lib/site-content";
import { IMPACT_SNAPSHOT as data } from "../../lib/impact-snapshot";
import shell from "../page.module.css";
import s from "../hackathon/hackathon.module.css";

export const metadata: Metadata = {
  title: "Device Access | OpenByte",
  description: "Ask about donated computers, refer a household, or donate technology to OpenByte in Northern Virginia.",
  alternates: { canonical: "/devices/" },
};

const request = "mailto:team@openbyte-np.org?subject=Device%20access%20inquiry&body=Hello%20OpenByte%2C%0A%0AI%20would%20like%20to%20learn%20about%20your%20device%20access%20program.%20Please%20let%20me%20know%20the%20next%20steps.";
const referral = "mailto:team@openbyte-np.org?subject=Community%20device%20referral%20partnership&body=Hello%20OpenByte%2C%0A%0AOur%20organization%20would%20like%20to%20discuss%20referring%20households%20that%20need%20technology.";

export default function Devices() {
  return (
    <div className={shell.page}>
      <a className={shell.skipLink} href="#main-content">Skip to main content</a>
      <SiteNav />
      <main id="main-content" tabIndex={-1} className={s.layout}>
        <section className={s.hero} aria-labelledby="devices-title">
          <div className={s.heroCopy}>
            <p className={s.eyebrow}>Device access · Northern Virginia</p>
            <h1 id="devices-title">Technology for more people.</h1>
            <p className={s.lead}>A working computer can open doors to learning.</p>
            <p className={s.intro}>We're preparing donated technology for community use. If you need a device or work with households that do, get in touch so we can understand the need and coordinate next steps.</p>
            <div className={s.actions}><a href={request} className={s.primary}>Ask about a device <span aria-hidden="true">↗</span></a><a href={DEVICE_FORM_URL} className={s.secondary} {...external}>Donate a device <span aria-hidden="true">↗</span></a></div>
            <p className={s.note}>Requests are inquiries, not guaranteed allocations. Availability depends on testing, preparation and community need.</p>
          </div>
          <figure className={s.heroPhoto}><img src="/media/openbyte-workshops/workshop-mentoring-wide.webp" width={1280} height={720} alt="Students using technology during an OpenByte workshop" fetchPriority="high" /><figcaption>OpenByte hands-on technology education.</figcaption></figure>
        </section>
        <section className={s.details} aria-labelledby="device-progress">
          <h2 className={s.eyebrow} id="device-progress">Program update · {data.asOf}</h2>
          <dl className={s.facts}>
            <div><dt>Yondr laptops received</dt><dd>{data.yondrLaptopsReceived}<small>Received December 17; condition and readiness checks pending reconciliation</small></dd></div>
            <div><dt>Devices ready for distribution</dt><dd>Under review<small>Testing and inventory reconciliation in progress</small></dd></div>
            <div><dt>Completed distributions</dt><dd>Not yet reported<small>Confirmed handoffs will be reported separately.</small></dd></div>
          </dl>
        </section>
        <section className={s.experience} aria-labelledby="how-title">
          <header className={s.sectionHead}><h2 id="how-title">How to get involved.</h2></header>
          <ol className={s.phases}>
            <li><h3>Request a device</h3><p>Students, families and adults can ask about availability. A parent or guardian should contact us for minors.</p><p><a className={s.privacyLink} href={request}>Email a device inquiry →</a></p></li>
            <li><h3>Refer a household</h3><p>Schools, counselors and community nonprofits can discuss referrals and eligibility verification with our team. Please obtain consent before sharing information.</p><p><a className={s.privacyLink} href={referral}>Discuss a referral partnership →</a></p></li>
            <li><h3>Donate technology</h3><p>Businesses and individuals can tell us what equipment they have. We'll confirm whether we can accept it and arrange a handoff.</p><p><a className={s.privacyLink} href={DEVICE_FORM_URL} {...external}>Open donation form →</a></p></li>
          </ol>
        </section>
        <section className={s.schedule} aria-labelledby="process-title">
          <header className={s.sectionHead}><h2 id="process-title">From donation to a new home.</h2><p>Our planned process prioritizes device safety, privacy and equitable access.</p></header>
          <ol className={s.agenda}>
            <li><span>Collect</span><div><h3>Record equipment</h3><p>Confirm receipt and record the device type, accessories and condition.</p></div></li>
            <li><span>Prepare</span><div><h3>Test and verify</h3><p>Check functionality, data wiping, account and management locks, and charger availability.</p></div></li>
            <li><span>Match</span><div><h3>Assess need privately</h3><p>Discuss need with the household or a trusted referring organization. Only request information necessary for eligibility.</p></div></li>
            <li><span>Distribute</span><div><h3>Coordinate handoff</h3><p>Contact selected recipients privately and record completed distribution without publishing recipient details.</p></div></li>
          </ol>
        </section>
        <section className={s.closing} aria-labelledby="device-contact"><div><h2 id="device-contact">Let's connect.</h2><p>For initial inquiries, please do not email financial records, identification documents, account passwords or other sensitive information. Our team will explain any next steps privately.</p></div><div className={s.closingActions}><a className={s.primary} href={request}>Ask about a device</a><a className={s.secondary} href={referral}>Partner with us</a><a className={s.privacyLink} href="/privacy/">Privacy policy</a></div></section>
      </main>
      <HomeFooter homePath="/" />
    </div>
  );
}
