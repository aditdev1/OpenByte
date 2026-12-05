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

  constructor() {
    const samples = this.noise.getChannelData(0);
    // Wrap the noise into a loop with no transient at the seam.
    for (let i = 0; i < samples.length; i++) {
      samples[i] = (Math.random() * 2 - 1) * Math.min(1, i / 160, (samples.length - 1 - i) / 160);
    }
  }

  async resume() {
    if (this.context.state !== 'closed') await this.context.resume();
  }

  async suspend() {
    if (this.context.state === 'running') await this.context.suspend();
  }

  async close() {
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
    fade.connect(ctx.destination);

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

  playAnswer(rank?: number) {
    const ctx = this.context;
    if (ctx.state !== 'running') return;
    const notes = rank === undefined ? [230, 164] : [392, 523, 659, 784].slice(0, 2 + Math.floor(rank / 2));
    notes.forEach((frequency, index) => {
      const t = ctx.currentTime + index * .075;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(.001, t);
      gain.gain.exponentialRampToValueAtTime(.055, t + .025);
      gain.gain.exponentialRampToValueAtTime(.001, t + .18);
      oscillator.connect(gain).connect(ctx.destination);
      oscillator.start(t);
      oscillator.stop(t + .185);
      oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
    });
  }
}
