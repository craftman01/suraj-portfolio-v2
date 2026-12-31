import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '../../lib/cn';

const outerClasses =
  'hud-chamfer hud-chamfer-sm group relative inline-flex p-[1px] transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7dd3fc] focus-visible:outline-offset-4';

const innerBaseClasses =
  'hud-chamfer hud-chamfer-sm relative inline-flex w-full items-center justify-center gap-2 px-6 py-2.5 font-display text-sm font-semibold tracking-[0.14em] uppercase transition-all duration-300';

function variantClasses(variant: 'primary' | 'ghost') {
  if (variant === 'primary') {
    return {
      outer:
        'bg-gradient-to-r from-[#38bdf8] via-[#3b82f6] to-[#1e5eff] shadow-[0_0_24px_rgba(59,130,246,0.3)] hover:shadow-[0_0_32px_rgba(125,211,252,0.48)]',
      inner:
        'bg-[#071b4a]/90 text-white group-hover:bg-[#103078]/95 group-hover:text-[#e0f2fe]',
    };
  }
  return {
    outer:
      'bg-gradient-to-r from-[#3b82f6]/70 via-[#1e5eff]/45 to-[#3b82f6]/70 hover:from-[#7dd3fc] hover:via-[#60a5fa] hover:to-[#7dd3fc]',
    inner:
      'bg-[#04102b]/85 text-[#cbd5e1] group-hover:bg-[#082057]/90 group-hover:text-white',
  };
}

interface BaseProps {
  variant?: 'primary' | 'ghost';
  children: ReactNode;
  className?: string;
}

export function HudButton({
  variant = 'primary',
  children,
  className,
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  const styles = variantClasses(variant);
  return (
    <button className={cn(outerClasses, styles.outer, className)} {...props}>
      <span className={cn(innerBaseClasses, styles.inner)}>{children}</span>
    </button>
  );
}

export function HudAnchor({
  variant = 'primary',
  children,
  className,
  ...props
}: BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const styles = variantClasses(variant);
  return (
    <a className={cn(outerClasses, styles.outer, className)} {...props}>
      <span className={cn(innerBaseClasses, styles.inner)}>{children}</span>
    </a>
  );
}

export function HudLink({
  variant = 'primary',
  children,
  className,
  ...props
}: BaseProps & LinkProps) {
  const styles = variantClasses(variant);
  return (
    <Link className={cn(outerClasses, styles.outer, className)} {...props}>
      <span className={cn(innerBaseClasses, styles.inner)}>{children}</span>
    </Link>
  );
}
