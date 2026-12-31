import { NAV_ITEMS, type NavSection } from './Navbar';
import { cn } from '../../lib/cn';

interface DepthRailProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

/**
 * Right-side vertical cockpit depth rail showing current station along the Z axis.
 */
export function DepthRail({ activeSection, onNavigate }: DepthRailProps) {
  return (
    <aside
      aria-label="Depth navigation rail"
      className="pointer-events-auto fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activeSection;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-label={`Travel to ${item.label}`}
            className="group flex cursor-pointer items-center gap-2.5 focus-visible:outline-none"
          >
            <span
              className={cn(
                'font-mono text-[10px] tracking-[0.16em] uppercase transition-all duration-200',
                isActive
                  ? 'translate-x-0 text-[#7dd3fc] opacity-100'
                  : 'translate-x-1 text-[#93c5fd]/65 opacity-0 group-hover:translate-x-0 group-hover:opacity-100',
              )}
            >
              {item.label}
            </span>
            <span
              className={cn(
                'flex h-2.5 items-center justify-center transition-all duration-300',
                isActive ? 'w-7 bg-[#7dd3fc] shadow-[0_0_12px_#38bdf8]' : 'w-2.5 bg-[#3b82f6]/45 group-hover:w-5 group-hover:bg-[#60a5fa]',
              )}
            />
          </button>
        );
      })}
    </aside>
  );
}
