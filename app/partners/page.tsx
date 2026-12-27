import type { Metadata } from "next";
import { SiteNav } from "../../components/site-nav";
import { HomeFooter, SponsorDetails } from "../../components/home-sections";
import { CommunitySupporters } from "../../components/community-supporters";
import { PartnerInquiry } from "../../components/partner-inquiry";
import shell from "../page.module.css";
import s from "../community.module.css";

export const metadata: Metadata = {
  title: "Partner with OpenByte | Corporate & Community Sponsorship",
  description: "Support student-led technology education in Northern Virginia through program sponsorship, device donations, mentorship or community hosting.",
  alternates: { canonical: "/partners/" },
};
const opportunities = [
  { title: "Fund a program", body: "Help cover the cost of hardware, learning materials, events and accessible programming." },
  { title: "Donate technology", body: "Provide laptops, electronics kits, useful equipment or event merchandise that matches current program needs." },
  { title: "Share expertise", body: "Employees and community professionals can explore mentoring, judging, volunteering or career talks with students." },
  { title: "Host a community program", body: "Schools, libraries and community organizations can work with us to arrange a technology workshop or device drive." },
];
export default function Partners() {
  return <div className={shell.page}>
    <a className={shell.skipLink} href="#main-content">Skip to main content</a><SiteNav />
    <main id="main-content" tabIndex={-1}>
      <section className={s.pageHero}><div><p className={s.eyebrow}>Corporate &amp; community partnerships</p><h1>Give technology a bigger impact.</h1><p className={s.lead}>Partner with OpenByte to make hands-on STEM education, digital skills and practical device access possible for more people in Northern Virginia.</p><div className={s.actions}><a className={s.primary} href="#inquiry">Become a partner →</a><a className={s.secondary} href="/impact/">View our impact</a></div></div><figure><img src="/media/openbyte-workshops/workshop-mentoring-wide.webp" width={1280} height={720} alt="Learners and mentors working with Arduino electronics at an OpenByte workshop" fetchPriority="high" /><figcaption>Technology education in action at OpenByte.</figcaption></figure></section>
      <div className={s.wrap}>
        <section className={s.section} aria-labelledby="ways-title"><div className={s.head}><div><p className={s.eyebrow}>Ways to collaborate</p><h2 id="ways-title">Support the work that matters to you.</h2></div></div><ul className={s.cards} style={{gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))"}}>{opportunities.map(x => <li className={s.card} key={x.title}><div className={s.cardBody}><h3>{x.title}</h3><p>{x.body}</p><a className={s.link} href="#inquiry">Get in touch →</a></div></li>)}</ul></section>
        <section className={`${s.section} ${s.feature}`} aria-labelledby="yondr-story"><div><p className={s.eyebrow}>Partner spotlight</p><h2 id="yondr-story">Yondr Group.</h2><p className={s.lead}>Yondr provided 11 laptops, which OpenByte received on December 17, 2026. Inventory and testing are underway before distribution. Yondr also provided merchandise for the upcoming OpenByte Hacks participant giveaways and raffles.</p><div className={s.actions}><a className={s.primary} href="/hackathon/#yondr-raffles">See the merchandise →</a><a className={s.secondary} href="/devices/">Device access program</a></div></div><figure><img src="/media/yondr/merchandise.webp" width={1100} height={825} alt="Yondr merchandise donated to OpenByte, including a tote bag and laptop sleeve" loading="lazy" /><figcaption>Actual merchandise supplied by Yondr.</figcaption></figure></section>
        <section className={s.section} aria-labelledby="supporters"><div className={s.head}><div><h2 id="supporters">Our supporters.</h2><p className={s.lead}>Thank you to the organizations helping OpenByte expand access to technology.</p></div></div><CommunitySupporters /></section>
      </div>
      <SponsorDetails />
      <div className={s.wrap}><section className={s.section} id="inquiry" aria-labelledby="inquiry-title"><div className={s.feature}><div><p className={s.eyebrow}>Let's collaborate</p><h2 id="inquiry-title">Tell us how you'd like to help.</h2><p className={s.lead}>Our team can discuss program needs and next steps. OpenByte is fiscally sponsored by Hack Club, a 501(c)(3) nonprofit.</p><a className={s.link} href="mailto:team@openbyte-np.org">team@openbyte-np.org</a></div><PartnerInquiry /></div></section></div>
    </main><HomeFooter homePath="/" />
  </div>;
}
