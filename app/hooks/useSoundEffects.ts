"use client";

import { useCallback, useRef, useEffect, useState } from "react";

type SoundType = "hover" | "click" | "whoosh" | "glitch";

export function useSoundEffects() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [isMuted, setIsMuted] = useState(true); // start muted by default

  useEffect(() => {
    // Restore mute preference
    const stored = localStorage.getItem("cyberpunk-sound-muted");
    if (stored !== null) {
      setIsMuted(stored === "true");
    }
  }, []);

  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const playSound = useCallback(
    (type: SoundType) => {
      if (isMuted) return;

      try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;

        switch (type) {
          case "hover": {
            // Short high-frequency blip
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.type = "sine";
            osc.frequency.setValueAtTime(1200, now);
            osc.frequency.exponentialRampToValueAtTime(1800, now + 0.03);
            gain.gain.setValueAtTime(0.06, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
            osc.start(now);
            osc.stop(now + 0.05);
            break;
          }

          case "click": {
            // Lower blip with slight decay
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.type = "square";
            osc.frequency.setValueAtTime(800, now);
            osc.frequency.exponentialRampToValueAtTime(400, now + 0.08);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
            osc.start(now);
            osc.stop(now + 0.1);
            break;
          }

          case "whoosh": {
            // Filtered noise sweep
            const bufferSize = ctx.sampleRate * 0.2;
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
              data[i] = (Math.random() * 2 - 1) * 0.5;
            }
            const noise = ctx.createBufferSource();
            noise.buffer = buffer;
            const filter = ctx.createBiquadFilter();
            filter.type = "bandpass";
            filter.frequency.setValueAtTime(400, now);
            filter.frequency.exponentialRampToValueAtTime(2000, now + 0.15);
            filter.Q.setValueAtTime(2, now);
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0.05, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            noise.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);
            noise.start(now);
            noise.stop(now + 0.2);
            break;
          }

          case "glitch": {
            // Rapid micro-glitch burst
            for (let i = 0; i < 3; i++) {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.type = "sawtooth";
              const offset = i * 0.02;
              osc.frequency.setValueAtTime(
                200 + Math.random() * 2000,
                now + offset
              );
              gain.gain.setValueAtTime(0.04, now + offset);
              gain.gain.exponentialRampToValueAtTime(
                0.001,
                now + offset + 0.015
              );
              osc.start(now + offset);
              osc.stop(now + offset + 0.02);
            }
            break;
          }
        }
      } catch {
        // Audio context might not be available
      }
    },
    [isMuted, getAudioContext]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      localStorage.setItem("cyberpunk-sound-muted", String(next));
      return next;
    });
  }, []);

  return { playSound, isMuted, toggleMute };
}
