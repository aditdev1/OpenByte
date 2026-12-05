'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, CalendarBlank, ChartBar, Check, CircleNotch, Clock, Infinity as InfinityIcon,
  Question, SpeakerHigh, SpeakerSlash, Stack, X } from '@phosphor-icons/react';
import { ranks } from '../../lib/bytedepth/questions';
import { bank, dailyRound, dayKey, isCorrect, MAX_SCORE, nextDaily, recognize,
  ROUND_SIZE, roundCeiling, roundScore, shareResult, unlimitedRound, type Mode, type Outcome, type Round } from '../../lib/bytedepth/game';
import { decodeProgress, freshProgress, personalStats, recordUnlimited, STORAGE_KEY, type Progress } from '../../lib/bytedepth/storage';
import styles from './play.module.css';

const formatRank = (rank: number) => ({ '--rank': ranks[rank].color, '--reveal': `${220 + rank * 105}ms` }) as CSSProperties;

function Score({ value }: { value: number }) {
  const previous = useRef(0);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const startValue = previous.current;
    previous.current = value;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(1, (now - start) / 380);
      setDisplay(Math.round(startValue + (value - startValue) * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <><span className={styles.srOnly}>{value} points</span><span aria-hidden="true">{String(display).padStart(3, '0')}</span></>;
}

export function ByteDepth() {
  const [now, setNow] = useState<number | null>(null);
  const [progress, setProgress] = useState<Progress>(freshProgress);
  const [mode, setMode] = useState<Mode>('daily');
  const [guess, setGuess] = useState('');
  const [feedback, setFeedback] = useState<number | null>(null);
  const [panel, setPanel] = useState<'help' | 'stats'>('help');
  const [copied, setCopied] = useState(false);
  const [manualShare, setManualShare] = useState(false);
  const [notice, setNotice] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const results = useRef<HTMLHeadingElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const day = now === null ? '' : dayKey(now);
  const active = useMemo(() => day ? dailyRound(day) : [], [day]);
  const pin = progress.unlimited;
  const retired = Boolean(pin && pin.ids.some(id => active.includes(id)));
  const daily = progress.daily[day] ?? { ids: active, answers: [] };
  const round = mode === 'daily' ? daily : retired ? null : pin;
  const complete = Boolean(round && round.answers.length === ROUND_SIZE && feedback === null);
  const step = feedback ?? round?.answers.length ?? 0;
  const question = round ? bank.get(round.ids[step]) : undefined;
  const outcome = feedback === null ? undefined : round?.answers[feedback];
  const stats = useMemo(() => day ? personalStats(progress, day) : null, [day, progress]);

  useEffect(() => {
    try { setProgress(decodeProgress(localStorage.getItem(STORAGE_KEY))); } catch { /* Play still works. */ }
    const sync = () => setNow(Date.now());
    sync();
    const timer = window.setInterval(sync, 1000);
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setProgress(decodeProgress(event.newValue));
        setFeedback(null);
        setGuess('');
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('storage', onStorage);
      void audio.current?.close();
    };
  }, []);

  const roundIdentity = mode === 'daily' ? day : retired ? '' : pin?.ids.join(',');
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
    } catch { /* Use in-memory progress. */ }
    const updated = update(base);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)); } catch { /* Use in-memory progress. */ }
    setProgress(updated);
  }

  function tone(correct: boolean, rank: number) {
    if (!progress.sound) return;
    try {
      const context = audio.current ??= new AudioContext();
      void context.resume().catch(() => {});
      const notes = correct ? [392, 523, 659, 784].slice(0, 2 + Math.floor(rank / 2)) : [220];
      notes.forEach((frequency, index) => {
        const time = context.currentTime + index * .075;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(.065, time);
        gain.gain.exponentialRampToValueAtTime(.001, time + .15);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(time);
        oscillator.stop(time + .16);
      });
    } catch { /* Audio is optional. */ }
  }

  function playUnlimited(singularity = false) {
    const current = Date.now();
    setNow(current);
    commit(value => ({ ...value, unlimited: { ids: unlimitedRound(dayKey(current), singularity), answers: [] } }));
    setFeedback(null);
    setGuess('');
    setNotice('');
    setCopied(false);
    setManualShare(false);
    requestAnimationFrame(() => input.current?.focus());
  }

  function submit(skip: boolean) {
    if (!round || !question || outcome || (!skip && !guess.trim())) return;
    const currentDay = dayKey();
    if (currentDay !== day && (mode === 'daily' || round.ids.some(id => dailyRound(currentDay).includes(id)))) {
      setNow(Date.now());
      setNotice('A new Daily challenge is available.');
      return;
    }
    const submitted = skip ? '' : guess.trim();
    const answer: Outcome = { mark: skip ? 'skipped' : recognize(question.id, submitted), guess: submitted };
    let recorded = false;
    commit(value => {
      const latest = mode === 'daily' ? value.daily[day] ?? round : value.unlimited;
      if (!latest || latest.ids.some((id, i) => id !== round.ids[i]) || latest.answers.length !== step) return value;
      recorded = true;
      if (mode === 'unlimited') return recordUnlimited(value, latest, answer);
      return { ...value, daily: { ...value.daily, [day]: { ...latest, answers: [...latest.answers, answer] } } };
    });
    if (!recorded) return;
    setFeedback(step);
    tone(isCorrect(answer.mark), question.rank);
    requestAnimationFrame(() => nextButton.current?.focus());
  }

  function advance() {
    setFeedback(null);
    setGuess('');
    requestAnimationFrame(() => (round?.answers.length === ROUND_SIZE ? results.current : input.current)?.focus());
  }

  function openPanel(name: 'help' | 'stats') {
    setPanel(name);
    dialog.current?.showModal();
  }

  async function copyResult() {
    if (!round) return;
    try {
      await navigator.clipboard.writeText(shareResult(round, mode, day));
      setCopied(true);
    } catch { setManualShare(true); }
  }

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="/" className={styles.back}><ArrowLeft size={16} aria-hidden="true" /> OpenByte</a>
          <div className={styles.tools}>
            <button type="button" onClick={() => openPanel('help')} aria-label="How to play"><Question size={19} aria-hidden="true" /><span>How to play</span></button>
            <button type="button" onClick={() => openPanel('stats')} aria-label="Statistics"><ChartBar size={19} aria-hidden="true" /><span>Statistics</span></button>
            <button type="button" onClick={() => commit(value => ({ ...value, sound: !value.sound }))} aria-label="Sound" aria-pressed={progress.sound} title={progress.sound ? 'Mute sound' : 'Enable sound'}>
              {progress.sound ? <SpeakerHigh size={19} aria-hidden="true" /> : <SpeakerSlash size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <main className={styles.main}>
        <section className={styles.intro} aria-labelledby="game-title">
          <div className={styles.introArt} aria-hidden="true">
            {[0, 1, 2, 3, 4].map(i => <i key={i} style={{ '--layer': i } as CSSProperties} />)}
            <span className={styles.artSpark}>✦</span>
          </div>
          <div className={styles.introContent}>
            <div className={styles.eyebrow}><Stack size={17} weight="fill" aria-hidden="true" /> OPENBYTE ARCADE</div>
            <h1 id="game-title">Byte<span>Depth</span></h1>
            <p>Seven questions. Go deeper into technology.</p>
          </div>
          <div className={styles.modeBar}>
            <div className={styles.modes} role="group" aria-label="Game mode">
              <button type="button" aria-pressed={mode === 'daily'} onClick={() => { setMode('daily'); setNotice(''); }}><CalendarBlank size={19} aria-hidden="true" /> Daily</button>
              <button type="button" aria-pressed={mode === 'unlimited'} onClick={() => { setMode('unlimited'); setNotice(''); }}><InfinityIcon size={21} aria-hidden="true" /> Unlimited</button>
            </div>
            {mode === 'daily' && <div className={styles.countdown}><Clock size={16} aria-hidden="true" /><span>Next Daily</span> <time>{now === null ? '––:––:––' : nextDaily(now)}</time></div>}
          </div>
        </section>
        <div className={styles.layout}>
          <section className={styles.console} aria-label="Current round">
            <div className={styles.consoleTop}>
              <span><i aria-hidden="true" /> {mode === 'daily' ? 'Daily challenge' : 'Unlimited round'}</span>
              <span>{mode === 'daily' ? day || 'UTC' : round ? `${roundCeiling(round.ids)} points available` : 'Free play'}</span>
            </div>
            {notice && <p role="status" className={styles.notice}>{notice}</p>}
            {now === null ? <div className={styles.stage}><p><CircleNotch size={18} aria-hidden="true" /> Preparing the challenge…</p></div>
              : complete && round ? (
                <div className={styles.stage}>
                  <p className={styles.kicker}>ROUND COMPLETE</p>
                  <h2 ref={results} tabIndex={-1}>Dive complete.</h2>
                  <p>You earned <strong>{roundScore(round)} / {roundCeiling(round.ids)} points</strong> and solved {round.answers.filter(a => isCorrect(a.mark)).length} of {ROUND_SIZE} clues.</p>
                  <div className={styles.resultTiles} aria-label="Round results">
                    {round.answers.map((answer, i) => <span title={`Question ${i + 1}: ${isCorrect(answer.mark) ? 'correct' : answer.mark}`} key={round.ids[i]} style={isCorrect(answer.mark) ? formatRank(bank.get(round.ids[i])!.rank) : undefined}>{isCorrect(answer.mark) ? ranks[bank.get(round.ids[i])!.rank].icon : '×'}</span>)}
                  </div>
                  <div className={styles.controls}>
                    <button className={styles.primary} type="button" onClick={copyResult}>{copied ? 'Copied!' : 'Copy result'}</button>
                    <button className={styles.secondary} type="button" onClick={() => mode === 'daily' ? setMode('unlimited') : commit(value => ({ ...value, unlimited: null }))}>{mode === 'daily' ? 'Play Unlimited' : 'Choose next round'} <ArrowRight size={17} aria-hidden="true" /></button>
                  </div>
                  {manualShare && <textarea className={styles.shareText} aria-label="Shareable result" readOnly value={shareResult(round, mode, day)} onFocus={event => event.currentTarget.select()} />}
                  <details className={styles.review}><summary>Review all answers</summary><ol>{round.ids.map((id, i) => { const item = bank.get(id)!; return <li key={id}><strong>{item.answer}</strong> · {round.answers[i].mark}<p>{item.clue}</p><p>{item.explanation}</p><a href={item.source}>Reference</a></li>; })}</ol></details>
                </div>
              ) : question ? (
                <div key={question.id} className={styles.stage}>
                  <div className={styles.questionMeta}>
                    <span className={styles.kicker}>QUESTION {String(step + 1).padStart(2, '0')} <span>/ {String(ROUND_SIZE).padStart(2, '0')}</span></span>
                    <span className={styles.pill} style={formatRank(question.rank)}><b aria-hidden="true">{ranks[question.rank].icon}</b> {ranks[question.rank].name} · {ranks[question.rank].points} pts</span>
                  </div>
                  <p className={styles.category}>{question.category}</p>
                  <h2 id="current-clue">{question.clue}</h2>
                  {outcome ? (
                    <div className={`${styles.feedback} ${styles[`effect${question.rank}`]}`} style={formatRank(question.rank)} role="status">
                      <p className={styles.feedbackLabel}>{isCorrect(outcome.mark) ? <Check size={17} aria-hidden="true" /> : <X size={17} aria-hidden="true" />}
                        {outcome.mark === 'corrected' ? `Spelling corrected · +${ranks[question.rank].points} pts` : outcome.mark === 'correct' ? `Correct · +${ranks[question.rank].points} pts` : outcome.mark === 'skipped' ? 'Skipped · 0 pts' : 'Answer not recognized · 0 pts'}</p>
                      {outcome.mark === 'corrected' && <p className={styles.correction}>“{outcome.guess}” → “{question.answer}”</p>}
                      <strong>{question.answer}</strong>
                      <p>{question.explanation} <a href={question.source}>Reference</a></p>
                      <button ref={nextButton} className={styles.primary} type="button" onClick={advance}>{step + 1 === ROUND_SIZE ? 'See results' : 'Next question'} <ArrowRight size={17} aria-hidden="true" /></button>
                    </div>
                  ) : (
                    <form className={styles.form} onSubmit={(event: FormEvent) => { event.preventDefault(); submit(false); }}>
                      <label htmlFor="byte-answer">Your answer</label>
                      <div className={styles.answerRow}>
                        <input ref={input} id="byte-answer" value={guess} onChange={event => setGuess(event.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={120} placeholder="Type a technology term…" aria-describedby="current-clue" />
                        <button className={styles.primary} type="submit" disabled={!guess.trim()}>Submit <ArrowRight size={17} aria-hidden="true" /></button>
                      </div>
                      <button className={styles.skip} type="button" onClick={() => submit(true)}>Skip question</button>
                    </form>
                  )}
                </div>
              ) : (
                <div className={styles.stage}>
                  <p className={styles.kicker}>UNLIMITED MODE</p>
                  <h2>Choose your depth.</h2>
                  <p>{retired ? 'Today’s Daily overlaps your old round. Start a fresh set of clues.' : 'Play a mixed round or take on seven specialist clues for a shot at 700 points.'}</p>
                  <div className={styles.controls}>
                    <button type="button" className={styles.primary} onClick={() => playUnlimited()}>Start mixed round <ArrowRight size={17} aria-hidden="true" /></button>
                    <button type="button" className={styles.secondary} onClick={() => playUnlimited(true)}>Singularity run</button>
                  </div>
                </div>
              )}
            <div className={styles.progress}>
              <span>Round progress</span>
              <ol aria-label="Question progress">{Array.from({ length: ROUND_SIZE }, (_, i) => {
                const answer = round?.answers[i];
                return <li key={i} data-current={!complete && i === step} data-mark={answer?.mark} aria-label={`Question ${i + 1}: ${answer?.mark ?? (i === step ? 'current' : 'upcoming')}`}>{answer ? isCorrect(answer.mark) ? '✓' : '×' : String(i + 1).padStart(2, '0')}</li>;
              })}</ol>
            </div>
          </section>
          <aside className={styles.sidebar} aria-label="Score and rarity guide">
            <section className={styles.score} aria-labelledby="score-heading">
              <h2 id="score-heading">Round score</h2>
              <div><strong><Score value={round ? roundScore(round) : 0} /></strong><span> / {round?.ids.length ? roundCeiling(round.ids) : MAX_SCORE} pts</span></div>
            </section>
            <section className={styles.ladder} aria-labelledby="ladder-heading">
              <h2 id="ladder-heading">Rarity scale</h2>
              <ol>{ranks.map((rank, i) => <li key={rank.name} style={formatRank(i)} aria-current={question?.rank === i ? 'true' : undefined}><span className={styles.rankIcon} aria-hidden="true">{rank.icon}</span><span>{rank.name}</span><span>{rank.points} <small>pts</small></span></li>)}</ol>
            </section>
          </aside>
        </div>
        <footer className={styles.footer}><span>Free technology trivia by <a href="/">OpenByte</a>.</span><a href="/classes/">Explore OpenByte classes <ArrowRight size={15} aria-hidden="true" /></a></footer>
      </main>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="byte-dialog-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className={styles.dialogInner}>
          <div className={styles.dialogHead}><h2 id="byte-dialog-title">{panel === 'help' ? 'How to play' : 'Your statistics'}</h2><button type="button" aria-label="Close" onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true" /></button></div>
          {panel === 'help' ? <>
            <p>Type a technology term for each of seven clues. Each clue gives you one attempt. You’ll see the answer and an explanation after you submit or skip.</p>
            <ul><li>Verified aliases and some close spelling corrections count. Corrections appear after submission.</li><li>Correct answers earn 10 to 100 points based on rarity. A Singularity run can earn all 700 points.</li><li>Daily resets at midnight UTC. Finish consecutive Daily rounds to build a streak.</li><li>Unlimited draws fresh clues and keeps today’s Daily clues out of the pool. Your progress is saved on this browser.</li></ul>
          </> : stats && <>
            <dl className={styles.statList}><div><dt>Daily streak</dt><dd>{stats.streak} {stats.streak === 1 ? 'day' : 'days'}</dd></div><div><dt>Daily rounds</dt><dd>{stats.daily.rounds}</dd></div><div><dt>Daily high score</dt><dd>{stats.daily.high} pts</dd></div><div><dt>Unlimited rounds</dt><dd>{stats.unlimited.rounds}</dd></div><div><dt>Unlimited high score</dt><dd>{stats.unlimited.high} pts</dd></div><div><dt>Correct answers</dt><dd>{stats.daily.correct + stats.unlimited.correct}</dd></div></dl>
            <h3>Correct answers by rarity</h3>
            <ol className={styles.statRanks}>{ranks.map((rank, i) => <li key={rank.name} style={formatRank(i)}><span>{rank.name}</span><progress value={stats.distribution[i]} max={Math.max(1, ...stats.distribution)} aria-label={`${rank.name} correct answers`} /><strong>{stats.distribution[i]}</strong></li>)}</ol>
          </>}
        </div>
      </dialog>
    </div>
  );
}
