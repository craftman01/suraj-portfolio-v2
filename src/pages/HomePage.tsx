import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { CosmicBackdrop } from '../components/canvas/CosmicBackdrop';
import { DepthRail } from '../components/layout/DepthRail';
import { NAV_ITEMS, Navbar, type NavSection } from '../components/layout/Navbar';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { WorkSection } from '../sections/WorkSection';
import { ContactSection } from '../sections/ContactSection';

const MAX_DEPTH = NAV_ITEMS.length - 1; // 4.0

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function depthToSection(z: number): NavSection {
  const idx = Math.round(clamp(z, 0, MAX_DEPTH));
  return NAV_ITEMS[idx].id;
}

/**
 * True Z-axis fly-through portfolio stage inspired by sztanki.com.
 * Instead of scrolling vertically down a document, the user travels straight
 * into the screen through 5 floating 3D stations along the Z axis:
 *   0 = HOME  →  1 = ABOUT  →  2 = EXPERIENCE  →  3 = WORK  →  4 = CONTACT
 */
export function HomePage() {
  const location = useLocation();
  const initialHash = location.hash.replace('#', '') as NavSection;
  const initialMatch = NAV_ITEMS.find((i) => i.id === initialHash);
  const initialZ = initialMatch ? initialMatch.z : 0;

  const [displayZ, setDisplayZ] = useState(initialZ);
  const [activeSection, setActiveSection] = useState<NavSection>(depthToSection(initialZ));

  // Direct mutable refs drive 60fps canvas warp stars & tunnel rings with zero React lag
  const cameraZRef = useRef(initialZ);
  const cameraVelRef = useRef(0);
  const targetZRef = useRef(initialZ);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const snapTimerRef = useRef<number | null>(null);
  const activeSectionRef = useRef<NavSection>(depthToSection(initialZ));
  const lastUiSyncRef = useRef(0);
  const lastDisplayZRef = useRef(initialZ);

  const navigateToSection = useCallback((section: NavSection) => {
    const match = NAV_ITEMS.find((i) => i.id === section);
    if (!match) return;
    if (snapTimerRef.current) {
      window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = null;
    }
    targetZRef.current = match.z;
    // Reset inner scroll of target chapter so it always enters clean from top
    const el = chapterRefs.current[match.z];
    if (el) el.scrollTop = 0;
  }, []);

  // Respond when returning from `/work/:slug` back to `/#work`
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '') as NavSection;
    const match = NAV_ITEMS.find((i) => i.id === id);
    if (match) {
      cameraZRef.current = match.z;
      targetZRef.current = match.z;
      cameraVelRef.current = 0;
      lastDisplayZRef.current = match.z;
      setDisplayZ(match.z);
      setActiveSection(match.id);
      activeSectionRef.current = match.id;
    }
  }, [location.hash]);

  // Smooth spring animation loop updating real CSS 3D transform matrices directly on DOM nodes
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const applyChapterTransforms = (z: number) => {
      const reduced = motionQuery.matches;
      for (let i = 0; i < NAV_ITEMS.length; i++) {
        const el = chapterRefs.current[i];
        if (!el) continue;

        const delta = i - z; // > 0 ahead (inside screen), < 0 behind camera
        const absDelta = Math.abs(delta);

        if (absDelta > 1.28) {
          el.style.visibility = 'hidden';
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }

        el.style.visibility = 'visible';

        if (reduced) {
          const op = Math.max(0, 1 - absDelta * 2.1);
          el.style.opacity = op.toFixed(3);
          el.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
          el.style.filter = 'none';
          el.style.pointerEvents = absDelta < 0.25 ? 'auto' : 'none';
          continue;
        }

        let scale = 1;
        let translateZ = 0;
        let opacity = 1;
        let blur = 0;

        if (delta >= 0) {
          // Chapter ahead — deep inside the screen, zooming toward viewer
          scale = Math.max(0.28, 1 - delta * 0.48);
          translateZ = -delta * 540;
          opacity = Math.max(0, 1 - Math.pow(delta, 1.15) * 1.18);
          blur = Math.min(7, delta * 5.2);
        } else {
          // Chapter passed — expanding past viewer and fading out
          const passed = Math.abs(delta);
          scale = 1 + passed * 0.68;
          translateZ = passed * 420;
          opacity = Math.max(0, 1 - Math.pow(passed, 0.9) * 1.42);
          blur = Math.min(9, passed * 6.5);
        }

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0px, 0px, ${translateZ.toFixed(1)}px) scale(${scale.toFixed(4)})`;
        el.style.filter = blur > 0.35 ? `blur(${blur.toFixed(1)}px)` : 'none';
        el.style.pointerEvents = absDelta < 0.26 ? 'auto' : 'none';
        el.setAttribute('aria-hidden', absDelta < 0.32 ? 'false' : 'true');
      }
    };

    const tick = (now: number) => {
      const prevZ = cameraZRef.current;
      const diff = targetZRef.current - prevZ;
      const nextZ = Math.abs(diff) < 0.0008 ? targetZRef.current : prevZ + diff * 0.095;

      cameraZRef.current = nextZ;
      cameraVelRef.current = nextZ - prevZ;

      applyChapterTransforms(nextZ);

      // Update React HUD telemetry gently (~20Hz max) only while camera is moving
      if (now - lastUiSyncRef.current > 50) {
        if (Math.abs(nextZ - lastDisplayZRef.current) > 0.004) {
          lastDisplayZRef.current = nextZ;
          setDisplayZ(nextZ);
        }
        const sec = depthToSection(nextZ);
        if (sec !== activeSectionRef.current) {
          activeSectionRef.current = sec;
          setActiveSection(sec);
        }
        lastUiSyncRef.current = now;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    // Initial immediate placement (zero flash)
    applyChapterTransforms(cameraZRef.current);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Wheel, touch swipe, and keyboard camera navigation
  useEffect(() => {
    const scheduleSnap = () => {
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = window.setTimeout(() => {
        targetZRef.current = clamp(Math.round(targetZRef.current), 0, MAX_DEPTH);
      }, 260);
    };

    const canScrollInternally = (target: EventTarget | null, deltaY: number): boolean => {
      if (!(target instanceof Node)) return false;
      const idx = Math.round(clamp(cameraZRef.current, 0, MAX_DEPTH));
      const container = chapterRefs.current[idx];
      if (!container || !container.contains(target)) return false;
      const overflow = container.scrollHeight - container.clientHeight;
      if (overflow <= 6) return false;
      if (deltaY > 0 && container.scrollTop + container.clientHeight < container.scrollHeight - 4) {
        return true;
      }
      if (deltaY < 0 && container.scrollTop > 4) {
        return true;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      if (canScrollInternally(e.target, e.deltaY)) return;

      e.preventDefault();
      // Normalize trackpad micro-deltas vs mouse wheel clicks cleanly
      const step = clamp(e.deltaY, -160, 160) / 560;
      targetZRef.current = clamp(targetZRef.current + step, 0, MAX_DEPTH);
      scheduleSnap();
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      const currentY = e.touches[0]?.clientY ?? touchStartY;
      const deltaY = touchStartY - currentY;
      touchStartY = currentY;
      if (Math.abs(deltaY) < 2) return;
      if (canScrollInternally(e.target, deltaY)) return;
      targetZRef.current = clamp(targetZRef.current + deltaY / 320, 0, MAX_DEPTH);
      scheduleSnap();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        const next = clamp(Math.round(targetZRef.current) + 1, 0, MAX_DEPTH);
        targetZRef.current = next;
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        const prev = clamp(Math.round(targetZRef.current) - 1, 0, MAX_DEPTH);
        targetZRef.current = prev;
      } else if (e.key === 'Home') {
        targetZRef.current = 0;
      } else if (e.key === 'End') {
        targetZRef.current = MAX_DEPTH;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const chapters: ReactNode[] = [
    <HeroSection key="home" onStartJourney={() => navigateToSection('about')} />,
    <AboutSection key="about" onNext={() => navigateToSection('experience')} />,
    <ExperienceSection key="experience" onNext={() => navigateToSection('work')} />,
    <WorkSection key="work" onNext={() => navigateToSection('contact')} />,
    <ContactSection key="contact" />,
  ];

  return (
    <div className="relative h-dvh w-screen overflow-hidden">
      <CosmicBackdrop
        cameraZRef={cameraZRef}
        cameraVelRef={cameraVelRef}
        activeSection={activeSection}
      />

      <Navbar
        activeSection={activeSection}
        currentDepth={displayZ}
        maxDepth={MAX_DEPTH}
        onNavigate={navigateToSection}
      />

      <DepthRail activeSection={activeSection} onNavigate={navigateToSection} />

      {/* Locked 3D cinema viewport — chapters travel toward/past camera on the Z axis */}
      <main
        className="relative h-full w-full"
        style={{ perspective: '1150px', perspectiveOrigin: '50% 50%' }}
      >
        {chapters.map((chapter, idx) => (
          <div
            key={NAV_ITEMS[idx].id}
            ref={(el) => {
              chapterRefs.current[idx] = el;
            }}
            className="absolute inset-0 h-full w-full overflow-y-auto overscroll-contain will-change-transform"
            style={{
              transformOrigin: '50% 50%',
              backfaceVisibility: 'hidden',
            }}
          >
            {chapter}
          </div>
        ))}
      </main>

      {/* Bottom subtle spatial progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-0 bottom-0 left-0 z-40 h-[2px] bg-[#1e5eff]/20"
      >
        <div
          className="h-full bg-gradient-to-r from-[#1e5eff] via-[#38bdf8] to-[#7dd3fc] shadow-[0_0_12px_#38bdf8]"
          style={{ width: `${(clamp(displayZ, 0, MAX_DEPTH) / MAX_DEPTH) * 100}%` }}
        />
      </div>
    </div>
  );
}
