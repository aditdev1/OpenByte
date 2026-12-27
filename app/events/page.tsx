import type { Metadata } from "next";
import { SiteNav } from "../../components/site-nav";
import { HomeFooter } from "../../components/home-sections";
import { HACKATHON } from "../../lib/hackathon";
import { CLASS_INQUIRY_URL } from "../../lib/site-content";
import shell from "../page.module.css";
import s from "../community.module.css";

export const metadata: Metadata = {
  title: "Events & programs | OpenByte",
  description: "See upcoming OpenByte events, hackathon registration details and ways to ask about future community technology programs.",
  alternates: { canonical: "/events/" },
};
export default function Events() {
  return <div className={shell.page}>
    <a className={shell.skipLink} href="#main-content">Skip to main content</a><SiteNav />
    <main id="main-content" tabIndex={-1} className={s.wrap}>
      <section className={s.section}><p className={s.eyebrow}>Programs &amp; events</p><h1 style={{fontSize:"clamp(44px,7vw,90px)"}}>Find your next opportunity.</h1><p className={s.lead}>Confirmed event dates and ways to express interest in our next programs. Additional dates will be shared when finalized.</p></section>
      <section className={s.section} aria-labelledby="calendar-title"><div className={s.head}><div><h2 id="calendar-title">Upcoming calendar.</h2></div></div>
        <div className={s.calendar}>
          <article><time className={s.dateBlock} dateTime="2027-01-04"><strong>Jan 4</strong>2027</time><div><h3>Hackathon registration deadline</h3><p>11:59 PM Eastern · Student registration closes.</p></div><a className={s.link} href="/hackathon/">Details →</a></article>
          <article><time className={s.dateBlock} dateTime={HACKATHON.isoDate}><strong>Jan 9</strong>2027</time><div><h3>{HACKATHON.name}</h3><p>{HACKATHON.time} · {HACKATHON.venue} · Free · {HACKATHON.grades}</p></div><a className={s.link} href="/hackathon/">Event and registration →</a></article>
          <article><span className={s.dateBlock}><strong>TBA</strong>Next cohort</span><div><h3>Arduino &amp; electronics classes</h3><p>Ask about future class dates and available formats.</p></div><a className={s.link} href={CLASS_INQUIRY_URL}>Ask about classes →</a></article>
          <article><span className={s.dateBlock}><strong>TBA</strong>Planning</span><div><h3>Community digital skills &amp; device access</h3><p>Interested organizations can contact us about hosting or supporting future programs.</p></div><a className={s.link} href="/partners/#inquiry">Partner with us →</a></article>
        </div>
      </section>
      <section className={s.section} aria-labelledby="previous-title"><h2 id="previous-title">What we've done.</h2><p className={s.lead}>Explore our workshop photos, project examples and dated impact figures from past programs.</p><div className={s.actions}><a className={s.primary} href="/projects/">Project gallery →</a><a className={s.secondary} href="/impact/">Impact dashboard</a></div></section>
    </main><HomeFooter homePath="/" />
  </div>;
}
