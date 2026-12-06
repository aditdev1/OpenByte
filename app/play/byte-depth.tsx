'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, CalendarBlank, ChartBar, Infinity as InfinityIcon,
  Question, SlidersHorizontal, SpeakerHigh, SpeakerSlash, Stack, Timer, X } from '@phosphor-icons/react';
import type { AudioMix } from '../../lib/bytedepth/audio-mix';
import { ranks } from '../../lib/bytedepth/ranks';
import { appendOutcome, bank, clearDeadline, dailyRound, dayKey, matchedAnswer, MAX_SCORE, nextDaily, ROUND_SIZE,
  roundScore, shareResult, submitAnswer, unlimitedRound, type Mode } from '../../lib/bytedepth/game';
import { decodeProgress, freshProgress, LEGACY_KEY, personalStats, recordUnlimited, STORAGE_KEY, UNLIMITED_HISTORY_SIZE,
  type Progress } from '../../lib/bytedepth/storage';
import { journeyPosition, QUESTION_SECONDS, remainingSeconds, reportLink } from '../../lib/bytedepth/journey';
import { useExpeditionAudio } from './use-expedition-audio';
import { JourneyWorld } from './journey-world';
import styles from './play.module.css';

const groupLabels = { software: 'Software', systems: 'Devices & systems', methods: 'Problem solving' };

const rankStyle = (rank: number) => ({ '--rank': ranks[rank].color, '--reveal': `${180 + rank * 60}ms` }) as CSSProperties;

