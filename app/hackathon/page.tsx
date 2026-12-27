import type { Metadata, Viewport } from "next";
import { YondrGallery } from "../../components/yondr-gallery";
import { RegistrationCountdown } from "../../components/registration-countdown";
import { SiteNav } from "../../components/site-nav";
import { HomeFooter } from "../../components/home-sections";
import { HACKATHON as event } from "../../lib/hackathon";
import { IMPACT_SNAPSHOT as data } from "../../lib/impact-snapshot";
import { ASHBURN_TODAY_URL } from "../../lib/site-content";
import shell from "../page.module.css";
import s from "./hackathon.module.css";

const title = "OpenByte Hacks 2027 | Free Student Hackathon";
const description = "Join OpenByte on January 9, 2027, at Stone Bridge High School in Ashburn, Virginia for a free hackathon for grades 7–12 with project mentorship, awards and sponsored platform credits.";
const image = "/media/openbyte-workshops/workshop-coding.webp";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/hackathon/" },
  openGraph: { title, description, url: "/hackathon/", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
export const viewport: Viewport = { themeColor: "#fafaf8" };

const phases = [
  { number: "01", title: "Learn something new.", description: "Get started with a project idea and ask for help as you learn and build." },
  { number: "02", title: "Build your project.", description: "Create a website, app, game, or another technology project. Work on your own or with up to two teammates." },
  { number: "03", title: "Share what you made.", description: "Present your project to judges, celebrate what you learned, and compete for prizes in your division." },
];

const questions = [
  { question: "When is the registration deadline?", answer: "Student registration closes January 4, 2027 at 11:59 PM Eastern Time. Contact us if you have questions about availability after the deadline." },
  { question: "What should I bring?", answer: "Bring your laptop and charger if you have them. If you need a device, indicate that in the registration form. Additional arrival instructions will be shared before the event." },
  { question: "Can I invite a friend?", answer: "Yes! Send them this page. Every student must register individually, and teams can be formed on the event day." },
  { question: "Do I need coding experience?", answer: "No. Complete beginners are welcome, and participants can ask for guidance as they build. Students with more experience can also participate." },
  { question: "Who can participate?", answer: "Students in grades 7–12. We have separate middle school (grades 7–8) and high school (grades 9–12) competition divisions." },
  { question: "Do I need a team before registering?", answer: "No. Everyone registers individually. You can work alone or form a team of up to three students on the day of the event. Projects will be submitted through Devpost, with instructions provided before the event." },
  { question: "What if I don't have a laptop?", answer: "You can still register. Tell us on the registration form if you need a laptop, and our team will follow up about equipment availability." },
  { question: "Does registration guarantee a spot?", answer: "No. Space is limited. A parent or guardian should complete the student form, and our team will confirm participation and send additional details by email." },
  { question: "Is this an online event?", answer: "The hackathon on January 9 is in person at Stone Bridge High School. Any optional preparation resources will be shared separately." },
  { question: "What can I build?", answer: "Create an app, game, website or another technology project. You can start with a simple idea, work independently or with friends, and learn as you go." },
  { question: "What about photos and accommodations?", answer: "A separate media consent form is being shared before the event. You can also request a private follow-up about accessibility or dietary accommodations on the registration form." },
];

export default function Hackathon() {
  return (
    <div className={`${shell.page} ${s.eventPage}`}>
      <a className={shell.skipLink} href="#main-content">Skip to main content</a>
      <SiteNav />
      <main id="main-content" tabIndex={-1} className={s.layout}>
        <section className={s.hero} aria-labelledby="hackathon-title">
          <div className={s.heroCopy}>
            <p className={s.eyebrow}><span aria-hidden="true" className={s.dot} /> January 9, 2027 · Ashburn, VA</p>
            <h1 id="hackathon-title">OpenByte<br />Hacks 2027.</h1>
            <p className={s.lead}>Your idea. One day to build it.</p>
            <p className={s.intro}>Make a game, app or website with friends, get guidance as you build, and compete for prizes. No coding experience needed.</p>
            <div className={s.actions}>
              <a className={s.primary} href={event.studentUrl} target="_blank" rel="noopener noreferrer">Student registration <span aria-hidden="true">↗</span></a>
              <a className={s.secondary} href="#prizes">Explore prizes <span aria-hidden="true">↓</span></a>
            </div>
            <ul className={s.heroHighlights} aria-label="Event highlights"><li>Free entry</li><li>Grades 7–12</li><li>Teams of 1–3</li><li>In person</li></ul>
            <p className={s.note}><a className={s.privacyLink} href={event.volunteerUrl} target="_blank" rel="noopener noreferrer">Want to volunteer? Register here →</a></p>
            <p className={s.note}>A parent or guardian should complete the registration form. Space is limited; confirmation is sent by email. Registration forms open in a new tab.</p>
          </div>
          <figure className={s.heroPhoto}>
            <img src="/media/openbyte-workshops/workshop-coding.webp"
              width={640} height={853} fetchPriority="high" decoding="async"
              alt="A student programming an Arduino project on a laptop at a previous OpenByte workshop" />
            <figcaption>Writing code at a previous OpenByte workshop.</figcaption>
          </figure>
        </section>

        <RegistrationCountdown />
        <aside className={s.pressMention} aria-label="Local news coverage">
          <div><p className={s.eyebrow}>In the news · December 10, 2026</p><strong>Featured in Ashburn Today</strong><p>Local news coverage of OpenByte Hacks 2027, including the event, prizes and our previous workshops.</p></div>
          <a className={s.secondary} href={ASHBURN_TODAY_URL} target="_blank" rel="noopener noreferrer">Read the article <span aria-hidden="true">↗</span></a>
        </aside>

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

        <aside className={s.announcement} aria-label="Registration progress">
          <div className={s.announcementCopy}><strong>{data.hackathonStudentSubmissions} student registration submissions</strong><span className={s.announcementDetail}>As of {data.asOf} · Not confirmed attendance</span></div>
          <a className={s.announcementLink} href="mailto:?subject=Join%20me%20at%20OpenByte%20Hacks&body=Check%20out%20this%20free%20student%20hackathon%20on%20January%209%3A%20https%3A%2F%2Fopenbyte-np.org%2Fhackathon%2F">Email this event to a friend <span aria-hidden="true">↗</span></a>
        </aside>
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
          <p className={s.note}>Final mentoring and judging times will be shared before the event.</p>
        </section>

        <section id="prizes" className={s.divisionSection} aria-labelledby="division-title">
          <div className={s.divisionIntro}>
            <p className={s.eyebrow}>Competition &amp; prizes</p>
            <h2 id="division-title">Two divisions.<br />Room for every skill level.</h2>
            <p>Students compete in their own grade-level division. Bring a project you're proud to present.</p>
          </div>
          <div className={s.divisions}>
            <article>
              <span>Grades 9–12</span><h3>High school</h3>
              <figure className={s.prizePhoto}><img src="/media/hackathon-prizes/switch-lite.webp" width={700} height={306} loading="lazy" decoding="async" alt="Turquoise Nintendo Switch Lite product preview from the OpenByte prize flyer" /></figure>
              <ol className={s.prizeList}>
                <li><span>1st place</span><strong>Nintendo Switch Lite</strong></li>
                <li><span>2nd place</span><strong>Acer Nitro gaming monitor</strong></li>
                <li><span>3rd place</span><strong>AULA F75 mechanical keyboard</strong></li>
              </ol>
            </article>
            <article>
              <span>Grades 7–8</span><h3>Middle school</h3>
              <figure className={s.prizePhoto}><img src="/media/hackathon-prizes/sphero-mini.webp" width={504} height={700} loading="lazy" decoding="async" alt="Sphero Mini Activity Kit product preview from the OpenByte prize flyer" /></figure>
              <ol className={s.prizeList}>
                <li><span>1st place</span><strong>Sphero Mini Activity Kit</strong></li>
                <li><span>2nd place</span><strong>JBL Clip 5</strong></li>
                <li><span>3rd place</span><strong>LEGO Technic set</strong></li>
              </ol>
            </article>
          </div>
          <div className={s.divisionNote}><strong>More ways to win.</strong><p>Planned special awards include a Raspberry Pi starter kit for Most Innovative Project and an Anker Nano power bank for Best Theme, plus hourly mini raffles and a final raffle. Product previews are from our published event flyer. Prizes are subject to availability.</p></div>
        </section>

        <YondrGallery />

        <section className={s.creditSection} aria-labelledby="credits-title">
          <div className={s.sectionHead}>
            <p className={s.eyebrow}>Supported by Momen</p>
            <h2 id="credits-title">Build with more possibilities.</h2>
            <p>Our platform sponsor <a href="https://momen.app/" target="_blank" rel="noopener noreferrer">Momen</a> is supporting participants with credits for its app-building platform.</p>
          </div>
          <div className={s.creditAmounts}>
            <article><span>$100</span><h3>For every participant</h3><p>Momen platform credits to explore and build.</p></article>
            <article><span>$2,000</span><h3>Per individual winner</h3><p>Additional Momen credits for each member of the eight winning teams.</p></article>
            <p className={s.creditFine}>Platform credits are not cash or gift cards. Redemption instructions will be provided to eligible participants.</p>
          </div>
        </section>

        <section className={s.schedule} aria-labelledby="schedule-title">
          <header className={s.sectionHead}><p className={s.eyebrow}>Your day at OpenByte Hacks</p><h2 id="schedule-title">From check-in to awards.</h2><p>Here is the planned event flow. Final times and submission instructions will be sent to registered students.</p></header>
          <ol className={s.agenda}>
            <li><span>8:30 AM</span><div><h3>Check-in &amp; welcome</h3><p>Meet other participants and get settled.</p></div></li>
            <li><span>Morning</span><div><h3>Mentoring &amp; project planning</h3><p>Choose an idea, form your team and get guidance.</p></div></li>
            <li><span>Midday</span><div><h3>Build &amp; test</h3><p>Work on your project, ask for help and prepare your submission.</p></div></li>
            <li><span>Afternoon</span><div><h3>Submissions, judging &amp; awards</h3><p>Share your project and celebrate the winners.</p></div></li>
            <li><span>4:00 PM</span><div><h3>Planned dismissal</h3><p>Event hours are tentative.</p></div></li>
          </ol>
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
            <a className={s.primary} href={event.studentUrl} target="_blank" rel="noopener noreferrer">Register as a student <span aria-hidden="true">↗</span></a>
            <a className={s.secondary} href={event.volunteerUrl} target="_blank" rel="noopener noreferrer">Volunteer registration <span aria-hidden="true">↗</span></a>
            <a className={s.privacyLink} href="/privacy/">OpenByte privacy policy</a>
          </div>
        </section>
      </main>
      <aside className={s.mobileRegister} aria-label="Quick registration"><span>Jan 9 · Free entry</span><a className={s.primary} href={event.studentUrl} target="_blank" rel="noopener noreferrer">Register <span aria-hidden="true">↗</span></a></aside>
      <HomeFooter homePath="/" />
    </div>
  );
}
