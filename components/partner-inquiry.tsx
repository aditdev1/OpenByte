"use client";
import { useState, type FormEvent } from "react";
import s from "../app/community.module.css";

export function PartnerInquiry() {
  const [opened, setOpened] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = "OpenByte partnership inquiry";
    const body = [
      "Hello OpenByte team,", "", "I’m interested in partnering with OpenByte.", "",
      `Organization: ${form.get("organization")}`,
      `Contact name: ${form.get("name")}`,
      `Work email: ${form.get("email")}`,
      `Interested in: ${form.get("interest")}`,
      "", String(form.get("message") || ""), "", "Thank you!",
    ].join("\n");
    window.location.href = `mailto:team@openbyte-np.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  return (
    <form className={s.form} onSubmit={handleSubmit}>
      <label className={s.field}>Organization <input name="organization" autoComplete="organization" required maxLength={120} /></label>
      <label className={s.field}>Contact name <input name="name" autoComplete="name" required maxLength={100} /></label>
      <label className={s.field}>Work email <input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
      <label className={s.field}>I'm interested in <select name="interest" required defaultValue=""><option value="" disabled>Choose a partnership type</option><option>Program sponsorship</option><option>Technology or in-kind donation</option><option>Mentoring or volunteering</option><option>Hosting a workshop or device drive</option><option>Other</option></select></label>
      <label className={`${s.field} ${s.full}`}>Tell us a little about your idea <textarea name="message" rows={4} maxLength={1200} /></label>
      <p className={`${s.muted} ${s.full}`}>This form prepares an email in your email app. Nothing is submitted until you send it. Please avoid including student or other sensitive information.</p>
      <button className={s.primary} type="submit">Prepare partnership email ↗</button>
      {opened && <p role="status" className={`${s.muted} ${s.full}`}>Your email app should open with a draft. If it doesn't, email <a href="mailto:team@openbyte-np.org">team@openbyte-np.org</a> directly.</p>}
    </form>
  );
}
