import { ArrowDown } from 'lucide-react';
import { HudButton } from '../components/ui/HudButton';
import { profile } from '../data/profile';

interface HeroSectionProps {
  onStartJourney: () => void;
}

export function HeroSection({ onStartJourney }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex min-h-full w-full flex-col items-center justify-center px-6 py-20 text-center"
    >
      {/* Volumetric ambient cobalt beam behind the wordmark */}
      <div
        aria-hidden="true"
        className="hero-beam animate-pulse-slow pointer-events-none absolute top-1/2 left-1/2 h-[300px] w-[90vw] max-w-[920px] -translate-x-1/2 -translate-y-1/2"
      />

      <div className="relative z-10 flex max-w-5xl flex-col items-center">
        <p className="mb-4 font-mono text-[11px] tracking-[0.26em] text-[#7dd3fc]/90 uppercase sm:text-xs">
          {profile.availabilityLabel}
        </p>

        <h1 className="hero-wordmark-glow font-display text-[clamp(3.3rem,12.5vw,9.2rem)] leading-[0.88] font-bold tracking-[0.04em] text-white uppercase">
          {profile.displayName}
        </h1>

        <p className="mt-6 max-w-xl text-base font-medium tracking-[0.06em] text-[#e2e8f0] sm:text-lg">
          {profile.headline}
        </p>

        <p className="mt-2.5 max-w-lg text-sm text-[#93c5fd]/85">
          {profile.subHeadline}
        </p>
      </div>

      {/* Bottom flight trigger */}
      <div className="mt-14 flex flex-col items-center gap-3.5 sm:mt-16">
        <HudButton onClick={onStartJourney}>ENTER PORTFOLIO</HudButton>
        <button
          type="button"
          onClick={onStartJourney}
          className="flex cursor-pointer items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-[#93c5fd]/85 uppercase transition-colors hover:text-[#e0f2fe]"
        >
          <span>Scroll into the screen</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
