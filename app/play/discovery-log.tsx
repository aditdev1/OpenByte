import { useState } from 'react';
import { findDiscovery, type Discovery } from '../../lib/bytedepth/discoveries';
import { ranks } from '../../lib/bytedepth/ranks';
import { LearnMore } from './learn-more';
import styles from './play.module.css';

export function DiscoveryLog({ entries }: { entries: Discovery[] }) {
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(24);
  const term = query.trim().toLowerCase();
  const matches = entries.map(findDiscovery).filter(item => item && item.answer.answer.toLowerCase().includes(term));
  return <>
    <p>Recognized answers from your expeditions. Open an entry to revisit what you found.</p>
    {entries.length === 0 ? <p>Recognize an answer to start your log.</p> : <>
      <label className={styles.logSearch}>Search discoveries
        <input type="search" value={query} onChange={event => { setQuery(event.target.value); setLimit(24); }} />
      </label>
      <p role="status">{matches.length} {matches.length === 1 ? 'discovery' : 'discoveries'}</p>
      <div className={styles.logEntries}>
        {matches.slice(0, limit).map(item => item && <details key={JSON.stringify([item.prompt.id, item.answer.id])}>
          <summary>{item.answer.answer}<span style={{ color: ranks[item.answer.rank].color }}>{ranks[item.answer.rank].name}</span></summary>
          <p>{item.answer.explanation}</p>
          <LearnMore source={item.answer.source ?? item.prompt.source} topic={!item.answer.source} />
        </details>)}
      </div>
      {matches.length > limit && <button type="button" className={styles.secondary} onClick={() => setLimit(limit + 24)}>Show more</button>}
    </>}
  </>;
}
