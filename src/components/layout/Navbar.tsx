import { HudFrame } from '../ui/HudFrame';
import { cn } from '../../lib/cn';
import type { SpatialSection } from '../canvas/CosmicBackdrop';

export type NavSection = SpatialSection;

interface NavbarProps {
  activeSection: NavSection;
  currentDepth: number;
  maxDepth: number;
  onNavigate: (section: NavSection) => void;
}

export const NAV_ITEMS: { id: NavSection; label: string; index: string; z: number }[] = [
  { id: 'home', label: 'HOME', index: '00', z: 0 },
  { id: 'about', label: 'ABOUT', index: '01', z: 1 },
  { id: 'experience', label: 'EXPERIENCE', index: '02', z: 2 },
  { id: 'work', label: 'WORK', index: '03', z: 3 },
  { id: 'contact', label: 'CONTACT', index: '04', z: 4 },
];

export function Navbar({ activeSection, currentDepth, maxDepth, onNavigate }: NavbarProps) {
  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 flex items-center justify-between gap-2 px-3 py-3 sm:px-7 sm:py-5">
      <nav aria-label="Primary navigation" className="pointer-events-auto max-w-full overflow-x-auto">
        <HudFrame size="sm" innerClassName="px-2 py-1.5 sm:px-3 sm:py-2">
          <ul className="flex items-center whitespace-nowrap">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="flex items-center">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-1 h-3 w-px bg-[#3b82f6]/40 sm:mx-2"
                    />
                  )}
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative px-1.5 py-1 font-display text-[11px] font-semibold tracking-[0.12em] transition-colors duration-200 sm:px-2.5 sm:text-sm sm:tracking-[0.14em]',
                      isActive
                        ? 'text-[#7dd3fc] hud-text-glow'
                        : 'text-[#cbd5e1]/82 hover:text-white',
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute right-1.5 -bottom-0.5 left-1.5 h-[2px] bg-[#7dd3fc] shadow-[0_0_10px_#38bdf8]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </HudFrame>
      </nav>

      {/* Live Z-depth coordinate telemetry HUD */}
      <div className="pointer-events-auto hidden md:block">
        <HudFrame size="sm" innerClassName="flex items-center gap-3 px-3.5 py-2">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38bdf8] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7dd3fc]" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.12em] text-[#bae6fd]">
            Z · {currentDepth.toFixed(2)} / {maxDepth.toFixed(2)}
          </span>
        </HudFrame>
      </div>
    </header>
  );
}
