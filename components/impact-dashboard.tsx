"use client";

import { useState } from "react";
import { CampaignAmount } from "./campaign-amount";
import { IMPACT_SNAPSHOT as data } from "../lib/impact-snapshot";
import s from "../app/community.module.css";

type Category = "All" | "Education" | "Events" | "Device access" | "Fundraising";
const categories: Category[] = ["All", "Education", "Events", "Device access", "Fundraising"];
const metrics: { category: Category; label: string; number: string | number; detail: string }[] = [
  { category: "Education", label: "Verified Brambleton attendance", number: 17, detail: "July 2026 · Completed workshop" },
  { category: "Education", label: "Arduino registrations", number: 17, detail: "Fall 2026 cohort · Registrations, not attendance" },
  { category: "Education", label: "Estimated reach across programs", number: "40+", detail: "Estimate, not a verified unique-person total" },
  { category: "Events", label: "Hackathon student submissions", number: data.hackathonStudentSubmissions, detail: data.asOf + " · Not confirmed attendance" },
  { category: "Events", label: "Hackathon volunteer submissions", number: data.hackathonVolunteerSubmissions, detail: data.asOf + " · Not confirmed staffing" },
  { category: "Device access", label: "Yondr laptops received", number: data.yondrLaptopsReceived, detail: "December 17, 2026 · Inventory and testing in progress" },
  { category: "Device access", label: "Completed device distributions", number: "Not yet reported", detail: "Received devices are not counted as delivered" },
];

export function ImpactDashboard() {
  const [category, setCategory] = useState<Category>("All");
  return (
    <div>
      <div className={s.filter} role="group" aria-label="Filter impact figures">
        {categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <dl className={s.metricGrid} aria-label={category + " impact figures"}>
        {metrics.filter(item => category === "All" || category === item.category).map(item => <div className={s.metric} key={item.label}><dt>{item.label}</dt><dd>{item.number}<span className={s.detail}>{item.detail}</span></dd></div>)}
        {(category === "All" || category === "Fundraising") && <CampaignAmount />}
      </dl>
      <p className={s.lead}>Data is separated by status. Registration submissions are not verified attendance, pledges are not received funds, and laptops received are not yet distributions.</p>
    </div>
  );
}
