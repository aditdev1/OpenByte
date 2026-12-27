'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, CalendarBlank, ChartBar, Infinity as InfinityIcon,
  ArrowBendDownLeft, FlagCheckered, Question, SlidersHorizontal, SpeakerHigh, SpeakerSlash, Timer, X } from '@phosphor-icons/react';
import type { AudioMix } from '../../lib/bytedepth/audio-mix';
import { ranks } from '../../lib/bytedepth/ranks';
import { bank, clearDeadline, dailyRound, dayKey, matchedAnswer, MAX_SCORE, nextDaily, ROUND_SIZE,
  roundScore, shareResult, submitAnswer, unlimitedRound, isFocusedPrompt, type Mode, type Outcome } from '../../lib/bytedepth/game';
import { decodeProgress, freshProgress, LEGACY_KEY, personalStats, recordDaily, recordUnlimited, STORAGE_KEY, UNLIMITED_HISTORY_SIZE,
  type Progress } from '../../lib/bytedepth/storage';
import { journeyPosition, QUESTION_SECONDS, remainingSeconds, reportLink, reportFields, reportAction } from '../../lib/bytedepth/journey';
import { useExpeditionAudio } from './use-expedition-audio';
import { JourneyWorld } from './journey-world';
import { LearnMore } from './learn-more';
import { DiscoveryLog } from './discovery-log';
import styles from './play.module.css';

const correctionReactions = [
  "Tern decoded your transmission!",
  "Signal recovered!",
  "That was a close one!",
  "Tern speaks typo.",
];
function reactionFor(guess: string, reactions: readonly string[]) {
  return reactions[Array.from(guess).reduce((sum, char) => sum + (char.codePointAt(0) ?? 0), 0) % reactions.length];
}

const groupLabels = { software: 'Software', systems: 'Devices & systems', methods: 'Problem solving' };

const rankStyle = (rank: number) => ({ '--rank': ranks[rank].color, '--reveal': `${180 + rank * 60}ms` }) as CSSProperties;

