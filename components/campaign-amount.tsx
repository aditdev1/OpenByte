"use client";
import { useCampaign } from "./use-campaign";
import { GOAL_CENTS } from "../lib/campaign";
import s from "../app/community.module.css";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export function CampaignAmount() {
  const { totalCents, loading, error } = useCampaign();
  const useSnapshot = loading || !!error;
  const cents = useSnapshot ? 229519 : totalCents;
  return (
    <div className={s.metric}>
      <dt>Fundraising campaign</dt>
      <dd><span aria-live="polite">{money.format(cents / 100)}</span>
      <span className={s.detail}>{useSnapshot ? "Confirmed November 20 snapshot" : "Live confirmed HCB donations"}</span>
      <progress aria-label="Fundraising progress toward $5,000" value={Math.min(cents, GOAL_CENTS)} max={GOAL_CENTS} style={{ width: "100%", height: 8, accentColor: "#14a8d7", marginTop: 10 }} />
      <a className={s.link} href="/donate/">Support the $5,000 goal →</a></dd>
    </div>
  );
}
