import type { CSSProperties } from 'react';
import { environments, journeyPosition } from '../../lib/bytedepth/journey';
import { MAX_SCORE } from '../../lib/bytedepth/game';
import s from './journey-world.module.css';

type WorldId = typeof environments[number]['id'];

function Launch() {
  return <>
    <circle cx="675" cy="106" r="59" fill="#93ecd8" opacity=".18" />
    <path d="M0 241 111 199l65 13 65-37 108 52 97-41 108 53 116-64 92 47 96-42 142 65v100H0Z" fill="#24525e" />
    <path d="M0 250 180 214l111 20 83-23 82 41 234-48 95 12 215 34v55H0Z" fill="#1b424e" />
    <g fill="#143343" stroke="#427887" strokeWidth="2">
      <path d="M88 257v-60h86v60m15 0v-91h51v91m10 0v-25h51v25" />
      <path d="M747 257v-91h84v91m13 0v-50h51v50m10 0v-31h49v31" />
      <path d="M182 166h65m-52-8 21-26 20 26m-20-26v-20m559 53v-70m-32 20h66m-53 10h37" fill="none" />
    </g>
    <path d="M108 210h50m-50 13h50m656-43h-45m45 13h-45m73 28h34" stroke="#82e3d6" opacity=".5" strokeWidth="2" />
    <path d="M0 279h1000m-879 12h60m34 0h60m34 0h60m356 0h60m34 0h60" stroke="#6ea3a6" opacity=".42" strokeWidth="2" />
  </>;
}

function Copper() {
  return <>
    <circle cx="781" cy="110" r="69" fill="#ffd49c" opacity=".17" />
    {[15, 78, 143, 199, 254, 315, 650, 716, 779, 843, 909, 961].map((x, i) => {
      const y = 119 + (i * 53 % 94);
      return <g key={x}>
        <path d={`M${x} 268V${y + 12}l12-12h32l11 12v${256 - y}Z`} fill={i % 2 ? '#3a293c' : '#472e40'} stroke="#9a625c" strokeWidth="1.5" />
        <path d={`M${x + 8} ${y + 22}h37m-37 12h37m-37 12h37`} stroke="#ecad7f" strokeWidth="2" opacity=".65" />
      </g>;
    })}
    <path d="M0 239h274l41-27h80l47 17h139l64-26h81l49 36h225" stroke="#dd9a72" strokeWidth="4" fill="none" opacity=".52" />
    <path d="M0 280h296l50-18h256l47 18h351" stroke="#ac685b" strokeWidth="2" fill="none" />
  </>;
}

function Crystal() {
  return <>
    <path d="M0 0h1000v95l-103-45-63 56-72-54-122 22-84-45-116 43-121-37-113 78-76-40L0 135Z" fill="#15182f" />
    <path d="M0 290 77 178l142 34 63-40 54 59 134-17 89 38 127-85 103 47 82-65 129 125v80H0Z" fill="#26284d" />
    {[34, 132, 213, 305, 697, 771, 854, 936].map((x, i) => {
      const h = 31 + i * 29 % 76;
      return <g key={x}>
        <path d={`M${x} 273l20-${h} 20-15 22 26-10 ${h - 11}Z`} fill={i % 2 ? '#786ab6' : '#534b94'} stroke="#a99ee6" strokeWidth="1.4" />
        <path d={`M${x + 40} ${258 - h}l3 31-17 ${h - 16}`} stroke="#ddd4ff" opacity=".45" fill="none" />
      </g>;
    })}
    <path d="M7 116l120-30 76 35m598-45 74-17 114 52" fill="none" stroke="#766eaa" opacity=".5" strokeWidth="2" />
  </>;
}

