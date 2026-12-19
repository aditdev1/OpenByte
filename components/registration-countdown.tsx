"use client";

import { useEffect, useState } from "react";
import { HACKATHON } from "../lib/hackathon";
import s from "./registration-countdown.module.css";

const deadline = Date.parse(HACKATHON.registrationClosesAt);

export function RegistrationCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);
  const seconds = now === null ? null : Math.max(0, Math.ceil((deadline - now) / 1000));
  const units = seconds === null ? null : [
    { label: "Days", value: Math.floor(seconds / 86400) },
    { label: "Hours", value: Math.floor(seconds / 3600) % 24 },
    { label: "Minutes", value: Math.floor(seconds / 60) % 60 },
    { label: "Seconds", value: seconds % 60 },
  ];

  return (
    <section className={s.countdown} aria-label="Student registration deadline" data-registration-countdown>
      <div className={s.copy}>
        <h2>Register by January 4.</h2>
        <p>Student registration deadline · January 4, 2027 at 11:59 PM ET</p>
      </div>
      {seconds === 0 ? (
        <div className={s.closed}><strong>Registration deadline passed</strong><a href={HACKATHON.contact}>Contact us about availability →</a></div>
      ) : (
        <div className={s.remaining}>
          <div className={s.timer} role="timer" aria-label="Time remaining until registration deadline">
            {(units ?? ["Days", "Hours", "Minutes", "Seconds"].map(label => ({ label, value: null }))).map(unit => (
              <div key={unit.label} className={s.unit}>
                <span>{unit.value === null ? "–" : String(unit.value).padStart(2, "0")}</span>
                <small>{unit.label}</small>
              </div>
            ))}
          </div>
          <a className={s.action} href={HACKATHON.studentUrl} target="_blank" rel="noopener noreferrer">Register <span aria-hidden="true">↗</span></a>
        </div>
      )}
    </section>
  );
}
