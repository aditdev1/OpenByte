import { HACKATHON } from "../lib/hackathon";
import s from "../app/hackathon/hackathon.module.css";

export function HackathonBanner() {
  return (
    <aside className={s.announcement} aria-label="Upcoming OpenByte hackathon">
      <div className={s.announcementCopy}>
        <span className={s.announcementLabel}>Upcoming event</span>
        <p><strong>{HACKATHON.name}</strong><span className={s.announcementDetail}> · Jan 9 · Free for grades 7–12</span></p>
      </div>
      <a href="/hackathon/" className={s.announcementLink}>
        Explore the hackathon <span aria-hidden="true">↗</span>
      </a>
    </aside>
  );
}