function Relay() {
  return <>
    <path d="M0 244q168-70 331-32t303-4q173-50 366-5v123H0Z" fill="#24575a" />
    {[0, 1, 2, 3, 4, 5].map(i => <g key={i} opacity={0.35 + i * .08}>
      <path d={`M0 ${214 + i * 12}Q165 ${150 + i * 13} 369 ${228 + i * 8}T738 ${216 + i * 12}Q900 ${162 + i * 14} 1000 ${209 + i * 10}`} fill="none" stroke={i % 2 ? '#80daba' : '#91d6c7'} strokeWidth={i === 3 ? 5 : 2}/>
    </g>)}
    <g stroke="#69b5ae" fill="#205356" strokeWidth="2">
      <path d="M134 229v-101h66v101m-81-101h98m-72 72h42m-42-19h42m626 45v-105h60v105m-75-105h91m-66 27h40m-40 15h40" />
      <path d="M194 130q112-59 205 16m218 2q106-67 203-25" fill="none" />
    </g>
  </>;
}

function Orbit() {
  return <>
    <circle cx="743" cy="111" r="74" fill="#7e91c5" opacity=".3" />
    <path d="M684 78q42-33 91-22m-100 95q45 39 110 22" fill="none" stroke="#a5b8eb" strokeWidth="2" opacity=".55" />
    <ellipse cx="743" cy="113" rx="133" ry="27" transform="rotate(-18 743 113)" fill="none" stroke="#c1ceeb" opacity=".56" strokeWidth="2" />
    <path d="M0 256Q312 181 535 227T1000 236v84H0Z" fill="#282f52" />
    {[91, 242, 804, 923].map((x, i) => <g key={x} transform={`translate(${x} ${i % 2 ? 215 : 242})`} fill="#283c62" stroke="#9cb8da" strokeWidth="2">
      <path d="M-18 19V-7h36v26m-12-28 19-30m-42 7 35-23m-40 18 5 5 40-28-5-6Z" />
    </g>)}
    <path d="M42 268 211 250l81 9 226-39 156 44 292-20" fill="none" stroke="#8daddc" opacity=".6" />
  </>;
}

function Archive() {
  return <>
    <path d="M59 80q265-56 405 68m477-68q-265-56-405 68" fill="none" stroke="#846382" strokeWidth="2" opacity=".4" />
    {[40, 110, 190, 264, 677, 753, 833, 911].map((x, i) => {
      const y = 91 + (i * 41 % 75);
      return <g key={x}>
        <path d={`M${x} 274V${y}l15-11h44l10 11v${274-y}Z`} fill="#34283f" stroke="#775570" strokeWidth="2" />
        {[0, 1, 2, 3].map(j => <path key={j} d={`M${x + 11} ${y + 17 + j * 18}h40`} stroke={j % 3 ? '#9b788f' : '#e7a9c8'} strokeWidth="2" opacity=".62" />)}
      </g>;
    })}
    <path d="M0 278h245l94-24h321l94 24h246" fill="none" stroke="#9e748b" opacity=".64" strokeWidth="2" />
    <ellipse cx="500" cy="176" rx="140" ry="39" fill="none" stroke="#d990b6" opacity=".24" strokeDasharray="3 10" />
  </>;
}

function Core() {
  return <>
    <g transform="translate(625 151)" fill="none">
      <circle r="102" fill="#b98245" opacity=".12" />
      <circle r="91" stroke="#d7a86b" strokeWidth="2" opacity=".55" />
      <circle r="74" stroke="#ecd095" strokeWidth="4" strokeDasharray="26 12" opacity=".8" />
      <circle r="54" stroke="#f9da9c" strokeWidth="2" opacity=".7" />
      <path d="M0-40 27 0 0 40-27 0Z" fill="#ffce82" opacity=".8" />
      <path d="M-104 0h-49m257 0h49M0-104v-32m0 240v32" stroke="#e9b77f" strokeWidth="2" opacity=".64" />
    </g>
    <path d="M0 264l185-56 114 25 97-41 33 54 126-27 145 17 101-63 199 78v73H0Z" fill="#493445" />
    <g fill="#463041" stroke="#b08764" strokeWidth="2">
      <path d="M98 265v-75l32-13 39 13v75m43 0v-49l20-12 29 12v49m575 0v-81l38-18 36 18v81" />
    </g>
    <path d="M0 276h224l78-21h396l78 21h224" fill="none" stroke="#deb17b" opacity=".74" strokeWidth="2" />
  </>;
}

