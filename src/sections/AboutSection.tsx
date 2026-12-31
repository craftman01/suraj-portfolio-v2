import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight, Download, Sparkles } from 'lucide-react';
import { OrbitalCore } from '../components/canvas/OrbitalCore';
import { HudFrame } from '../components/ui/HudFrame';
import { HudAnchor, HudButton } from '../components/ui/HudButton';
import { profile } from '../data/profile';
import { cn } from '../lib/cn';

interface AboutSectionProps {
  onNext: () => void;
}

export function AboutSection({ onNext }: AboutSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCapability = profile.capabilities[activeIndex];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center px-5 pt-20 pb-10 sm:px-8"
    >
      {/* Chapter header */}
      <div className="mb-6 flex flex-col items-center text-center sm:mb-8">
        <span className="font-mono text-[11px] tracking-[0.24em] text-[#7dd3fc]/85 uppercase">
          01 / DEPTH 1.0 · PROFILE &amp; CORE
        </span>
        <h2
          id="about-heading"
          className="mt-1 font-display text-4xl font-bold tracking-[0.06em] text-white uppercase sm:text-5xl"
        >
          ABOUT
        </h2>
      </div>

      {/* Central holographic particle orb + orbiting HUD panels */}
      <div className="grid items-center gap-6 lg:grid-cols-[0.95fr_300px_1.05fr] lg:gap-7">
        {/* Left: Interactive capability tabs */}
        <div className="flex flex-col gap-2.5" role="tablist" aria-label="Capabilities">
          {profile.capabilities.map((cap, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={cap.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className="w-full cursor-pointer text-left"
              >
                <HudFrame
                  size="sm"
                  active={isSelected}
                  interactive={!isSelected}
                  innerClassName="flex items-center justify-between px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'font-mono text-[11px] tracking-[0.1em]',
                        isSelected ? 'text-[#7dd3fc]' : 'text-[#60a5fa]/70',
                      )}
                    >
                      {cap.code}
                    </span>
                    <span
                      className={cn(
                        'font-display text-base font-semibold tracking-[0.09em] uppercase',
                        isSelected ? 'text-white hud-text-glow' : 'text-[#cbd5e1]/85',
                      )}
                    >
                      {cap.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-2 w-2 rounded-full transition-all duration-300',
                      isSelected
                        ? 'bg-[#7dd3fc] shadow-[0_0_12px_#38bdf8]'
                        : 'bg-[#3b82f6]/35',
                    )}
                  />
                </HudFrame>
              </button>
            );
          })}
        </div>

        {/* Center: Glowing 3D Fibonacci particle sphere */}
        <div className="hidden lg:block">
          <OrbitalCore />
        </div>

        {/* Right: Active HUD panel readout */}
        <div className="min-h-[240px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCapability.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <HudFrame
                size="lg"
                active
                scanline
                className="h-full"
                innerClassName="flex flex-col justify-between p-5 sm:p-6"
              >
                <div>
                  <div className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#7dd3fc]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>PANEL {activeCapability.code}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-[0.06em] text-white uppercase">
                    {activeCapability.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">
                    {activeCapability.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeCapability.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[#3b82f6]/45 bg-[#0a2154]/75 px-2.5 py-1 font-mono text-[11px] tracking-[0.05em] text-[#bae6fd]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </HudFrame>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Concise bio + CV download + Legacy Portfolio */}
      <div className="mt-6">
        <HudFrame
          size="md"
          innerClassName="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <p className="max-w-2xl text-xs leading-relaxed text-[#cbd5e1] sm:text-sm">
            {profile.bio[0]} {profile.bio[1]}
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {profile.cvUrl && (
              <HudAnchor href={profile.cvUrl} download="Suraj_M_Rajeev_CV.pdf">
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>DOWNLOAD CV</span>
              </HudAnchor>
            )}
            <HudAnchor
              href={profile.previousPortfolioUrl}
              target="_blank"
              rel="noreferrer"
              variant="ghost"
            >
              <span>V1 PORTFOLIO</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </HudAnchor>
          </div>
        </HudFrame>
      </div>

      {/* Subtle forward jump */}
      <div className="mt-5 flex justify-center">
        <HudButton variant="ghost" onClick={onNext}>
          <span>CONTINUE TO EXPERIENCE</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#7dd3fc]" aria-hidden="true" />
        </HudButton>
      </div>
    </section>
  );
}
