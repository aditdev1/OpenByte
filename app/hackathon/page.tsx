import type { Metadata, Viewport } from "next";
import { SiteNav } from "../../components/site-nav";
import { HomeFooter } from "../../components/home-sections";
import { HACKATHON as event } from "../../lib/hackathon";
import shell from "../page.module.css";
import s from "./hackathon.module.css";

const title = "OpenByte Hacks 2027 | Free Student Hackathon";
const description = "Join OpenByte on January 9, 2027, at Stone Bridge High School in Ashburn, Virginia for a free, beginner-friendly hackathon for grades 7–12.";
const image = "/media/openbyte-workshops/workshop-mentoring-wide.webp";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/hackathon/" },
  openGraph: { title, description, url: "/hackathon/", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
export const viewport: Viewport = { themeColor: "#fafaf8" };

const phases = [
  { number: "01", title: "Learn something new.", description: "Get started with beginner-friendly workshops and ask questions as you explore your idea." },
  { number: "02", title: "Build your project.", description: "Create a website, app, game, or another technology project. Work on your own or with up to two teammates." },
  { number: "03", title: "Share what you made.", description: "Present your project to judges, celebrate what you learned, and compete for prizes in your division." },
];

const questions = [
  { question: "Do I need coding experience?", answer: "No. Complete beginners are welcome, and we plan to offer beginner-friendly workshops. Students with more experience can also participate." },
  { question: "Who can participate?", answer: "Students in grades 7–12. We have separate middle school (grades 7–8) and high school (grades 9–12) competition divisions." },
  { question: "Do I need a team before registering?", answer: "No. Everyone registers individually. You can work alone or form a team of up to three students on the day of the event. Projects will be submitted through Devpost, with instructions provided before the event." },
  { question: "What if I don't have a laptop?", answer: "You can still register. Tell us on the registration form if you need a laptop, and our team will follow up about equipment availability." },
  { question: "Does registration guarantee a spot?", answer: "No. Space is limited. A parent or guardian should complete the student form, and our team will confirm participation and send additional details by email." },
  { question: "What about photos and accommodations?", answer: "A separate media consent form will be provided before the event. You can also request a private follow-up about accessibility or dietary accommodations on the registration form." },
];

export default function Hackathon() {
  return (
    <div className={shell.page}>
      <a className={shell.skipLink} href="#main-content">Skip to main content</a>
      <SiteNav />
      <main id="main-content" tabIndex={-1} className={s.layout}>
        <section className={s.hero} aria-labelledby="hackathon-title">
          <div className={s.heroCopy}>
            <p className={s.eyebrow}><span aria-hidden="true" className={s.dot} /> January 9, 2027 · Ashburn, VA</p>
            <h1 id="hackathon-title">OpenByte<br />Hacks 2027.</h1>
            <p className={s.lead}>Your idea. One day to build it.</p>
            <p className={s.intro}>A free, beginner-friendly hackathon where middle and high school students learn, build real projects, and compete for prizes. No coding experience needed.</p>
            <div className={s.actions}>
              <a className={s.primary} href={event.studentUrl}>Student registration <span aria-hidden="true">↗</span></a>
              <a className={s.secondary} href="#event-details">Event details <span aria-hidden="true">↓</span></a>
            </div>
            <p className={s.note}>Space is limited. Registration is confirmed by email.</p>
          </div>
          <figure className={s.heroPhoto}>
            <img src="/media/openbyte-workshops/workshop-mentoring-wide.webp"
              width={1280} height={720} fetchPriority="high" decoding="async"
              alt="Students collaborating on electronics projects during a previous OpenByte workshop" />
            <figcaption>Hands-on learning at a previous OpenByte workshop.</figcaption>
          </figure>
        </section>

        <section id="event-details" className={s.details} aria-labelledby="details-title">
          <h2 id="details-title" className={s.eyebrow}>At a glance</h2>
          <dl className={s.facts}>
            <div><dt>Date</dt><dd><time dateTime={event.isoDate}>{event.date}</time></dd></div>
            <div><dt>Event hours</dt><dd>{event.time}</dd></div>
            <div><dt>Location</dt><dd>{event.venue}<small>{event.city}</small></dd></div>
            <div><dt>Eligibility</dt><dd>{event.grades}</dd></div>
            <div><dt>Cost</dt><dd>Free</dd></div>
            <div><dt>Team size</dt><dd>{event.teamSize}</dd></div>
          </dl>
        </section>

        <section className={s.experience} aria-labelledby="experience-title">
          <header className={s.sectionHead}>
            <p className={s.eyebrow}>What to expect</p>
            <h2 id="experience-title">From first idea to final demo.</h2>
            <p>Bring your curiosity, find a challenge you care about, and create something of your own.</p>
          </header>
          <ol className={s.phases}>
            {phases.map(phase => <li key={phase.number}>
              <span className={s.number}>{phase.number}</span>
              <h3>{phase.title}</h3>
              <p>{phase.description}</p>
            </li>)}
          </ol>
          <p className={s.note}>Final workshop and judging times will be shared before the event.</p>
        </section>

        <section className={s.divisionSection} aria-labelledby="division-title">
          <div className={s.divisionIntro}>
            <p className={s.eyebrow}>Competition &amp; prizes</p>
            <h2 id="division-title">Two divisions.<br />Room for every skill level.</h2>
            <p>Students compete in their own grade-level division. Bring a project you're proud to present.</p>
          </div>
          <div className={s.divisions}>
            <article><span>Middle school</span><h3>Grades 7–8</h3><p>Explore new skills and share a project of your own.</p></article>
            <article><span>High school</span><h3>Grades 9–12</h3><p>Turn an idea into a working project and present it to judges.</p></article>
          </div>
          <p className={s.divisionNote}>Prizes and judging details will be announced before the event.</p>
        </section>

        <section className={s.faq} aria-labelledby="faq-title">
          <div className={s.sectionHead}><p className={s.eyebrow}>For students &amp; parents</p><h2 id="faq-title">Good to know.</h2><p>Questions about the day? <a href={event.contact}>Email our team.</a></p></div>
          <div className={s.faqList}>
            {questions.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
          </div>
        </section>

        <section className={s.closing} aria-labelledby="register-title">
          <div><p className={s.eyebrow}>January 9 · Stone Bridge High School</p><h2 id="register-title">Ready to build?</h2><p>Register individually, even if you plan to compete with friends. A parent or guardian should complete the student form.</p></div>
          <div className={s.closingActions}>
            <a className={s.primary} href={event.studentUrl}>Register as a student <span aria-hidden="true">↗</span></a>
            <a className={s.secondary} href={event.volunteerUrl}>Volunteer registration <span aria-hidden="true">↗</span></a>
            <a className={s.privacyLink} href="/privacy/">OpenByte privacy policy</a>
          </div>
        </section>
      </main>
      <HomeFooter homePath="/" />
    </div>
  );
}
