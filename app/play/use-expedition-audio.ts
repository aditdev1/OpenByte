'use client';

import { useCallback, useEffect, useRef } from 'react';
import type { AudioMix } from '../../lib/bytedepth/audio-mix';
import type { Rank } from '../../lib/bytedepth/ranks';
import type { SectorId } from '../../lib/bytedepth/sector-notes';
import { ExpeditionAudio } from './expedition-audio';

export function useExpeditionAudio(enabled: boolean, sector: SectorId, mix: AudioMix) {
  const audio = useRef<ExpeditionAudio | null>(null);
  const current = useRef(sector);
  const levels = useRef(mix);

  const mute = useCallback(() => {
    const active = audio.current;
    audio.current = null;
    if (active) void active.close().catch(() => {});
  }, []);

  const activate = useCallback(() => {
    if (document.hidden) return;
    try {
      const active = audio.current ??= new ExpeditionAudio(levels.current);
      active.playSector(current.current);
      void active.resume().catch(() => {});
    } catch { /* Audio is optional. The game works without Web Audio. */ }
  }, []);

  useEffect(() => {
    levels.current = mix;
    audio.current?.setMix(mix);
  }, [mix]);

  useEffect(() => {
    current.current = sector;
    if (enabled) audio.current?.playSector(sector);
  }, [enabled, sector]);

  useEffect(() => {
    if (!enabled) {
      mute();
      return;
    }
    const gesture = () => {
      activate();
      removeGestures();
    };
    const removeGestures = () => {
      window.removeEventListener('pointerdown', gesture);
      window.removeEventListener('keydown', gesture);
    };
    const visibility = () => {
      const active = audio.current;
      if (active) void (document.hidden ? active.suspend() : active.resume()).catch(() => {});
    };
    if (!audio.current) {
      window.addEventListener('pointerdown', gesture);
      window.addEventListener('keydown', gesture);
    }
    document.addEventListener('visibilitychange', visibility);
    return () => {
      removeGestures();
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [activate, enabled, mute]);

  useEffect(() => mute, [mute]);
  return {
    activate, mute,
    tap: () => audio.current?.playTap(),
    answer: (rank?: Rank, unlocked?: boolean, clutch?: boolean) => audio.current?.playAnswer(rank, unlocked, clutch),
    correction: () => audio.current?.playCorrection(),
    tick: (seconds: number) => audio.current?.playTick(seconds),
    log: () => audio.current?.playLog(),
    finish: () => audio.current?.playFinish(),
  };
}
