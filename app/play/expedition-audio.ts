import type { AudioMix } from '../../lib/bytedepth/audio-mix';
import type { Rank } from '../../lib/bytedepth/ranks';
import { ANSWER_MELODIES, ARRIVAL_MELODIES, BEAT, SCORE } from './expedition-score';
import type { SectorId } from '../../lib/bytedepth/sector-notes';

// Rate, timbre, and pitches give each environment its own low-volume bed.
const profiles = {
  launch:  { pitch: 73, overtone: 146, noise: 710, rate: .17, wave: 'sine' },
  copper:  { pitch: 54, overtone: 161, noise: 270, rate: 1.15, wave: 'triangle' },
  crystal: { pitch: 110, overtone: 331, noise: 1200, rate: .38, wave: 'sine' },
  relay:   { pitch: 43, overtone: 96, noise: 560, rate: .72, wave: 'sine' },
  orbit:   { pitch: 84, overtone: 211, noise: 410, rate: .12, wave: 'sine' },
  archive: { pitch: 59, overtone: 236, noise: 840, rate: .54, wave: 'triangle' },
  core:    { pitch: 38, overtone: 114, noise: 190, rate: .85, wave: 'triangle' },
} as const;

interface Ambience {
  id: SectorId;
  fade: GainNode;
  sources: AudioScheduledSourceNode[];
  nodes: AudioNode[];
}

export class ExpeditionAudio {
  private readonly context = new AudioContext();
  private readonly noise = this.context.createBuffer(1, this.context.sampleRate * 3, this.context.sampleRate);
  private ambience: Ambience | undefined;
  private readonly music = this.context.createGain();
  private readonly effects = this.context.createGain();
  private interval: ReturnType<typeof setInterval> | undefined;
  private bar = 0;
  private nextBar = 0;
  private tapIndex = 0;
  private answerIndex = 0;
  private lastTap = -1;

  constructor(mix: AudioMix) {
    this.music.gain.value = mix.music / 100;
    this.effects.gain.value = mix.effects / 100;
    this.music.connect(this.context.destination);
    this.effects.connect(this.context.destination);
    const samples = this.noise.getChannelData(0);
    // Wrap the noise into a loop with no transient at the seam.
    for (let i = 0; i < samples.length; i++) {
      samples[i] = (Math.random() * 2 - 1) * Math.min(1, i / 160, (samples.length - 1 - i) / 160);
    }
  }

  async resume() {
    if (this.context.state === 'closed') return;
    await this.context.resume();
    if (this.context.state === 'running' && !this.interval) {
      this.scheduleMusic();
      this.interval = setInterval(() => this.scheduleMusic(), 220);
    }
  }

  async suspend() {
    this.stopScheduling();
    if (this.context.state === 'running') await this.context.suspend();
  }

  async close() {
    this.stopScheduling();
    if (this.context.state !== 'closed') await this.context.close();
  }

  playSector(id: SectorId) {
    const ctx = this.context;
    if (this.ambience?.id === id || ctx.state === 'closed') return;
    const t = ctx.currentTime;
    const previous = this.ambience;
    if (previous) {
      const volume = previous.fade.gain;
      if (typeof volume.cancelAndHoldAtTime === 'function') volume.cancelAndHoldAtTime(t);
      else {
        const level = volume.value;
        volume.cancelScheduledValues(t);
        volume.setValueAtTime(level, t);
      }
      previous.fade.gain.linearRampToValueAtTime(0, t + .65);
      for (const source of previous.sources) source.stop(t + .68);
      previous.sources[0].onended = () => previous.nodes.forEach(node => node.disconnect());
    }

    const profile = profiles[id];
    const fade = ctx.createGain();
    fade.gain.setValueAtTime(0, t);
    fade.gain.linearRampToValueAtTime(.11, t + .8);
    fade.connect(this.effects);

    const bed = ctx.createOscillator();
    bed.type = profile.wave;
    bed.frequency.value = profile.pitch;
    const bedLevel = ctx.createGain();
    bedLevel.gain.value = .16;
    bed.connect(bedLevel).connect(fade);

    const overtone = ctx.createOscillator();
    overtone.frequency.value = profile.overtone;
    const overtoneLevel = ctx.createGain();
    overtoneLevel.gain.value = .049;
    overtone.connect(overtoneLevel).connect(fade);

    const noise = ctx.createBufferSource();
    noise.buffer = this.noise;
    noise.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = profile.noise;
    band.Q.value = .65;
    const noiseLevel = ctx.createGain();
    noiseLevel.gain.value = .14;
    noise.connect(band).connect(noiseLevel).connect(fade);

    const pulse = ctx.createOscillator();
    pulse.frequency.value = profile.rate;
    const pulseLevel = ctx.createGain();
    pulseLevel.gain.value = .035;
    pulse.connect(pulseLevel);
    pulseLevel.connect(overtoneLevel.gain);
    pulseLevel.connect(noiseLevel.gain);

    const sources = [bed, overtone, noise, pulse];
    sources.forEach(source => source.start(t));
    this.ambience = { id, fade, sources, nodes: [...sources, fade, bedLevel, overtoneLevel, band, noiseLevel, pulseLevel] };
  }

