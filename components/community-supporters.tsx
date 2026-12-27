import { external } from "../lib/site-content";
import s from "../app/community.module.css";

const supporters = [
  { name: "Yondr Group", role: "Technology and event merchandise", href: "https://www.yondrgroup.com/" },
  { name: "Vanilla Cyber", role: "Technology donor", href: "https://vanillacyber.com/" },
  { name: "Adeept", role: "STEM kit sponsor", href: "https://www.adeept.com/" },
  { name: "Ashburn Art Classes", role: "Community donor", href: "https://ashburnartclasses.com/" },
  { name: "Robeks of Loudoun", role: "Community donor", href: "https://order.robeks.com/menu/ashburn" },
  { name: "Finanzeal Solutions", role: "Supporter", href: "https://finanzeal.com/" },
  { name: "Momen", role: "Hackathon platform sponsor", href: "https://momen.app/" },
  { name: "Hack Club", role: "Fiscal sponsor", href: "https://hackclub.com/" },
];
export function CommunitySupporters() {
  return <ul className={s.sponsorGrid} aria-label="OpenByte supporters">{supporters.map(x => <li key={x.name}><div><a href={x.href} {...external}>{x.name}</a><small>{x.role}</small></div></li>)}</ul>;
}
