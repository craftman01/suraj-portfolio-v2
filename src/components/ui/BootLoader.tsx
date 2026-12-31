import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface BootLoaderProps {
  onComplete?: () => void;
}

const STATUS_STAGES = [
  { threshold: 0, label: 'INITIALIZING SPATIAL VIEWPORT' },
  { threshold: 28, label: 'CALIBRATING WARP FIELD' },
  { threshold: 62, label: 'LOADING PROJECT ARCHIVES' },
  { threshold: 90, label: 'SYSTEM ONLINE · ENTERING' },
];

/**
 * Full-screen sci-fi HUD boot / warp-entry loader inspired by sztanki.com.
 * Plays smoothly on initial page load (~1.6s), respects prefers-reduced-motion,
 * waits briefly for fonts, and zooms out cleanly to reveal the Hero wordmark.
 * Never re-triggers during internal React Router navigation (e.g. /work/:slug).
 */
export function BootLoader({ onComplete }: BootLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      setProgress(100);
      const t = window.setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 280);
      return () => window.clearTimeout(t);
    }

    let rafId = 0;
    let fontsReady = false;
    const startTime = performance.now();
    const MIN_DURATION = 3600; // Deliberate, cinematic boot sequence

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
      });
    } else {
      fontsReady = true;
    }

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const raw = Math.min(elapsed / MIN_DURATION, 1);
      // Gentle ease-in-out curve so every status stage reads comfortably
      const eased =
        raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      const maxPct = fontsReady || elapsed > 4500 ? 100 : 94;
      const current = Math.min(Math.round(eased * 100), maxPct);
      setProgress(current);

      if (current >= 100) {
        window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 450);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [onComplete]);

  const currentStage =
    [...STATUS_STAGES].reverse().find((s) => progress >= s.threshold) ?? STATUS_STAGES[0];

  // SVG progress ring math
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={`Loading portfolio: ${progress}%`}
          initial={{ opacity: 1, scale: 1 }}
          exit={{
            opacity: 0,
            scale: 1.14,
            filter: 'blur(6px)',
            transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#010718]"
        >
          {/* Subtle atmospheric radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1e5eff]/18 blur-3xl"
          />

          {/* Faint octagonal telemetry frame corners */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-6 sm:inset-10">
            <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-[#3b82f6]/55" />
            <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-[#3b82f6]/55" />
            <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#3b82f6]/55" />
            <span className="absolute right-0 bottom-0 h-5 w-5 border-r border-b border-[#3b82f6]/55" />
          </div>

          {/* Centerpiece concentric HUD ring */}
          <div className="relative flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
            {/* Outer slowly rotating dashed ring */}
            <div
              aria-hidden="true"
              className="animate-orbital-spin absolute inset-0 rounded-full border border-dashed border-[#3b82f6]/35"
            />
            {/* Inner counter-rotating ring */}
            <div
              aria-hidden="true"
              className="animate-orbital-spin-reverse absolute inset-5 rounded-full border border-[#7dd3fc]/20"
            />

            {/* Precision SVG progress arc */}
            <svg
              className="absolute inset-0 h-full w-full -rotate-90"
              viewBox="0 0 160 160"
              aria-hidden="true"
            >
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke="rgba(59, 130, 246, 0.18)"
                strokeWidth="2"
              />
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke="url(#hudBootGrad)"
                strokeWidth="2.5"
                strokeLinecap="square"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{ filter: 'drop-shadow(0 0 8px rgba(56, 189, 248, 0.75))' }}
              />
              <defs>
                <linearGradient id="hudBootGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e5eff" />
                  <stop offset="65%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#e0f2fe" />
                </linearGradient>
              </defs>
            </svg>

            {/* Center percentage + monogram */}
            <div className="relative flex flex-col items-center justify-center text-center">
              <span className="font-mono text-[10px] tracking-[0.26em] text-[#7dd3fc]/80">
                SMR
              </span>
              <span className="mt-0.5 font-display text-4xl font-bold tracking-[0.06em] text-white tabular-nums hud-text-glow sm:text-5xl">
                {String(progress).padStart(2, '0')}
                <span className="ml-0.5 text-xl text-[#7dd3fc]">%</span>
              </span>
            </div>
          </div>

          {/* Brand & cycling telemetry status */}
          <div className="mt-8 flex flex-col items-center px-6 text-center">
            <p className="font-display text-xl font-bold tracking-[0.18em] text-white uppercase sm:text-2xl">
              SURAJ M RAJEEV
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.2em] text-[#93c5fd]/90 uppercase">
              {currentStage.label}
            </p>

            {/* Sleek chamfered linear progress bar */}
            <div className="hud-chamfer hud-chamfer-sm relative mt-5 h-1.5 w-56 overflow-hidden bg-[#0a1e4d]/90 sm:w-64">
              <div
                className="h-full bg-gradient-to-r from-[#1e5eff] via-[#38bdf8] to-[#e0f2fe] shadow-[0_0_12px_#38bdf8] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
