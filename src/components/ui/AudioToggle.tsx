import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface AudioNodes {
  ctx: AudioContext;
  masterGain: GainNode;
}

export function AudioToggle() {
  const [playing, setPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const audioRef = useRef<AudioNodes | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        void audioRef.current.ctx.close();
        audioRef.current = null;
      }
    };
  }, []);

  async function toggleAudio() {
    if (!audioRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 360;

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      const frequencies = [110, 164.81, 220];
      frequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 1 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        const oscGain = ctx.createGain();
        oscGain.gain.value = idx === 0 ? 0.45 : 0.25;
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
      });

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);
      audioRef.current = { ctx, masterGain };
    }

    const { ctx, masterGain } = audioRef.current;

    if (playing) {
      masterGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
      window.setTimeout(() => {
        if (ctx.state === 'running') {
          void ctx.suspend();
        }
      }, 260);
      setPlaying(false);
    } else {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      masterGain.gain.exponentialRampToValueAtTime(0.032, ctx.currentTime + 0.4);
      setPlaying(true);
    }
  }

  return (
    <button
      type="button"
      onClick={() => void toggleAudio()}
      aria-pressed={playing}
      aria-label={playing ? 'Mute ambient space audio' : 'Play ambient space audio'}
      title={playing ? 'Mute ambient audio' : 'Play ambient space audio'}
      className={`inline-flex h-8 items-center gap-1 rounded-md border px-2 font-mono text-[10px] transition ${
        playing
          ? 'border-accent/45 bg-accent/10 text-accent'
          : 'border-white/10 bg-surface text-ink-secondary hover:border-accent/40 hover:text-ink'
      }`}
    >
      <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
        {[0.45, 0.9, 0.6, 0.75].map((heightRatio, idx) => (
          <span
            key={idx}
            className="w-[2.5px] rounded-full bg-current transition-all duration-200"
            style={{
              height: playing
                ? `${Math.round(heightRatio * 100)}%`
                : '3px',
              animation:
                playing && !shouldReduceMotion
                  ? `hud-pulse ${0.75 + idx * 0.18}s ease-in-out infinite`
                  : undefined,
            }}
          />
        ))}
      </span>
      <span className="hidden xl:inline">{playing ? 'SND:ON' : 'SND'}</span>
    </button>
  );
}
