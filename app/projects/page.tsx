import type { Metadata } from "next";
import { SiteNav } from "../../components/site-nav";
import { HomeFooter } from "../../components/home-sections";
import { LessonPreview } from "../../components/lesson-preview";
import shell from "../page.module.css";
import s from "../community.module.css";

export const metadata: Metadata = {
  title: "Student projects & learning resources | OpenByte",
  description: "Explore real OpenByte workshop photographs, student website presentations, Arduino curriculum projects, and free learning resources.",
  alternates: { canonical: "/projects/" },
};

const learning = [
  { title: "Blink an LED", detail: "Write your first Arduino sketch and observe how changing code affects an LED." },
  { title: "Measure distance", detail: "Use an ultrasonic sensor to explore input, measurement and conditional code." },
  { title: "Build a four-note piano", detail: "Connect buttons to a buzzer and use code to generate notes." },
  { title: "Reaction timer", detail: "Measure how quickly a button is pressed after a signal." },
];
export default function Projects() {
  return <div className={shell.page}>
    <a className={shell.skipLink} href="#main-content">Skip to main content</a><SiteNav />
    <main id="main-content" tabIndex={-1}>
      <section className={s.pageHero}><div><p className={s.eyebrow}>Student projects</p><h1>Learn by making something real.</h1><p className={s.lead}>Explore the work documented in OpenByte's previous workshops, along with activities from our fall Arduino curriculum. These photos show real learning, not stock imagery.</p><div className={s.actions}><a className={s.primary} href="#gallery">Explore the gallery ↓</a><a className={s.secondary} href="#resources">Learning resources</a></div></div><figure><img src="/media/student-project-1200.webp" width={1200} height={900} alt="Students demonstrating a website they created, with code projected beside it" fetchPriority="high" /><figcaption>Student website presentations at a previous workshop.</figcaption></figure></section>
      <div className={s.wrap}>
        <section id="gallery" className={s.section} aria-labelledby="gallery-title"><div className={s.head}><div><p className={s.eyebrow}>Real workshop photographs</p><h2 id="gallery-title">From idea to demonstration.</h2></div></div><div className={s.gallery}>
          <figure><img src="/media/home/room-website-800.webp" width={800} height={1000} alt="Students demonstrating an interactive website" loading="lazy" /><figcaption><strong>Website demonstration</strong>Students present a website they built.</figcaption></figure>
          <figure><img src="/media/openbyte-workshops/workshop-arduino-build.webp" width={640} height={853} alt="A learner wiring a breadboard next to an Arduino" loading="lazy" /><figcaption><strong>Circuit building</strong>Connecting components and testing a circuit during the fall program.</figcaption></figure>
          <figure><img src="/media/openbyte-workshops/workshop-coding.webp" width={640} height={853} alt="A learner writing code in the Arduino IDE" loading="lazy" /><figcaption><strong>Programming hardware</strong>Learning how code controls a physical device.</figcaption></figure>
        </div></section>
        <section className={s.section} id="curriculum" aria-labelledby="curriculum-title"><div className={s.head}><div><p className={s.eyebrow}>Fall Arduino curriculum</p><h2 id="curriculum-title">Projects to explore.</h2><p className={s.lead}>These are learning activities from the course, not claims that every registered student completed every project.</p></div></div>
          <ul className={s.cards} style={{gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))"}}>{learning.map(x => <li className={s.card} key={x.title}><div className={s.cardBody}><h3>{x.title}</h3><p>{x.detail}</p><a className={s.link} href="/classes/#projects">View course projects →</a></div></li>)}</ul>
        </section>
        <section id="resources" className={`${s.section} ${s.feature}`} aria-labelledby="resource-title"><div><p className={s.eyebrow}>Try it yourself</p><h2 id="resource-title">See how changing code changes a circuit.</h2><p className={s.lead}>Experiment with OpenByte's interactive Blink sketch or learn more about the Arduino and electronics curriculum.</p><div className={s.actions}><a className={s.primary} href="/classes/#projects">Arduino project guide →</a><a className={s.secondary} href="/play/">Explore ByteDepth</a></div></div><div style={{minWidth:0}}><LessonPreview /></div></section>
        <section className={`${s.section} ${s.contactBand}`}><h2>Build your next idea with us.</h2><p className={s.lead}>See upcoming programs and dates, including OpenByte Hacks 2027.</p><div className={s.actions}><a className={s.primary} href="/events/">Upcoming events →</a></div></section>
      </div>
    </main><HomeFooter homePath="/" />
  </div>;
}
