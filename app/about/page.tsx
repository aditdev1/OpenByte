import type { Metadata } from "next";
import { SiteNav } from "../../components/site-nav";
import { HomeFooter, TeamDetails } from "../../components/home-sections";
import { POSITIONS_URL, TRIBUNE_URL, ASHBURN_TODAY_URL, external } from "../../lib/site-content";
import shell from "../page.module.css";
import s from "../community.module.css";

export const metadata: Metadata = {
  title: "About OpenByte | Student-led technology education",
  description: "Meet the student leaders behind OpenByte in Ashburn, Virginia, and learn why we work to make technology education, digital literacy and device access more accessible.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  return <div className={shell.page}>
    <a className={shell.skipLink} href="#main-content">Skip to main content</a>
    <SiteNav />
    <main id="main-content" tabIndex={-1}>
      <section className={s.pageHero}><div><p className={s.eyebrow}>Our mission</p><h1>Technology should feel possible for everyone.</h1><p className={s.lead}>OpenByte is a student-led, fiscally sponsored nonprofit initiative based in Ashburn, Virginia. We help people learn, build and gain access to technology through practical community programs.</p><div className={s.actions}><a className={s.primary} href="/impact/">Our impact →</a><a className={s.secondary} href="/partners/">Partner with us</a></div></div><figure><img src="/media/home/team-founders-800.webp" width={800} height={1000} alt="OpenByte's three co-founders at their technology education display" fetchPriority="high" /><figcaption>Our co-founders at a community showcase.</figcaption></figure></section>
      <TeamDetails />
      <div className={s.wrap}>
        <section className={s.section} aria-labelledby="press-title"><p className={s.eyebrow}>In the community</p><h2 id="press-title">OpenByte in the news.</h2><div className={s.actions}><a className={s.secondary} href={TRIBUNE_URL} {...external}>Bulldog Tribune ↗</a><a className={s.secondary} href={ASHBURN_TODAY_URL} {...external}>Ashburn Today ↗</a></div></section>
        <section id="faq" className={s.section} aria-labelledby="faq-title"><h2 id="faq-title">Common questions.</h2>
          <div className={s.calendar} style={{marginTop: 24}}>
            {[
              ["Is OpenByte only for beginners?", "No. We aim to help people make practical progress at their own level."],
              ["Can I donate a used device?", "Yes. Visit our device access page to describe the device and let our team arrange the next step."],
              ["Can my school, library or business collaborate?", "Yes. We welcome conversations about hosting classes, organizing device drives, sponsorship or employee mentoring."],
              ["Where do financial donations go?", "OpenByte is fiscally sponsored by Hack Club, a 501(c)(3) nonprofit. The donation page connects you to its secure HCB checkout and shows campaign progress."],
            ].map(([q,a]) => <details key={q} className={s.card} style={{ padding: "16px 20px" }}><summary style={{cursor: "pointer", fontWeight: 600}}>{q}</summary><p className={s.lead}>{a}</p></details>)}
            <div className={s.actions}><a className={s.primary} href="/devices/">Device access</a><a className={s.secondary} href="/donate/">Donation page</a><a className={s.link} href="mailto:team@openbyte-np.org">Contact us →</a></div>
          </div>
        </section>
        <section className={`${s.section} ${s.contactBand}`} aria-labelledby="join-title"><h2 id="join-title">Join the next project.</h2><p className={s.lead}>If you want to help teach, organize or expand access to technology, explore OpenByte's volunteer and leadership opportunities.</p><div className={s.actions}><a className={s.primary} href={POSITIONS_URL} {...external}>Apply to join ↗</a><a className={s.secondary} href="/privacy/">Privacy policy</a></div></section>
      </div>
    </main>
    <HomeFooter homePath="/" />
  </div>;
}
