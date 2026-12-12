import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Music } from 'lucide-react';

interface SpaceAudioEngine {
  ctx: AudioContext;
  masterGain: GainNode;
}

const PAD_VOICES = [
  { freq: 73.42, detune: 0, pan: 0, baseGain: 0.34, lfoRate: 0.055 }, // D2 sub anchor
  { freq: 110.0, detune: -4, pan: -0.35, baseGain: 0.22, lfoRate: 0.072 }, // A2 left
  { freq: 164.81, detune: 4, pan: 0.35, baseGain: 0.18, lfoRate: 0.088 }, // E3 right (9th)
  { freq: 185.0, detune: -3, pan: -0.2, baseGain: 0.15, lfoRate: 0.095 }, // F#3 warm 3rd
  { freq: 277.18, detune: 5, pan: 0.25, baseGain: 0.11, lfoRate: 0.11 }, // C#4 airy maj7
] as const;

export function AudioToggle() {
  const [playing, setPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const engineRef = useRef<SpaceAudioEngine | null>(null);
  const suspendTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (suspendTimerRef.current !== null) {
        window.clearTimeout(suspendTimerRef.current);
      }
      if (engineRef.current) {
        void engineRef.current.ctx.close();
        engineRef.current = null;
      }
    };
  }, []);

  function buildSpaceEngine(): SpaceAudioEngine | null {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();

    // Warm low-pass filter slowly swept by a breathing LFO
    const mainFilter = ctx.createBiquadFilter();
    mainFilter.type = 'lowpass';
    mainFilter.frequency.value = 260;
    mainFilter.Q.value = 0.7;

    const filterLfo = ctx.createOscillator();
    filterLfo.type = 'sine';
    filterLfo.frequency.value = 0.065; // ~15s wave cycle
    const filterLfoDepth = ctx.createGain();
    filterLfoDepth.gain.value = 130;
    filterLfo.connect(filterLfoDepth);
    filterLfoDepth.connect(mainFilter.frequency);
    filterLfo.start();

    // Soft cosmic echo tail
    const delay = ctx.createDelay(2.0);
    delay.delayTime.value = 0.48;
    const dampFilter = ctx.createBiquadFilter();
    dampFilter.type = 'lowpass';
    dampFilter.frequency.value = 850;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.36;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    mainFilter.connect(masterGain);
    mainFilter.connect(delay);
    delay.connect(dampFilter);
    dampFilter.connect(feedback);
    feedback.connect(delay);
    dampFilter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Pure sine Dmaj9 voices with stereo pan & independent slow swell LFOs
    PAD_VOICES.forEach((voice) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = voice.freq;
      osc.detune.value = voice.detune;

      const voiceGain = ctx.createGain();
      voiceGain.gain.value = voice.baseGain;

      const ampLfo = ctx.createOscillator();
      ampLfo.type = 'sine';
      ampLfo.frequency.value = voice.lfoRate;
      const ampDepth = ctx.createGain();
      ampDepth.gain.value = voice.baseGain * 0.42;
      ampLfo.connect(ampDepth);
      ampDepth.connect(voiceGain.gain);
      ampLfo.start();

      if (typeof ctx.createStereoPanner === 'function') {
        const panner = ctx.createStereoPanner();
        panner.pan.value = voice.pan;
        osc.connect(voiceGain);
        voiceGain.connect(panner);
        panner.connect(mainFilter);
      } else {
        osc.connect(voiceGain);
        voiceGain.connect(mainFilter);
      }

      osc.start();
    });

    return { ctx, masterGain };
  }

  async function toggleAudio() {
    if (!engineRef.current) {
      const created = buildSpaceEngine();
      if (!created) return;
      engineRef.current = created;
    }

    if (suspendTimerRef.current !== null) {
      window.clearTimeout(suspendTimerRef.current);
      suspendTimerRef.current = null;
    }

    const { ctx, masterGain } = engineRef.current;

    if (playing) {
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setValueAtTime(masterGain.gain.value, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
      suspendTimerRef.current = window.setTimeout(() => {
        if (ctx.state === 'running') {
          void ctx.suspend();
        }
      }, 420);
      setPlaying(false);
    } else {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.045, ctx.currentTime + 1.0);
      setPlaying(true);
    }
  }

  return (
    <button
      type="button"
      onClick={() => void toggleAudio()}
      aria-pressed={playing}
      aria-label={playing ? 'Mute calming space music' : 'Play calming space music'}
      title={playing ? 'Mute calming space music' : 'Play calming space music'}
      className={`inline-flex min-h-9 items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[11px] transition ${
        playing
          ? 'border-accent/50 bg-accent/15 text-accent shadow-[0_0_16px_rgba(56,189,248,0.2)]'
          : 'border-white/10 bg-surface text-ink-secondary hover:border-accent/40 hover:text-ink'
      }`}
    >
      <Music className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
        {[0.45, 0.9, 0.6, 0.8].map((heightRatio, idx) => (
          <span
            key={idx}
            className="w-[2px] rounded-full bg-current transition-all duration-300"
            style={{
              height: playing ? `${Math.round(heightRatio * 100)}%` : '3px',
              animation:
                playing && !shouldReduceMotion
                  ? `hud-pulse ${0.9 + idx * 0.22}s ease-in-out infinite`
                  : undefined,
            }}
          />
        ))}
      </span>
      <span>{playing ? 'AMBIENT: ON' : 'AMBIENT'}</span>
    </button>
  );
}
