import type { CSSProperties } from 'react';
import { environments, journeyPosition } from '../../lib/bytedepth/journey';
import { SECTOR_NOTES } from '../../lib/bytedepth/sector-notes';
import { MAX_SCORE } from '../../lib/bytedepth/game';
import { LearnMore } from './learn-more';
import s from './journey-world.module.css';

const directory = '/bytedepth/';
const propsBySector = {
  launch: { left: '65%', top: '38%', width: '18%' },
  copper: { left: '54%', top: '60%', width: '25%' },
  crystal: { left: '35%', top: '25%', width: '11%' },
  relay: { left: '61%', top: '55%', width: '18%' },
  orbit: { left: '28%', top: '35%', width: '22%' },
  archive: { left: '65%', top: '34%', width: '13%' },
  core: { left: '50%', top: '48%', width: '15%' },
} as const;

const moods = ['idle', 'blink', 'dive', 'proud', 'miss'] as const;

export function JourneyWorld({ points, landing = false, complete = false, urgency, reaction }: {
  points: number;
  landing?: boolean;
  complete?: boolean;
  urgency?: 'panic' | 'nervous';
  reaction?: { key: number; points: number; entered: boolean };
}) {
  const { world, index, next, progress, score } = journeyPosition(points);
  const camera = index + progress * 0.11;
  const palette = { '--signal': world.signal, '--camera': camera, '--depth': `${score / MAX_SCORE * 100}%` } as CSSProperties;
  const note = SECTOR_NOTES[world.id];
  const event = complete ? 'finish' : reaction ? reaction.points >= 60 ? 'boost' : reaction.points ? 'step' : 'miss' : undefined;
  const noteBody = <><strong>{note.topic}</strong><p>{note.fact}</p><LearnMore source={note.source} /></>;
  return <section className={s.world} style={palette} aria-label="Expedition world" data-environment={world.id} data-landing={landing} data-complete={complete}>
    <div aria-hidden="true" className={s.scenery}>
      {(['bg', 'fg'] as const).map(layer => <div className={`${s.reel} ${s[layer]}`} key={layer}>
        {environments.map((sector, slot) => <div className={s.plate} key={sector.id} data-plate={sector.id} style={{ '--slot': slot } as CSSProperties}>
          {/* Static art at native pixel resolution. Unoptimized preserves the authored palette. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${directory}${sector.id}-${layer}.webp`} alt="" width="512" height="320" draggable="false" />
        </div>)}
      </div>)}
      <div className={`${s.reel} ${s.objects}`}>
        {environments.map((sector, slot) => <div className={s.plate} key={sector.id} data-plate={sector.id} style={{ '--slot': slot } as CSSProperties}>
          <div className={s.object} data-prop={sector.id} data-current={world.id === sector.id} style={propsBySector[sector.id]}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${directory}${sector.id}-object.webp`} alt="" draggable="false" />
          </div>
        </div>)}
      </div>
      <div data-sector={world.id} className={s.weather} key={world.id}>
        {Array.from({ length: 6 }, (_, i) => <i key={i} />)}
      </div>
    </div>
    <div className={s.worldHud}>
      <p className={s.sector}><i aria-hidden="true" />Sector <strong>{String(index + 1).padStart(2, '0')}</strong><span> / 07</span></p>
      <h2>{world.name}</h2>
      {!landing && <p className={s.waypoint}>{next ? `Next: ${next.name} at ${next.at}` : score === MAX_SCORE ? 'Maximum depth reached' : 'Final sector reached'}</p>}
      <aside className={s.noteDesktop} aria-label="Technology field note">{noteBody}</aside>
      <details className={s.noteMobile} key={world.id}>
        <summary>Field note</summary>
        <div>{noteBody}</div>
      </details>
    </div>
    {!landing && <aside className={s.depth} aria-label="Expedition depth">
      <p><span>Depth</span><strong>{String(score).padStart(3, '0')}</strong></p>
      <div className={s.scale} aria-hidden="true"><i /><u />{environments.map(({ id, at }, i) => <b key={id} style={{ top: `${at / MAX_SCORE * 100}%` }} data-reached={score >= at} data-here={i === index} />)}</div>
    </aside>}
    <div aria-hidden="true" className={s.explorer}>
      <div className={s.rig} key={reaction ? `${reaction.key}-${event}` : event ?? 'idle'} data-reaction={event} data-urgency={urgency} data-entered={reaction?.entered}>
        <div className={s.tether} />
        <div className={s.beacon} />
        <div className={s.tern}>{moods.map(mood =>
        // eslint-disable-next-line @next/next/no-img-element
        <img key={mood} src={`${directory}tern-${mood}.webp`} className={s[mood]} alt="" width="66" height="76" draggable="false" />,
        )}</div>
        {(event === 'boost' || event === 'finish') && <div className={s.dust}><i /><i /><i /><i /><i /></div>}
      </div>
    </div>
  </section>;
}