  setMix({ music, effects }: AudioMix) {
    const now = this.context.currentTime;
    this.music.gain.setTargetAtTime(music / 100, now, .025);
    this.effects.gain.setTargetAtTime(effects / 100, now, .025);
  }

  private stopScheduling() {
    clearInterval(this.interval);
    this.interval = undefined;
  }

  private scheduleMusic() {
    const ctx = this.context;
    if (ctx.state !== 'running') return;
    if (this.nextBar < ctx.currentTime) this.nextBar = ctx.currentTime + .07;
    if (this.nextBar > ctx.currentTime + .35) return;
    const start = this.nextBar;
    const phrase = SCORE[this.bar++ % SCORE.length];
    this.nextBar += BEAT * 4;
    this.note(phrase.bass, start, 2.65, .12, this.music);
    phrase.chord.forEach((pitch, i) => this.note(pitch, start + .12 + i * .08, 2.4, .042, this.music));
    for (const [beat, pitch] of phrase.melody) this.note(pitch, start + beat * BEAT, .83, .08, this.music);
  }

  private note(pitch: number, t: number, duration: number, volume: number, bus: GainNode, wave: OscillatorType = 'sine') {
    const ctx = this.context;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = wave;
    oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
    gain.gain.setValueAtTime(.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + Math.min(.09, duration * .15));
    gain.gain.exponentialRampToValueAtTime(.0001, t + duration);
    oscillator.connect(gain).connect(bus);
    oscillator.start(t);
    oscillator.stop(t + duration + .01);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
  }

  playTap() {
    if (this.context.state !== 'running') return;
    const t = this.context.currentTime;
    if (t - this.lastTap < .065) return;
    this.lastTap = t;
    const pitch = [69, 74, 71][this.tapIndex++ % 3];
    this.note(pitch - 12, t, .075, .041, this.effects, 'triangle');
    this.note(pitch, t + .025, .13, .026, this.effects);
  }

  playAnswer(rank?: Rank, unlocked = false, clutch = false) {
    const ctx = this.context;
    if (ctx.state !== 'running') return;
    const t = ctx.currentTime;
    if (rank === undefined) {
      this.note(57, t, .2, .045, this.effects, 'triangle');
      this.note(54, t + .10, .28, .034, this.effects);
      return;
    }
    const variant = this.answerIndex++ % 3;
    const melody = ANSWER_MELODIES[rank][variant];
    melody.forEach((pitch, i) => this.note(pitch, t + i * (.081 + variant * .009), i === melody.length - 1 ? .39 : .24, i === 0 ? .055 : .074, this.effects, i === 0 ? 'triangle' : 'sine'));
    if (clutch) this.note(86, t + .06, .4, .053, this.effects);
    if (unlocked) {
      const arrival = t + .28 + melody.length * .088;
      this.note(50, arrival, .57, .068, this.effects, 'triangle');
      ARRIVAL_MELODIES[variant].forEach((pitch, i) => this.note(pitch + 12, arrival + i * .12, .51, .054, this.effects));
    }
  }

  playCorrection() {
    if (this.context.state !== 'running') return;
    const t = this.context.currentTime;
    [64, 71, 76].forEach((pitch, i) => this.note(pitch, t + i * .07, .2, .042, this.effects, 'sine'));
  }

  playTick(seconds: number) {
    if (this.context.state !== 'running') return;
    const t = this.context.currentTime;
    this.note(seconds === 10 ? 62 : 72 - seconds, t, .14, .037, this.effects, 'triangle');
  }

  playLog() {
    if (this.context.state !== 'running') return;
    const now = this.context.currentTime;
    this.note(62, now, .16, .052, this.effects, 'triangle');
    this.note(69, now + .09, .28, .045, this.effects);
  }

  playFinish() {
    if (this.context.state !== 'running') return;
    const t = this.context.currentTime;
    [50, 57, 62, 66].forEach((pitch, i) => this.note(pitch, t + i * .11, .7, .068, this.effects));
    [69, 74].forEach(pitch => this.note(pitch, t + .48, .73, .072, this.effects));
  }
}
