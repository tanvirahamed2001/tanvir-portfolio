import { useEffect, useRef, useState } from 'react';
import { Music } from 'lucide-react';

interface SpaceAudioEngine {
  ctx: AudioContext;
  masterGain: GainNode;
  mainFilter: BiquadFilterNode;
  shimmerGain: GainNode;
  shimmerOscA: OscillatorNode;
  shimmerOscB: OscillatorNode;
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

  useEffect(() => {
    if (!playing || !engineRef.current) return;

    const { ctx, masterGain, mainFilter, shimmerGain, shimmerOscA, shimmerOscB } =
      engineRef.current;

    let rafId = 0;
    let pendingX = -1;
    let pendingY = -1;

    function applyProximity(proximity: number, timeConstant: number) {
      const now = ctx.currentTime;
      mainFilter.frequency.setTargetAtTime(260 + proximity * 1140, now, timeConstant);
      mainFilter.Q.setTargetAtTime(0.75 + proximity * 1.8, now, timeConstant);
      shimmerGain.gain.setTargetAtTime(0.0001 + proximity * 0.22, now, timeConstant);
      shimmerOscA.detune.setTargetAtTime(proximity * 14, now, timeConstant);
      shimmerOscB.detune.setTargetAtTime(-proximity * 10, now, timeConstant);
      masterGain.gain.setTargetAtTime(0.045 + proximity * 0.022, now, timeConstant + 0.01);
    }

    function measureAndModulate() {
      rafId = 0;
      if (pendingX < 0 || pendingY < 0) return;

      const targets = document.querySelectorAll<HTMLElement>(
        'button, a[href], [role="button"]',
      );
      let minDist = Infinity;
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      for (let i = 0; i < targets.length; i++) {
        const el = targets[i];
        const rect = el.getBoundingClientRect();
        if (
          rect.width <= 0 ||
          rect.height <= 0 ||
          rect.bottom < 0 ||
          rect.top > vh ||
          rect.right < 0 ||
          rect.left > vw
        ) {
          continue;
        }
        const dx = Math.max(rect.left - pendingX, 0, pendingX - rect.right);
        const dy = Math.max(rect.top - pendingY, 0, pendingY - rect.bottom);
        const dist = Math.hypot(dx, dy);
        if (dist < minDist) {
          minDist = dist;
          if (minDist === 0) break;
        }
      }

      const proximity = minDist < 180 ? Math.pow(1 - minDist / 180, 1.5) : 0;
      applyProximity(proximity, 0.055);
    }

    function scheduleMeasure(x: number, y: number) {
      pendingX = x;
      pendingY = y;
      if (!rafId) {
        rafId = window.requestAnimationFrame(measureAndModulate);
      }
    }

    function onPointerMove(e: PointerEvent) {
      scheduleMeasure(e.clientX, e.clientY);
    }

    function onPointerDown(e: PointerEvent) {
      scheduleMeasure(e.clientX, e.clientY);
    }

    function onPointerUp(e: PointerEvent) {
      if (e.pointerType !== 'mouse') {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        applyProximity(0, 0.14);
      }
    }

    function onMouseLeave() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      applyProximity(0, 0.14);
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      applyProximity(0, 0.08);
    };
  }, [playing]);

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
    mainFilter.Q.value = 0.75;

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

    // Proximity-reactive upper harmonics in Dmaj9 (A4 sine + E5 triangle)
    const shimmerGain = ctx.createGain();
    shimmerGain.gain.value = 0.0001;
    shimmerGain.connect(mainFilter);

    const shimmerOscA = ctx.createOscillator();
    shimmerOscA.type = 'sine';
    shimmerOscA.frequency.value = 440.0;
    const shimmerGainA = ctx.createGain();
    shimmerGainA.gain.value = 0.65;
    shimmerOscA.connect(shimmerGainA);
    shimmerGainA.connect(shimmerGain);
    shimmerOscA.start();

    const shimmerOscB = ctx.createOscillator();
    shimmerOscB.type = 'triangle';
    shimmerOscB.frequency.value = 659.25;
    const shimmerGainB = ctx.createGain();
    shimmerGainB.gain.value = 0.35;
    shimmerOscB.connect(shimmerGainB);
    shimmerGainB.connect(shimmerGain);
    shimmerOscB.start();

    return { ctx, masterGain, mainFilter, shimmerGain, shimmerOscA, shimmerOscB };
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
      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition ${
        playing
          ? 'border-accent/55 bg-accent/15 text-accent shadow-[0_0_16px_rgba(56,189,248,0.22)]'
          : 'border-white/10 bg-surface text-ink-secondary hover:border-accent/40 hover:text-ink'
      }`}
    >
      <Music className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