function Score({ value }: { value: number }) {
  const previous = useRef(0);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const from = previous.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      previous.current = value;
      setDisplay(value);
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(1, (now - start) / 340);
      previous.current = Math.round(from + (value - from) * (1 - (1 - progress) ** 3));
      setDisplay(previous.current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <><span className={styles.srOnly}>{value}</span><span aria-hidden="true">{display}</span></>;
}

export function ByteDepth() {
  const [now, setNow] = useState<number | null>(null);
  const [progress, setProgress] = useState<Progress>(freshProgress);
  const [mode, setMode] = useState<Mode>('daily');
  const [guess, setGuess] = useState('');
  const [feedback, setFeedback] = useState<number | null>(null);
  const [panel, setPanel] = useState<'help' | 'stats' | 'audio'>('help');
  const [copied, setCopied] = useState(false);
  const [manualShare, setManualShare] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogTitle = useRef<HTMLHeadingElement>(null);
  const dialogTrigger = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const results = useRef<HTMLHeadingElement>(null);
  const day = now === null ? '' : dayKey(now);
  const active = useMemo(() => day ? dailyRound(day) : [], [day]);
  const daily = progress.daily[day];
  const retired = Boolean(progress.unlimited &&
    progress.unlimited.ids.some(id => active.includes(id)));
  const round = mode === 'daily' ? daily : retired ? null : progress.unlimited;
  const complete = Boolean(round && round.answers.length === ROUND_SIZE && feedback === null);
  const index = feedback ?? round?.answers.length ?? 0;
  const prompt = bank.get(round?.ids[index] ?? '');
  const outcome = feedback === null ? undefined : round?.answers[feedback];
  const answer = prompt ? matchedAnswer(prompt.id, outcome) : undefined;
  const rank = answer ? ranks[answer.rank] : undefined;
  const points = round ? roundScore(round) : 0;
  const location = journeyPosition(points);
  const expeditionAudio = useExpeditionAudio(progress.sound, location.world.id, progress.audioMix);
  const entered = rank && journeyPosition(points - rank.points).world.id !== location.world.id;
  const seconds = progress.timed && round?.deadline && now !== null ? remainingSeconds(round.deadline, now) : QUESTION_SECONDS;
  const stats = useMemo(() => day ? personalStats(progress, day) : null, [day, progress]);

  useEffect(() => {
    let mounted = true;
    let timer: number | undefined;
    const sync = () => setNow(Date.now());
    async function load() {
      try {
        const current = localStorage.getItem(STORAGE_KEY);
        const old = current === null ? localStorage.getItem(LEGACY_KEY) : null;
        if (old) {
          const { migrateProgress } = await import('../../lib/bytedepth/migrate');
          if (!mounted) return;
          const existing = localStorage.getItem(STORAGE_KEY);
          const migrated = existing === null ? migrateProgress(old) : decodeProgress(existing);
          setProgress(migrated);
          if (existing === null) localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        } else setProgress(decodeProgress(current));
      } catch { /* Play remains available when storage is blocked. */ }
      if (!mounted) return;
      sync();
      timer = window.setInterval(sync, 1000);
    }
    void load();
    const syncStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      setProgress(decodeProgress(event.newValue));
      setFeedback(null);
      setGuess('');
    };
    window.addEventListener('storage', syncStorage);
    return () => {
      mounted = false;
      window.clearInterval(timer);
      window.removeEventListener('storage', syncStorage);
    };
  }, []);

  const roundIdentity = mode === 'daily' ? day : retired ? '' : round?.ids.join(',');
  useEffect(() => {
    setFeedback(null);
    setGuess('');
    setCopied(false);
    setManualShare(false);
  }, [mode, roundIdentity]);

  function commit(update: (value: Progress) => Progress) {
    let base = progress;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) base = decodeProgress(raw);
    } catch { /* Use in-memory progress instead. */ }
    const updated = update(base);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)); } catch { /* Use in-memory progress instead. */ }
    setProgress(updated);
  }

  function toggleTimer() {
    commit(value => value.timed ? {
      ...value, timed: false,
      daily: Object.fromEntries(Object.entries(value.daily).map(([date, saved]) => [date, clearDeadline(saved)])),
      unlimited: value.unlimited ? clearDeadline(value.unlimited) : null,
    } : { ...value, timed: true });
  }

  useEffect(() => {
    if (now === null || !progress.timed || !round || !prompt || feedback !== null || outcome || round.deadline) return;
    const deadline = Date.now() + QUESTION_SECONDS * 1000;
    commit(value => {
      const saved = mode === 'daily' ? value.daily[day] : value.unlimited;
      if (!value.timed || !saved || saved.deadline || saved.answers.length !== index ||
        saved.ids.some((id, i) => id !== round.ids[i])) return value;
      const timed = { ...saved, deadline };
      return mode === 'daily' ? { ...value, daily: { ...value.daily, [day]: timed } } : { ...value, unlimited: timed };
    });
  }, [Boolean(now), progress.timed, roundIdentity, round?.deadline, prompt?.id, feedback, outcome, index, mode, day]);

  useEffect(() => {
    if (progress.timed && round?.deadline && prompt && !outcome && seconds === 0) submit('timeout');
  }, [seconds, prompt?.id, progress.timed, round?.deadline, outcome]);

  function toggleSound() {
    const enabled = !progress.sound;
    if (enabled) expeditionAudio.activate();
    else expeditionAudio.mute();
    commit(value => ({ ...value, sound: enabled }));
  }

  function setVolume(channel: keyof AudioMix, volume: number) {
    commit(value => ({ ...value, audioMix: { ...value.audioMix, [channel]: volume } }));
  }

  function start(selected: Mode) {
    const current = Date.now();
    const date = dayKey(current);
    setNow(current);
    setMode(selected);
    setGuess('');
    setFeedback(null);
    setCopied(false);
    setManualShare(false);
    commit(value => {
      if (selected === 'daily') {
        return value.daily[date] ? value : { ...value, daily: { ...value.daily, [date]: { ids: dailyRound(date), answers: [] } } };
      }
      const saved = value.unlimited;
      if (saved && saved.answers.length < ROUND_SIZE && !saved.ids.some(id => dailyRound(date).includes(id))) return value;
      const recent = [...new Set([...(saved?.ids ?? []), ...value.recent])].slice(0, UNLIMITED_HISTORY_SIZE);
      const ids = unlimitedRound(date, Math.random, recent);
      return { ...value, recent, unlimited: { ids, answers: [] } };
    });
    requestAnimationFrame(() => input.current?.focus());
  }

  function submit(action: 'answer' | 'skip' | 'timeout' = 'answer') {
    if (!round || !prompt || outcome || (action === 'answer' && !guess.trim())) return;
    const current = Date.now();
    const currentDay = dayKey(current);
    if (currentDay !== day && (mode === 'daily' || round.ids.some(id => dailyRound(currentDay).includes(id)))) {
      setNow(current);
      return;
    }
    let submitted = submitAnswer(prompt.id, action === 'answer' ? guess : '');
    let recorded = false;
    commit(value => {
      const saved = mode === 'daily' ? value.daily[day] : value.unlimited;
      if (!saved || saved.ids.some((id, i) => id !== round.ids[i]) || saved.answers.length !== index) return value;
      const expired = value.timed && saved.deadline !== undefined && saved.deadline <= current;
      if (action === 'timeout' && !expired) return value;
      if (expired) submitted = { mark: 'timeout', guess: '' };
      recorded = true;
      if (mode === 'unlimited') return recordUnlimited(value, saved, submitted);
      return { ...value, daily: { ...value.daily, [day]: appendOutcome(saved, submitted) } };
    });
    if (!recorded) return;
    setFeedback(index);
    const found = matchedAnswer(prompt.id, submitted);
    const unlocked = found !== undefined && journeyPosition(points + ranks[found.rank].points).index !== location.index;
    expeditionAudio.answer(found?.rank, unlocked);
    requestAnimationFrame(() => next.current?.focus());
  }

  function advance() {
    setFeedback(null);
    setGuess('');
    requestAnimationFrame(() => (round?.answers.length === ROUND_SIZE ? results.current : input.current)?.focus());
  }

  function openPanel(name: 'help' | 'stats' | 'audio', trigger: HTMLButtonElement) {
    dialogTrigger.current = trigger;
    setPanel(name);
    dialog.current?.showModal();
    dialogTitle.current?.focus();
  }

  async function copyResult() {
    if (!round) return;
    try {
      await navigator.clipboard.writeText(shareResult(round, mode, day));
      setCopied(true);
    } catch { setManualShare(true); }
  }

  const example = prompt?.answers.find(item => item.rank === 0);
  return (
    <div className={styles.shell} onClickCapture={event => {
      const target = (event.target as Element).closest('button, summary');
      if (!target || target.matches('[type="submit"], [aria-label="Sound"]')) return;
      expeditionAudio.tap();
    }}>
      <header className={styles.header}>
        <a href="/" className={styles.back}><ArrowLeft size={16} aria-hidden="true" /><span>OpenByte</span></a>
        <h1><Stack size={23} weight="fill" aria-hidden="true" /> ByteDepth</h1>
        <div className={styles.tools}>
          <button type="button" onClick={event => openPanel('help', event.currentTarget)} aria-label="How to play" title="How to play"><Question size={20} aria-hidden="true" /></button>
          <button type="button" onClick={event => openPanel('stats', event.currentTarget)} aria-label="Statistics" title="Statistics"><ChartBar size={20} aria-hidden="true" /></button>
          <button type="button" onClick={event => openPanel('audio', event.currentTarget)} aria-label="Audio settings" title="Audio settings"><SlidersHorizontal size={20} aria-hidden="true" /></button>
          <button type="button" onClick={toggleSound} aria-label="Sound" aria-pressed={progress.sound} title={progress.sound ? 'Mute sound' : 'Enable sound'}>{progress.sound ? <SpeakerHigh size={20} aria-hidden="true" /> : <SpeakerSlash size={20} aria-hidden="true" />}</button>
        </div>
      </header>
      <main className={styles.main} data-complete={complete}>
        <div className={styles.modeBar}>
          <div className={styles.modes} role="group" aria-label="Game mode">
            <button type="button" aria-pressed={mode === 'daily'} onClick={() => setMode('daily')}><CalendarBlank size={18} aria-hidden="true" /> Daily</button>
            <button type="button" aria-pressed={mode === 'unlimited'} onClick={() => setMode('unlimited')}><InfinityIcon size={20} aria-hidden="true" /> Unlimited</button>
          </div>
          {mode === 'daily' && <div className={styles.countdown}><span>Daily resets in</span><span>{now === null ? '––:––:––' : nextDaily(now)}</span></div>}
        </div>
        <section className={styles.game} aria-label="Current round" data-phase={!round ? 'landing' : complete ? 'results' : outcome ? 'reveal' : 'question'}>
          <JourneyWorld points={points} landing={!round} reaction={outcome ? { key: index, points: rank?.points ?? 0 } : undefined} />
          {round && !complete && <div className={styles.progressBar}>
            <div className={styles.progressLabel}>
              <span>{`Question ${index + 1} of ${ROUND_SIZE}`}</span>
              <span className={styles.score} aria-label="Round score"><span className={styles.scoreLabel}>Score</span><strong><Score value={points} /></strong><span> / {MAX_SCORE} pts</span></span>
              <span className={styles.clock} data-low={!outcome && progress.timed && seconds <= 10}>
                <button type="button" aria-label="Question timer" title={progress.timed ? 'Turn off question timer' : 'Turn on question timer'} aria-pressed={progress.timed} onClick={toggleTimer}>
                  <Timer size={17} aria-hidden="true" />
                </button>
                {progress.timed ? <span role="timer" aria-label="Seconds left">{outcome ? '—' : `${seconds}s`}</span> : <span>Untimed</span>}
              </span>
            </div>
            <ol className={styles.track} aria-label="Round progress">{round.ids.map((id, i) => {
              const done = round.answers[i];
              const item = matchedAnswer(id, done);
              const current = !complete && i === index && !done;
              return <li key={id} data-current={current} data-done={Boolean(done)} style={item ? rankStyle(item.rank) : undefined}
                aria-label={`Prompt ${i + 1}: ${item ? ranks[item.rank].name : done ? done.mark : current ? 'current' : 'upcoming'}`} />;
            })}</ol>
          </div>}

          {!round ? <div className={`${styles.stage} ${styles.start}`}>
            <h2>{mode === 'daily' ? 'Follow Tern down the line' : 'Unlimited expedition'}</h2>
            <p>{mode === 'daily' ? 'Take on seven tech prompts. The rarer your answers, the deeper you and Tern can travel.'
              : retired ? 'A new Daily has arrived. Start a fresh round with a different set of prompts.'
              : 'Play a fresh set of seven prompts, separate from today’s Daily.'}</p>
            <div className={styles.launchAction}>
              <button type="button" className={styles.primary} disabled={now === null} onClick={() => start(mode)}>{mode === 'daily' ? 'Play Daily' : 'Start round'} <ArrowRight size={18} aria-hidden="true" /></button>
              {mode === 'daily' && day && <small>{new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(now!)}</small>}
            </div>
          </div> : complete ? <div className={`${styles.stage} ${styles.results}`}>
            <h2 ref={results} tabIndex={-1}>Round complete</h2>
            <p className={styles.finalScore}>{points} <span>/ {MAX_SCORE}</span></p>
            <p className={styles.destination}><strong>{location.world.name}</strong><span>Sector {location.index + 1} of 7</span></p>
            <p>{points === MAX_SCORE ? 'Tern reached maximum depth.' : `${round.answers.filter(item => item.answerId).length} of ${ROUND_SIZE} answers recognized`}</p>
            <div className={styles.resultTiles} aria-label="Answer rarities">{round.answers.map((item, i) => {
              const found = matchedAnswer(round.ids[i], item);
              return <span key={round.ids[i]} style={found ? rankStyle(found.rank) : undefined}
                role="img" aria-label={`Prompt ${i + 1}: ${found ? ranks[found.rank].name : item.mark}`}>{found ? ranks[found.rank].icon : '–'}</span>;
            })}</div>
            <div className={styles.actions}>
              <button className={styles.primary} type="button" onClick={copyResult}>{copied ? 'Copied!' : 'Copy result'}</button>
              <button className={styles.secondary} type="button" onClick={() => mode === 'daily' ? setMode('unlimited') : start('unlimited')}>{mode === 'daily' ? 'Play Unlimited' : 'New round'} <ArrowRight size={17} aria-hidden="true" /></button>
            </div>
            {manualShare && <textarea className={styles.shareText} aria-label="Shareable result" readOnly value={shareResult(round, mode, day)} onFocus={event => event.currentTarget.select()} />}
            <details className={styles.review}><summary>Review answers</summary><ol>{round.ids.map((id, i) => {
              const item = bank.get(id)!;
              const attempt = round.answers[i];
              const found = matchedAnswer(id, attempt);
              const sample = found ?? item.answers.find(candidate => candidate.rank === 0) ?? item.answers[0];
              return <li key={id}><strong>{item.title}</strong><p>{found ? `${found.answer} · ${ranks[found.rank].name} · ${ranks[found.rank].points} pts` : `${attempt.mark === 'skipped' ? 'Skipped' : attempt.mark === 'timeout' ? 'Time’s up' : `“${attempt.guess}” wasn’t recognized`} · Example: ${sample.answer}`}</p><p>{sample.explanation} <a href={sample.source ?? item.source}>Reference</a></p></li>;
            })}</ol></details>
          </div> : prompt && <div className={styles.stage} key={prompt.id}>
            <p className={styles.category}>{groupLabels[prompt.group]}</p>
            <h2 id="current-prompt">{prompt.title}</h2>
            {!outcome && <p id="prompt-hint" className={styles.promptHint}>{prompt.hint}</p>}
            {outcome ? <>
              <div className={`${styles.reveal} ${answer ? styles[`rank${answer.rank}`] : ''}`} style={answer ? rankStyle(answer.rank) : undefined} role="status">
                <div className={styles.revealBadge}><span aria-hidden="true" className={styles.rankGlyph}>{rank?.icon ?? '–'}</span><strong>{rank?.name ?? (outcome.mark === 'skipped' ? 'Skipped' : outcome.mark === 'timeout' ? 'Time’s up' : 'Answer not recognized')}</strong><b>{rank ? `+${rank.points}` : '0'} pts</b></div>
                {answer ? <><h3>{answer.answer}</h3>{outcome.mark === 'corrected' && <p className={styles.corrected}>Spelling corrected from “{outcome.guess}”.</p>}<p>{answer.explanation} <a href={answer.source ?? prompt.source}>Reference</a></p></>
                  : example && <><p>{outcome.mark === 'skipped' || outcome.mark === 'timeout' ? 'Here’s one answer you could give.' : `“${outcome.guess}” isn’t in our answer list for this prompt.`}</p><p><strong>Example: {example.answer}.</strong> {example.explanation} <a href={example.source ?? prompt.source}>Reference</a></p></>}
              </div>
              {entered && <p className={styles.arrival}>Arrived at <strong>{location.world.name}</strong></p>}
              <div className={styles.revealActions}>
                <button ref={next} className={`${styles.primary} ${styles.next}`} type="button" onClick={advance}>{index + 1 === ROUND_SIZE ? 'See results' : 'Next prompt'} <ArrowRight size={18} aria-hidden="true" /></button>
                {outcome.mark === 'missed' && <a className={styles.report} href={reportLink(prompt.title, outcome.guess)}>Suggest this answer by email</a>}
              </div>
            </> : <form className={styles.form} onSubmit={event => { event.preventDefault(); submit(); }}>
              <label className={styles.srOnly} htmlFor="byte-answer">Your answer</label>
              <div className={styles.answerRow}>
                <input ref={input} id="byte-answer" value={guess} onChange={event => setGuess(event.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={120} placeholder="Type one answer" aria-describedby="current-prompt prompt-hint" />
                <button className={styles.primary} type="submit" disabled={!guess.trim()}>Submit <ArrowRight size={17} aria-hidden="true" /></button>
              </div>
              <button className={styles.quiet} type="button" onClick={() => submit('skip')}>Skip prompt</button>
            </form>}
          </div>}
        </section>
        <footer className={styles.footer}>A free game by <a href="/">OpenByte</a><span aria-hidden="true">·</span><a href="/classes/">Explore classes</a></footer>
      </main>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="byte-dialog-title" onClose={() => dialogTrigger.current?.focus()} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className={styles.dialogInner}>
          <div className={styles.dialogHead}><h2 id="byte-dialog-title" ref={dialogTitle} tabIndex={-1}>{panel === 'help' ? 'How to play' : panel === 'audio' ? 'Audio settings' : 'Your statistics'}</h2><button type="button" aria-label="Close" onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true" /></button></div>
          {panel === 'help' ? <>
            <p>Give one answer to each of seven prompts. Common answers count. Rarer answers earn more, up to 700 points in either mode.</p>
            <ul><li>Submit once per prompt to reveal your answer’s score and learn about your answer.</li><li>Known aliases and close, unambiguous spellings count. Some valid answers may still be missing.</li><li>Each question has {QUESTION_SECONDS} seconds. Select the timer to play untimed. Your setting also applies to Daily.</li><li>Daily resets at midnight UTC. Finish consecutive Daily rounds to build a streak.</li></ul>
            <h3>Answer rarities</h3>
            <ol className={styles.rarityList}>{ranks.map((item, i) => <li key={item.name} style={rankStyle(i)}><span aria-hidden="true">{item.icon}</span> {item.name} <b>{item.points} pts</b></li>)}</ol>
          </> : panel === 'audio' ? <>
            <p>Set the levels for the soundtrack, world sounds, and game feedback.</p>
            <button className={styles.secondary} type="button" onClick={toggleSound}>{progress.sound ? 'Mute all' : 'Enable audio'}</button>
            <div className={styles.audioMix}>
              {([['music', 'Music volume'], ['effects', 'Sound effects volume']] as const).map(([channel, label]) => (
                <div key={channel}>
                  <label htmlFor={`byte-${channel}`}>{label}</label><span>{progress.audioMix[channel]}%</span>
                  <input id={`byte-${channel}`} type="range" min={0} max={100} value={progress.audioMix[channel]}
                    onChange={event => setVolume(channel, event.currentTarget.valueAsNumber)} />
                </div>
              ))}
            </div>
          </> : stats && <>
            <dl className={styles.statList}><div><dt>Daily streak</dt><dd>{stats.streak} {stats.streak === 1 ? 'day' : 'days'}</dd></div><div><dt>Daily rounds</dt><dd>{stats.daily.rounds}</dd></div><div><dt>Daily high score</dt><dd>{stats.daily.high} pts</dd></div><div><dt>Unlimited rounds</dt><dd>{stats.unlimited.rounds}</dd></div><div><dt>Unlimited high score</dt><dd>{stats.unlimited.high} pts</dd></div><div><dt>Recognized answers</dt><dd>{stats.daily.correct + stats.unlimited.correct}</dd></div></dl>
            <h3>Answers by rarity</h3>
            <ol className={styles.statRanks}>{ranks.map((item, i) => <li key={item.name} style={rankStyle(i)}><span>{item.name}</span><progress value={stats.distribution[i]} max={Math.max(1, ...stats.distribution)} aria-label={`${item.name} answers`} /><strong>{stats.distribution[i]}</strong></li>)}</ol>
          </>}
        </div>
      </dialog>
    </div>
  );
}
