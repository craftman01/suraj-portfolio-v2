import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface HudFrameProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
  interactive?: boolean;
  scanline?: boolean;
}

/**
 * Chamfered octagonal glass HUD container inspired by sci-fi telemetry interfaces.
 * Renders crisp double-layered border geometry via CSS clip-path — sharp at every DPI
 * while staying 100% real semantic HTML.
 */
export function HudFrame({
  children,
  className,
  innerClassName,
  size = 'md',
  active = false,
  interactive = false,
  scanline = false,
}: HudFrameProps) {
  const chamferClass =
    size === 'sm' ? 'hud-chamfer hud-chamfer-sm' : size === 'lg' ? 'hud-chamfer hud-chamfer-lg' : 'hud-chamfer';

  return (
    <div
      className={cn(
        'relative p-[1px] transition-all duration-300',
        chamferClass,
        active
          ? 'bg-gradient-to-br from-[#7dd3fc] via-[#3b82f6] to-[#1e5eff] shadow-[0_0_26px_rgba(59,130,246,0.34)]'
          : 'bg-gradient-to-br from-[#3b82f6]/75 via-[#1e5eff]/40 to-[#38bdf8]/55',
        interactive &&
          'group hover:from-[#7dd3fc] hover:via-[#60a5fa] hover:to-[#3b82f6] hover:shadow-[0_0_28px_rgba(56,189,248,0.3)]',
        className,
      )}
    >
      <div
        className={cn(
          'relative h-full w-full bg-[#04102b]/82 backdrop-blur-md transition-colors duration-300',
          chamferClass,
          active && 'bg-[#071a47]/88',
          interactive && 'group-hover:bg-[#081d4f]/88',
          scanline && 'hud-scanline',
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