const scenery: Record<WorldId, typeof Launch> = { launch: Launch, copper: Copper, crystal: Crystal, relay: Relay, orbit: Orbit, archive: Archive, core: Core };

function Robot() {
  return <svg viewBox="0 0 72 76" aria-hidden="true" className={s.robot}>
    <ellipse cx="36" cy="70" rx="25" ry="5" fill="#081821" opacity=".7" />
    <path d="M30 48h12v10H30zM19 57h34l5 9H14z" fill="#294451" stroke="#82b8c5" strokeWidth="2" />
    <path d="M38 14V6" stroke="#d5eae9" strokeWidth="2"/><circle cx="38" cy="5" r="3" fill="currentColor"/>
    <path d="M12 25h-5v17h5m48-17h5v17h-5" stroke="#9cc8cc" strokeWidth="3" fill="none" />
    <path d="M12 23q0-8 9-8h30q9 0 9 8v21q0 8-9 8H21q-9 0-9-8Z" fill="#d5eae9" stroke="#142b36" strokeWidth="2"/>
    <rect x="18" y="23" width="36" height="20" rx="7" fill="#153441" />
    <rect x="25" y="30" width="5" height="6" rx="2" fill="currentColor" /><rect x="42" y="30" width="5" height="6" rx="2" fill="currentColor" />
    <path d="M32 47h8" stroke="#527881" strokeWidth="2" strokeLinecap="round" />
  </svg>;
}

export function JourneyWorld({ points, landing = false }: { points: number; landing?: boolean }) {
  const { world, index, next, score } = journeyPosition(points);
  const Scene = scenery[world.id];
  const palette = { '--signal': world.signal, '--sky': world.sky, '--horizon': world.horizon, '--floor': world.floor,
    '--position': `${19 + score / MAX_SCORE * 62}%`, '--route': `${score / MAX_SCORE * 100}%` } as CSSProperties;
  return <section className={s.world} style={palette} aria-label="Expedition world" data-environment={world.id}>
    <div className={s.art} key={world.id} aria-hidden="true">
      <svg viewBox="0 0 1000 362" preserveAspectRatio="xMidYMid slice" className={s.landscape}>
        <g fill="currentColor" opacity=".39">{Array.from({ length: 44 }, (_, i) => <circle key={i} cx={(47 + i * 173) % 997} cy={19 + i * 37 % 169} r={i % 4 ? 1 : 1.8} />)}</g>
        <Scene />
        <path d="M0 287h1000v75H0Z" fill="var(--floor)" />
        <path d="M0 287h1000M-30 362l203-75m-9 75 175-75m111 75 23-75m96 75-14-75m212 75-131-75m181 75-99-75m244 75-155-75M0 316h1000M0 342h1000" stroke="currentColor" opacity=".19" fill="none" />
        <path d="M0 286h1000" stroke="currentColor" opacity=".5" strokeWidth="2" />
      </svg>
    </div>
    <div className={s.worldHud}>
      <div><p className={s.zone}>Sector {String(index + 1).padStart(2, '0')} / {String(environments.length).padStart(2, '0')}</p><h2>{world.name}</h2></div>
      <div className={s.depth}><strong>{score}</strong><span>depth</span></div>
    </div>
    <div className={s.avatar} aria-hidden="true"><Robot /></div>
    <div className={s.route}>
      <div className={s.line} aria-hidden="true"><span />{environments.map(({ id, at }) => <i key={id} style={{ left: `${at / MAX_SCORE * 100}%` }} data-reached={score >= at} />)}</div>
      <p>{landing ? 'A technology expedition' : next ? `Next: ${next.name} at ${next.at}` : score === MAX_SCORE ? 'Maximum depth reached' : 'Final sector reached'}</p>
    </div>
  </section>;
}
