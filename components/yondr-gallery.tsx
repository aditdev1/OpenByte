import s from "../app/community.module.css";

const merchandise = [
  { image: "speakers", name: "Portable Bluetooth speakers", detail: "Planned raffle prizes", width: 675, height: 900 },
  { image: "notebooks", name: "Notebook + pen sets", detail: "Planned raffle prizes", width: 1000, height: 750 },
  { image: "totes", name: "Yondr tote bags", detail: "Planned raffle prizes", width: 675, height: 900 },
  { image: "sleeves", name: "Laptop sleeves", detail: "Planned raffle prizes", width: 675, height: 900 },
  { image: "lanyards", name: "Yondr lanyards", detail: "Participant giveaways, while supplies last", width: 1000, height: 750 },
];

export function YondrGallery() {
  return (
    <section id="yondr-raffles" className={s.section} aria-labelledby="yondr-title">
      <div className={s.head}>
        <div><p className={s.eyebrow}>Courtesy of Yondr Group</p><h2 id="yondr-title">More chances to win.</h2>
          <p className={s.lead}>A real look at the merchandise Yondr provided for OpenByte Hacks 2027. We plan to give out lanyards and include the other items in raffles.</p></div>
      </div>
      <div className={s.gallery}>
        {merchandise.map(item => (
          <figure key={item.image}><img src={`/media/yondr/${item.image}.webp`} alt={item.name + " provided by Yondr"} width={item.width} height={item.height} loading="lazy" decoding="async" /><figcaption><strong>{item.name}</strong>{item.detail}</figcaption></figure>
        ))}
      </div>
      <p className={s.lead}>Items are subject to availability. Thank you, <a className={s.link} href="https://www.yondrgroup.com/" target="_blank" rel="noopener noreferrer">Yondr Group ↗</a>, for supporting our community.</p>
    </section>
  );
}
