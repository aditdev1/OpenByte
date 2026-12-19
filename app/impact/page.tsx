import type { Metadata } from "next";
import { IMPACT_SNAPSHOT as data } from "../../lib/impact-snapshot";
import { SiteNav } from "../../components/site-nav";
import { HomeFooter } from "../../components/home-sections";
import shell from "../page.module.css";
import s from "../hackathon/hackathon.module.css";

export const metadata: Metadata = {
  title: "Our Impact | OpenByte",
  description: "Explore OpenByte's student-led technology education programs, community partnerships and documented progress in Northern Virginia.",
  alternates: { canonical: "/impact/" },
};

const programs = [
  { status: "Completed · July 2026", title: "Brambleton Builders Lab", detail: "17 students with verified attendance explored responsible AI and web development. Students practiced turning ideas into working projects and presenting their work.", href: "/#room", link: "See workshop photos" },
  { status: "Fall 2026 program", title: "Arduino & Electronics", detail: "A six-session curriculum introducing circuits, current, resistance, programming and practical electronics projects. The fall program recorded 17 registrations.", href: "/classes/", link: "Explore the curriculum" },
  { status: "Upcoming · January 9, 2027", title: "OpenByte Hacks 2027", detail: "A free in-person hackathon for grades 7–12, with workshops, teamwork, project development and presentations. Outcomes will be reported after the event.", href: "/hackathon/", link: "Explore the event" },
  { status: "In development", title: "Community device access", detail: "Yondr donated 11 laptops received December 17. Testing and inventory reconciliation remain in progress; completed distributions will be reported separately.", href: "/devices/", link: "Explore device access" },
  { status: "In development", title: "Community digital skills", detail: "We are developing additional opportunities for young people and older adults to build practical digital skills.", href: "/#contact", link: "Partner with us" },
];

export default function Impact() {
  return (
    <div className={shell.page}>
      <a className={shell.skipLink} href="#main-content">Skip to main content</a>
      <SiteNav />
      <main id="main-content" tabIndex={-1} className={s.layout}>
        <section className={s.hero} aria-labelledby="impact-title">
          <div className={s.heroCopy}>
            <p className={s.eyebrow}>Our impact · Northern Virginia</p>
            <h1 id="impact-title">Learning by doing.</h1>
            <p className={s.lead}>Making technology more accessible, one project at a time.</p>
            <p className={s.intro}>We help learners build practical skills through coding, electronics and digital literacy. We report what has happened separately from what we are planning.</p>
            <div className={s.actions}><a className={s.primary} href="#program-results">Explore our work <span aria-hidden="true">↓</span></a><a className={s.secondary} href="/donate/">Support OpenByte</a></div>
          </div>
          <figure className={s.heroPhoto}><img src="/media/openbyte-workshops/workshop-mentoring-wide.webp" width={1280} height={720} fetchPriority="high" alt="Students collaborating on Arduino electronics projects at an OpenByte workshop" /><figcaption>Hands-on technology education at an OpenByte workshop.</figcaption></figure>
        </section>
        <section className={s.details} aria-labelledby="impact-facts">
          <h2 id="impact-facts" className={s.eyebrow}>Progress so far · {data.asOf}</h2>
          <dl className={s.facts}>
            <div><dt>Verified Brambleton attendance</dt><dd>17 students</dd></div>
            <div><dt>Estimated reach across programs</dt><dd>40+ students<small>Estimate, not a verified unique-person total</small></dd></div>
            <div><dt>Confirmed fundraising snapshot</dt><dd>$2,295.19<small>23 gifts as of November 20, 2026 · <a href="/donate/">Current progress</a></small></dd></div>
            <div><dt>Arduino registrations</dt><dd>17<small>Fall cohort · 6 curriculum sessions</small></dd></div>
            <div><dt>Hackathon student registrations</dt><dd>{data.hackathonStudentSubmissions}<small>Form submissions, not confirmed attendance</small></dd></div>
            <div><dt>Hackathon volunteer registrations</dt><dd>{data.hackathonVolunteerSubmissions}<small>Form submissions, not confirmed staffing</small></dd></div>
            <div><dt>Yondr laptops received</dt><dd>{data.yondrLaptopsReceived}<small>Not yet verified as ready for distribution</small></dd></div>
            <div><dt>Completed device distributions</dt><dd>Not yet reported<small><a href="/devices/">Device access program</a></small></dd></div>
          </dl>
          <p className={s.note}>Figures reflect dated program records and registration response counts, not unique participants across programs. Pledged funds are not treated as received.</p>
        </section>
        <section id="program-results" className={s.schedule} aria-labelledby="program-results-title">
          <header className={s.sectionHead}><p className={s.eyebrow}>Program by program</p><h2 id="program-results-title">Our work in the community.</h2><p>Hands-on learning, career exploration and practical access to technology.</p></header>
          <ol className={s.agenda}>{programs.map(p => <li key={p.title}><span>{p.status}</span><div><h3>{p.title}</h3><p>{p.detail}</p><p><a className={s.privacyLink} href={p.href}>{p.link} →</a></p></div></li>)}</ol>
        </section>
        <section className={s.closing} aria-labelledby="support-title"><div><p className={s.eyebrow}>Make the next project possible</p><h2 id="support-title">Build with us.</h2><p>Help provide materials, mentorship and opportunities for learners in our community.</p></div><div className={s.closingActions}><a className={s.primary} href="/donate/">Donate to OpenByte</a><a className={s.secondary} href="mailto:team@openbyte-np.org?subject=OpenByte%20partnership">Become a partner</a></div></section>
      </main>
      <HomeFooter homePath="/" />
    </div>
  );
}