// Native POST, initiated only by the player. Open the receiving service's own
// confirmation in a new tab, rather than falsely claiming a cross-origin success.
function ReportAnswer({ question, guess }: { question: string; guess: string }) {
  const [opened, setOpened] = useState(false);
  function send() {
    const form = document.createElement('form');
    form.action = reportAction;
    form.method = 'POST';
    form.target = '_blank';
    form.rel = 'noopener noreferrer';
    form.hidden = true;
    for (const [name, value] of Object.entries(reportFields(question, guess))) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.append(input);
    }
    document.body.append(form);
    form.submit();
    form.remove();
    setOpened(true);
  }
  return <span className={styles.reportControl}>
    <button className={styles.reportButton} type="button" onClick={send}>Report answer ↗</button>
    <small>{opened ? <>Check the new tab for confirmation. If it didn’t work, <a href={reportLink(question, guess)} target="_blank" rel="noopener noreferrer">open the prefilled form</a>.</> : 'Sends the question and guess to OpenByte via Google Forms. Do not include personal information.'}</small>
  </span>;
}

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
  const [retry, setRetry] = useState<string | null>(null);
  const [guess, setGuess] = useState('');
  const [correction, setCorrection] = useState<Outcome | null>(null);
  const [feedback, setFeedback] = useState<number | null>(null);
  const [panel, setPanel] = useState<'help' | 'stats' | 'audio' | 'log' | 'review'>('help');
  const [reviewIndex, setReviewIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [manualShare, setManualShare] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogTitle = useRef<HTMLHeadingElement>(null);
  const dialogTrigger = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const promptHeading = useRef<HTMLHeadingElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const results = useRef<HTMLHeadingElement>(null);
  const day = now === null ? '' : dayKey(now);
  const active = useMemo(() => day ? dailyRound(day) : [], [day]);
  const daily = progress.daily[day];
  const oldUnlimited = Boolean(day >= '2026-12-26' && progress.unlimited &&
    progress.unlimited.answers.length < ROUND_SIZE && progress.unlimited.ids.some(id => !isFocusedPrompt(id)));
  const retired = oldUnlimited || Boolean(progress.unlimited &&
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
  const entered = Boolean(rank && journeyPosition(points - rank.points).index !== location.index);
  const landing = !round;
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
      setCorrection(null);
      setRetry(null);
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
    setCorrection(null);
    setRetry(null);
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
    try { if (updated !== base) localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)); } catch { /* Use in-memory progress instead. */ }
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

  const urgency = round && round.deadline && !outcome && !complete && progress.timed && seconds > 0
    ? seconds <= 5 ? 'panic' : seconds <= 10 ? 'nervous' : undefined : undefined;

  useEffect(() => {
    if (urgency && (seconds === 10 || seconds <= 5)) expeditionAudio.tick(seconds);
  }, [urgency, seconds]);

  function toggleSound() {
    const enabled = !progress.sound;
    if (enabled) expeditionAudio.activate();
    else expeditionAudio.mute();
    commit(value => ({ ...value, sound: enabled }));
  }

  function setVolume(channel: keyof AudioMix, volume: number) {
    commit(value => ({ ...value, audioMix: { ...value.audioMix, [channel]: volume } }));
  }

  function focusQuestion() {
    requestAnimationFrame(() => {
      const target = matchMedia('(pointer: coarse)').matches ? promptHeading.current : input.current;
      target?.focus({ preventScroll: true });
    });
  }

  function start(selected: Mode) {
    const current = Date.now();
    const date = dayKey(current);
    setNow(current);
    setMode(selected);
    setGuess('');
    setCorrection(null);
    setRetry(null);
    setFeedback(null);
    setCopied(false);
    setManualShare(false);
    commit(value => {
      if (selected === 'daily') {
        return value.daily[date] ? value : { ...value, daily: { ...value.daily, [date]: { ids: dailyRound(date), answers: [] } } };
      }
      const saved = value.unlimited;
      if (saved && saved.answers.length < ROUND_SIZE && !saved.ids.some(id => dailyRound(date).includes(id)) && (date < '2026-12-26' || saved.ids.every(isFocusedPrompt))) return value;
      const recent = [...new Set([...(saved?.ids ?? []), ...value.recent])].slice(0, UNLIMITED_HISTORY_SIZE);
      const ids = unlimitedRound(date, Math.random, recent);
      return { ...value, recent, unlimited: { ids, answers: [] } };
    });
    focusQuestion();
  }

  function submit(action: 'answer' | 'skip' | 'timeout' = 'answer') {
    if (!round || !prompt || outcome || (action === 'answer' && !guess.trim())) return;
    const current = Date.now();
    const currentDay = dayKey(current);
    if (currentDay !== day && (mode === 'daily' || round.ids.some(id => dailyRound(currentDay).includes(id)))) {
      setNow(current);
      return;
    }
    let submitted = action === 'answer' && correction ? correction : submitAnswer(prompt.id, action === 'answer' ? guess : '');
    const suggested = !correction && submitted.mark === 'corrected' ? matchedAnswer(prompt.id, submitted) : undefined;
    let offerCorrection = false;
    let recorded = false;
    let retryable = false;
    commit(value => {
      const saved = mode === 'daily' ? value.daily[day] : value.unlimited;
      if (!saved || saved.ids.some((id, i) => id !== round.ids[i]) || saved.answers.length !== index) return value;
      const expired = value.timed && saved.deadline !== undefined && saved.deadline <= current;
      if (action === 'timeout' && !expired) return value;
      if (expired) submitted = { mark: 'timeout', guess: retry ?? '' };
      else if (action === 'skip' && retry) submitted = { mark: 'skipped', guess: retry };
      if (!expired && suggested) {
        offerCorrection = true;
        return value;
      }
      if (submitted.mark === 'missed') {
        retryable = true;
        return value;
      }
      recorded = true;
      if (mode === 'unlimited') return recordUnlimited(value, saved, submitted);
      return recordDaily(value, day, saved, submitted);
    });
    if (offerCorrection && suggested) {
      setCorrection(submitted);
      setGuess(suggested.answer);
      setRetry(null);
      expeditionAudio.correction();
      input.current?.focus({ preventScroll: true });
      return;
    }
    if (retryable) {
      setRetry(submitted.guess);
      setGuess('');
      expeditionAudio.answer();
      input.current?.focus({ preventScroll: true });
      return;
    }
    if (!recorded) return;
    setCorrection(null);
    setRetry(null);
    setFeedback(index);
    const found = matchedAnswer(prompt.id, submitted);
    const unlocked = found !== undefined && journeyPosition(points + ranks[found.rank].points).index !== location.index;
    expeditionAudio.answer(found?.rank, unlocked, Boolean(found && round.deadline && progress.timed && round.deadline - current <= 5000));
    requestAnimationFrame(() => next.current?.focus());
  }

  function advance() {
    setFeedback(null);
    setGuess('');
    setCorrection(null);
    setRetry(null);
    if (round?.answers.length === ROUND_SIZE) {
      expeditionAudio.finish();
      requestAnimationFrame(() => results.current?.focus({ preventScroll: true }));
    } else focusQuestion();
  }

  function openPanel(name: 'help' | 'stats' | 'audio' | 'log' | 'review', trigger: HTMLButtonElement) {
    dialogTrigger.current = trigger;
    setPanel(name);
    if (name === 'log') expeditionAudio.log();
    if (name === 'review') setReviewIndex(0);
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

  const reviewPrompt = complete ? bank.get(round?.ids[reviewIndex] ?? '') : undefined;
  const reviewAttempt = round?.answers[reviewIndex];
  const reviewAnswer = reviewPrompt && matchedAnswer(reviewPrompt.id, reviewAttempt);
  const reviewSample = reviewAnswer || reviewPrompt?.answers.find(item => item.rank === 0);
  const example = prompt?.answers.find(item => item.rank === 0);
  return (
    <div className={styles.shell} data-landing={landing} onClickCapture={event => {
      const target = (event.target as Element).closest('button, summary');
      if (!target || target.matches('[type="submit"], [aria-label="Sound"], [data-cue]')) return;
      expeditionAudio.tap();
    }}>
      <header className={styles.header}>
        <a href="/" className={styles.back}><ArrowLeft size={16} aria-hidden="true" /><span>OpenByte</span></a>
        {!landing && <h1 className={styles.miniWordmark}>ByteDepth</h1>}
        <div className={styles.tools}>
          <button type="button" onClick={event => openPanel('help', event.currentTarget)} aria-label="How to play" title="How to play"><Question size={20} aria-hidden="true" /></button>
          <button className={styles.logTool} data-cue="log" type="button" onClick={event => openPanel('log', event.currentTarget)}>Log</button>
          <button type="button" onClick={event => openPanel('stats', event.currentTarget)} aria-label="Statistics" title="Statistics"><ChartBar size={20} aria-hidden="true" /></button>
          <button type="button" onClick={event => openPanel('audio', event.currentTarget)} aria-label="Audio settings" title="Audio settings"><SlidersHorizontal size={20} aria-hidden="true" /></button>
          <button type="button" onClick={toggleSound} aria-label="Sound" aria-pressed={progress.sound} title={progress.sound ? 'Mute sound' : 'Enable sound'}>{progress.sound ? <SpeakerHigh size={20} aria-hidden="true" /> : <SpeakerSlash size={20} aria-hidden="true" />}</button>
        </div>
      </header>
      <main className={styles.main}>
        {!landing && <div className={styles.modeBar}>
          <div className={styles.modes} role="group" aria-label="Game mode">
            <button type="button" aria-pressed={mode === 'daily'} onClick={() => setMode('daily')}><CalendarBlank size={18} aria-hidden="true" /> Daily</button>
            <button type="button" aria-pressed={mode === 'unlimited'} onClick={() => setMode('unlimited')}><InfinityIcon size={20} aria-hidden="true" /> Unlimited</button>
          </div>
          {mode === 'daily' && <div className={styles.countdown}><span>Daily resets in</span><span>{now === null ? '––:––:––' : nextDaily(now)}</span></div>}
        </div>}
        <section className={styles.game} aria-label="Current round" data-phase={!round ? 'landing' : complete ? 'results' : outcome ? 'reveal' : 'question'}>
          <JourneyWorld points={points} landing={landing} complete={complete} urgency={urgency} reaction={outcome ? { key: index, points: rank?.points ?? 0, entered } : undefined} />
          {!round ? <>
            <div className={styles.titlePlate}>
              <h1>Byte<span>Depth</span></h1>
              <p>Tech trivia with Tern</p>
            </div>
            <div className={styles.launch}>
              {retired && <p className={styles.rollover}>{oldUnlimited ? 'New, easier tech questions are ready in Unlimited. Your completed scores and discoveries are saved.' : 'A new Daily has arrived. Unlimited is ready for a fresh set of questions.'}</p>}
              <div className={styles.launchActions} role="group" aria-label="Start a round">
                <div className={styles.launchChoice}>
                  <button type="button" className={styles.launchKey} aria-describedby="byte-daily-description" disabled={now === null} onClick={() => start('daily')}>
                    <CalendarBlank size={24} aria-hidden="true" /><strong>Play Daily</strong><ArrowRight className={styles.launchArrow} size={18} aria-hidden="true" />
                  </button>
                  <small id="byte-daily-description">{daily?.answers.length === ROUND_SIZE ? 'View today’s result' : daily ? 'Resume today’s round' : 'One shared round each day'}</small>
                </div>
                <div className={styles.launchChoice}>
                  <button type="button" className={styles.launchKey} aria-describedby="byte-unlimited-description" disabled={now === null} onClick={() => start('unlimited')}>
                    <InfinityIcon size={25} aria-hidden="true" /><strong>Play Unlimited</strong><ArrowRight className={styles.launchArrow} size={18} aria-hidden="true" />
                  </button>
                  <small id="byte-unlimited-description">{progress.unlimited && !retired && progress.unlimited.answers.length < ROUND_SIZE ? 'Resume your round' : 'Fresh questions every round'}</small>
                </div>
              </div>
              <div className={styles.launchFoot}><span>7 prompts per round</span><div className={styles.countdown}><span>Daily resets in</span><span>{now === null ? '--:--:--' : nextDaily(now)}</span></div></div>
            </div>
          </> : complete ? <div className={styles.results}>
            <header className={styles.resultHeader}><FlagCheckered size={21} aria-hidden="true" /><h2 ref={results} tabIndex={-1}>Round complete</h2><span>{mode === 'daily' ? 'Daily' : 'Unlimited'}</span></header>
            <div className={styles.resultReadout}>
              <p className={styles.finalScore}>{points} <span>/ {MAX_SCORE}</span></p>
              <div className={styles.destination}><span>Sector {location.index + 1} of 7 reached</span><strong>{location.world.name}</strong>
                <p>{points === MAX_SCORE ? 'Tern reached maximum depth.' : `${round.answers.filter(item => item.answerId).length} of ${ROUND_SIZE} answers recognized`}</p>
              </div>
            </div>
            <div className={styles.resultTiles} aria-label="Answer rarities">{round.answers.map((item, i) => {
              const found = matchedAnswer(round.ids[i], item);
              return <span key={round.ids[i]} style={found ? rankStyle(found.rank) : undefined}
                role="img" aria-label={`Prompt ${i + 1}: ${found ? ranks[found.rank].name : item.mark}`}>{found ? ranks[found.rank].icon : '–'}</span>;
            })}</div>
            <div className={styles.actions}>
              <button className={styles.primary} type="button" onClick={copyResult}>{copied ? 'Copied!' : 'Copy result'}</button>
              <button className={styles.secondary} type="button" onClick={() => start('unlimited')}>{mode === 'daily' ? 'Play Unlimited' : 'New round'} <ArrowRight size={17} aria-hidden="true" /></button>
            </div>
            {manualShare && <textarea className={styles.shareText} aria-label="Shareable result" readOnly value={shareResult(round, mode, day)} onFocus={event => event.currentTarget.select()} />}
            <button className={styles.quiet} type="button" onClick={event => openPanel('review', event.currentTarget)}>Review answers</button>
          </div> : prompt && <div className={styles.console}>
            <div className={styles.progressBar}>
              <div className={styles.questionCount}>
                <span>{`Question ${index + 1} of ${ROUND_SIZE}`}</span>
                <ol className={styles.track} aria-label="Round progress">{round.ids.map((id, i) => {
                  const done = round.answers[i];
                  const item = matchedAnswer(id, done);
                  return <li key={id} data-current={i === index} data-done={Boolean(done)} style={item ? rankStyle(item.rank) : undefined}
                    aria-label={`Prompt ${i + 1}: ${item ? ranks[item.rank].name : done ? done.mark : i === index ? 'current' : 'upcoming'}`}>
                    {item ? ranks[item.rank].icon : done ? '–' : ''}
                  </li>;
                })}</ol>
              </div>
              <span className={styles.score} aria-label="Round score"><span>Score</span><strong><Score value={points} /></strong><span> / {MAX_SCORE}</span></span>
              <div className={styles.clock} data-urgency={urgency}
                data-running={!outcome && progress.timed} style={{ '--time': `${seconds / QUESTION_SECONDS * 100}%` } as CSSProperties}>
                <button type="button" aria-label="Question timer" title={progress.timed ? 'Turn off question timer' : 'Turn on question timer'} aria-pressed={progress.timed} onClick={toggleTimer}>
                  <Timer size={16} aria-hidden="true" />
                </button>
                {progress.timed ? <span role="timer" aria-label="Seconds left">{outcome ? '—' : `${seconds}s`}</span> : <span>Untimed</span>}
              </div>
            </div>
            <div className={styles.stage} key={prompt.id}>
            <p className={styles.category}>{groupLabels[prompt.group]}</p>
            <h2 ref={promptHeading} tabIndex={-1} id="current-prompt">{prompt.title}</h2>
            {!outcome && <p className={styles.promptHint}><span id="prompt-hint">{prompt.hint}</span> <span data-known-answers>• {prompt.answers.length.toLocaleString('en-US')} known answers</span>{example && <span id="prompt-example" className={styles.promptExample}>Example: <strong>{example.answer}</strong></span>}</p>}
            {outcome ? <>
              <div className={`${styles.reveal} ${answer ? styles[`rank${answer.rank}`] : ''}`} style={answer ? rankStyle(answer.rank) : undefined} role="status">
                <div className={styles.revealBadge}><span aria-hidden="true" className={styles.rankGlyph}>{rank?.icon ?? '–'}</span><strong>{rank?.name ?? (outcome.mark === 'skipped' ? 'Skipped' : outcome.mark === 'timeout' ? 'Time’s up' : 'Answer not recognized')}</strong><b>{rank ? `+${rank.points}` : '0'} pts</b></div>
                {answer ? <><h3>{answer.answer}</h3>{outcome.mark === 'corrected' && <p className={styles.corrected}>Spelling corrected from “{outcome.guess}”.</p>}<p>{answer.explanation}</p><LearnMore source={answer.source ?? prompt.source} topic={!answer.source} /></>
                  : example && <><p>{outcome.mark === 'skipped' || outcome.mark === 'timeout' ? 'Here’s one answer you could give.' : `“${outcome.guess}” isn’t in our answer list for this prompt.`}</p><p><strong>Example: {example.answer}.</strong> {example.explanation}</p><LearnMore source={example.source ?? prompt.source} topic={!example.source} /></>}
              </div>
              {entered && <p className={styles.arrival}><span aria-hidden="true">◆</span> Arrived at <strong>{location.world.name}</strong></p>}
              <div className={styles.revealActions}>
                <button ref={next} className={styles.primary} type="button" data-cue={index + 1 === ROUND_SIZE ? 'finish' : undefined} onClick={advance}>{index + 1 === ROUND_SIZE ? 'See results' : 'Next prompt'} <ArrowRight size={18} aria-hidden="true" /></button>
                {!answer && outcome.guess && <ReportAnswer key={outcome.guess} question={prompt.title} guess={outcome.guess} />}
              </div>
            </> : <form className={styles.form} onSubmit={event => { event.preventDefault(); submit(); }}>
              <label className={styles.srOnly} htmlFor="byte-answer">Your answer</label>
              <div className={styles.answerRow}>
                <div className={styles.answerSlot}><span aria-hidden="true">›</span><input ref={input} id="byte-answer" inputMode="text" enterKeyHint="go" value={guess} onChange={event => { setGuess(event.target.value); setCorrection(null); }}
                  onKeyDown={event => { if (event.key === 'Enter' && event.repeat) event.preventDefault(); }} autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={120} placeholder="Type one answer" aria-describedby={`current-prompt prompt-hint${example ? ' prompt-example' : ''}`} /></div>
                <button className={styles.primary} type="submit" disabled={!guess.trim()}>{correction ? 'Confirm answer' : 'Submit'} <ArrowBendDownLeft size={17} aria-hidden="true" /></button>
              </div>
              <div className={styles.retry} role="status">{correction ? <div className={styles.correctionCard} key={correction.guess}>
                <strong>{reactionFor(correction.guess, correctionReactions)}</strong>
                <span className={styles.correctionWords}><del>{correction.guess}</del><span aria-hidden="true"> → </span><b>{guess}</b></span>
                <span>Confirm answer or keep editing. Your score is still a secret.</span>
              </div> : retry && <>“{retry}” isn’t in our answer list. Try another answer—valid alternatives may be missing. <ReportAnswer key={retry} question={prompt.title} guess={retry} /></>}</div>
              <button className={styles.quiet} type="button" data-cue="skip"  onClick={() => submit('skip')}>Skip prompt</button>
            </form>}
            </div>
          </div>}
        </section>
        <footer className={styles.footer}>A free game by <a href="/">OpenByte</a><span aria-hidden="true">·</span><a href="/classes/">Explore classes</a></footer>
      </main>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="byte-dialog-title" onClose={() => dialogTrigger.current?.focus()} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className={styles.dialogInner}>
          <div className={styles.dialogHead}><h2 id="byte-dialog-title" ref={dialogTitle} tabIndex={-1}>{panel === 'help' ? 'How to play' : panel === 'audio' ? 'Audio settings' : panel === 'log' ? 'Discovery Log' : panel === 'review' ? 'Review answers' : 'Your statistics'}</h2><button type="button" aria-label="Close" onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true" /></button></div>
          {panel === 'log' ? <DiscoveryLog entries={progress.discoveries} /> : panel === 'review' ? <>
            {reviewPrompt && reviewSample && <div className={styles.reviewPages}>
              <div className={styles.reviewSteps} role="group" aria-label="Review question">
                {Array.from({ length: ROUND_SIZE }, (_, i) => <button key={i} type="button" aria-current={i === reviewIndex ? 'step' : undefined} onClick={() => setReviewIndex(i)}>{i + 1}</button>)}
              </div>
              <p role="status">Question {reviewIndex + 1} of {ROUND_SIZE}</p>
              <h3>{reviewPrompt.title}</h3>
              <p>{reviewAnswer ? ranks[reviewAnswer.rank].name + ' · ' + ranks[reviewAnswer.rank].points + ' pts' : reviewAttempt?.mark === 'timeout' ? 'Time’s up · Example answer' : reviewAttempt?.mark === 'skipped' ? 'Skipped · Example answer' : 'Unrecognized answer · Example answer'}</p>
              {reviewAttempt?.guess && (!reviewAnswer || reviewAttempt.mark === 'corrected') && <p>You entered “{reviewAttempt.guess}”.</p>}
              {!reviewAnswer && reviewAttempt?.guess && <ReportAnswer key={reviewPrompt.id + reviewAttempt.guess} question={reviewPrompt.title} guess={reviewAttempt.guess} />}
              <p><strong>{reviewSample.answer}</strong> {reviewSample.explanation}</p>
              <LearnMore source={reviewSample.source ?? reviewPrompt.source} topic={!reviewSample.source} />
            </div>}
          </> : panel === 'help' ? <>
            <p>Give one answer to each of seven prompts. Common answers count. Less obvious answers earn more, up to 700 points in either mode. Rankings are curated, not measured player popularity.</p>
            <ul><li>Keep trying until you find a valid answer, skip, or run out of time. A retry keeps the same timer and score.</li><li>Exact answers and common abbreviations (like JS) submit immediately. Tern can decode playful spellings and typos; confirm or edit any suggestion. The clock keeps running.</li><li>If your valid answer is missing, use Report answer. Reports are reviewed before the answer list changes.</li><li>Each question has {QUESTION_SECONDS} seconds. Select the timer to play untimed. Your setting also applies to Daily.</li><li>Daily resets at midnight Eastern Time. Finish consecutive Daily rounds to build a streak.</li></ul>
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
