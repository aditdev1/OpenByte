import { ArrowRight } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { Circuitry } from "@phosphor-icons/react/dist/ssr/Circuitry";
import { HandHeart } from "@phosphor-icons/react/dist/ssr/HandHeart";
import { Laptop } from "@phosphor-icons/react/dist/ssr/Laptop";
import { CampaignAmount } from "./campaign-amount";
import { CommunitySupporters } from "./community-supporters";
import { IMPACT_SNAPSHOT as data } from "../lib/impact-snapshot";
import { ASHBURN_TODAY_URL, POSITIONS_URL, DEVICE_FORM_URL, external } from "../lib/site-content";
import s from "../app/community.module.css";

export function HomeCompact() {
  return (
    <div className={s.wrap}>
      <section id="progress" className={`${s.section} ${s.metricBand}`} aria-labelledby="progress-title">
        <div className={s.head}><div><p className={s.eyebrow}>Our impact</p><h2 id="progress-title">Technology made more accessible.</h2></div><a className={s.link} href="/impact/">Explore the impact dashboard <ArrowRight size={18} aria-hidden="true" /></a></div>
        <dl className={s.metricGrid}>
          <div className={s.metric}><dt>Verified workshop attendance</dt><dd>17<span className={s.detail}>Brambleton Builders Lab, July 2026</span></dd></div>
          <CampaignAmount />
          <div className={s.metric}><dt>Laptops received from Yondr</dt><dd>{data.yondrLaptopsReceived}<span className={s.detail}>Received Dec. 17; preparing for distribution</span></dd></div>
        </dl>
      </section>

      <section id="programs" className={s.section} aria-labelledby="programs-title">
        <div id="program-shortcuts" className={s.anchor}>
          <div className={s.head}><div><p className={s.eyebrow}>Our programs</p><h2 id="programs-title">Learn. Build. Connect.</h2><p className={s.lead}>Practical technology education and support for our community, led by students.</p></div><a className={s.link} href="/events/">Program and event calendar <ArrowRight size={18} aria-hidden="true" /></a></div>
          <ul className={s.cards}>
            <li id="arduino" className={s.card}><div className={s.cardBody}><Circuitry size={28} color="#087a9e" aria-hidden="true"/><h3>Coding &amp; electronics</h3><p>Explore Arduino, web development and creative projects in beginner-friendly classes.</p><a className={s.link} href="/classes/">Explore classes <ArrowRight size={18} aria-hidden="true" /></a></div></li>
            <li className={s.card}><div className={s.cardBody}><HandHeart size={28} color="#087a9e" aria-hidden="true"/><h3>Everyday digital skills</h3><p>Building opportunities for older adults and community members to feel more confident with technology, online safety and daily tasks.</p><a className={s.link} href="mailto:team@openbyte-np.org?subject=Digital%20skills%20inquiry">Ask about digital skills <ArrowRight size={18} aria-hidden="true" /></a></div></li>
            <li id="drives" className={s.card}><div className={s.cardBody}><Laptop size={28} color="#087a9e" aria-hidden="true"/><h3>Technology access</h3><p>Give useful laptops and other devices another life. Learn how to donate or request technology.</p><a id="tech-donation" className={s.link} href="/devices/">Explore device access <ArrowRight size={18} aria-hidden="true" /></a></div></li>
          </ul>
        </div>
      </section>

      <section className={`${s.section} ${s.feature}`} aria-labelledby="upcoming-title">
        <div className={s.featureCopy}><span className={s.tag}>Upcoming · January 9</span><h2 id="upcoming-title" style={{marginTop: 14}}>Yondr is bringing more to OpenByte Hacks.</h2><p className={s.lead}>Thanks to Yondr Group, we have branded merchandise for participant giveaways and planned raffles, from lanyards and notebooks to speakers and laptop accessories.</p><p className={s.eventLine}>Free entry · Grades 7–12 · Stone Bridge High School</p><div className={s.actions}><a className={s.primary} href="/hackathon/#yondr-raffles">See merchandise and prizes <ArrowRight size={18} aria-hidden="true" /></a><a className={s.secondary} href="/hackathon/">Event details</a></div></div>
        <figure><img src="/media/yondr/merchandise.webp" width={1100} height={825} loading="lazy" decoding="async" alt="Yondr tote bag, lanyard, notebook, speaker, and laptop sleeve arranged together" /><figcaption>Merchandise received from Yondr for the January hackathon.</figcaption></figure>
      </section>

      <section id="room" className={`${s.section} ${s.feature}`} aria-labelledby="projects-title">
        <figure><img src="/media/student-project-1200.webp" width={1200} height={900} loading="lazy" alt="Students present a website at an OpenByte workshop" /><figcaption>Students presenting their work at an actual OpenByte workshop.</figcaption></figure>
        <div className={s.featureCopy}><p className={s.eyebrow}>Made by learners</p><h2 id="projects-title">See what hands-on learning looks like.</h2><p className={s.lead}>From a first website to circuits that respond to code, explore student work and the projects used to teach practical skills.</p><div className={s.actions}><a className={s.primary} href="/projects/">View project gallery <ArrowRight size={18} aria-hidden="true" /></a><a className={s.secondary} href="/classes/#projects">Try an Arduino project</a></div></div>
      </section>

      <section id="sponsors" className={s.section} aria-labelledby="sponsors-title">
        <div className={s.head}><div><p className={s.eyebrow}>Our supporters</p><h2 id="sponsors-title">Made possible together.</h2><p className={s.lead}>Local businesses, technology organizations and our fiscal sponsor help make this work possible.</p></div><a className={s.link} href="/partners/">Meet our partners <ArrowRight size={18} aria-hidden="true" /></a></div>
        <CommunitySupporters />
        <div className={s.actions}><a className={s.primary} href="/partners/#inquiry">Become a partner <ArrowUpRight size={18} aria-hidden="true" /></a><a className={s.link} href={ASHBURN_TODAY_URL} {...external}>Read our coverage in Ashburn Today ↗</a></div>
      </section>

      <section id="team" className={`${s.section} ${s.feature}`} aria-labelledby="team-title">
        <div><p className={s.eyebrow}>Student-led in Ashburn, Virginia</p><h2 id="team-title">Built by students, for our community.</h2><p className={s.lead}>Meet OpenByte's co-founders and instructors and learn why we started this work.</p><a className={s.link} href="/about/">Meet the team <ArrowRight size={18} aria-hidden="true"/></a></div>
        <figure><img src="/media/home/team-founders-800.webp" width={800} height={1000} loading="lazy" alt="OpenByte's three co-founders at their community technology display" /></figure>
      </section>

      <section id="contact" className={`${s.section} ${s.contactBand}`} aria-labelledby="contact-title">
        <div id="donate" className={s.anchor}><p className={s.eyebrow}>Get involved</p><h2 id="contact-title">Help create the next opportunity.</h2><p className={s.lead}>Donate, give a device, volunteer, or partner with us to support accessible technology education.</p></div>
        <div className={s.actions}><a className={s.primary} href="/donate/">Donate to OpenByte <ArrowRight size={18} aria-hidden="true"/></a><a className={s.secondary} href={DEVICE_FORM_URL} {...external}>Give a device ↗</a><a id="apply" className={s.secondary} href={POSITIONS_URL} {...external}>Join the team ↗</a><a className={s.link} href="mailto:team@openbyte-np.org">Email us</a></div>
        <p id="faq" className={s.lead}>Questions? <a href="/about/#faq">See common questions</a> or <a href="mailto:team@openbyte-np.org">contact our team</a>. OpenByte is fiscally sponsored by Hack Club, a 501(c)(3) nonprofit.</p>
      </section>
    </div>
  );
}
