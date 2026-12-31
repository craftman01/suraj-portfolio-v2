import { useEffect, useRef, type MutableRefObject } from 'react';

export type SpatialSection = 'home' | 'about' | 'experience' | 'work' | 'contact';

interface CosmicBackdropProps {
  /** Live virtual camera depth (0 = Home .. 4 = Contact), updated outside React renders */
  cameraZRef?: MutableRefObject<number>;
  /** Live virtual camera velocity (positive = flying forward into screen) */
  cameraVelRef?: MutableRefObject<number>;
  /** Optional static fallback section (e.g., on case study pages) */
  activeSection?: SpatialSection;
}

interface Star3D {
  x: number;
  y: number;
  z: number;
  prevZ: number;
  size: number;
  hue: 'blue' | 'cyan' | 'white';
}

/**
 * True Z-axis 3D warp-tunnel Canvas 2D backdrop inspired by sztanki.com:
 * - Stars rush radially past the camera when scrolling forward (and reverse when scrolling back)
 * - Endless cobalt octagonal corridor frames glide smoothly with camera depth Z
 * - Subtle warp streak motion blur proportional to scroll velocity
 * - Mouse-reactive horizon parallax and volumetric atmospheric glow
 */
export function CosmicBackdrop({
  cameraZRef,
  cameraVelRef,
  activeSection = 'home',
}: CosmicBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sectionRef = useRef(activeSection);

  useEffect(() => {
    sectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
    let time = 0;

    const STAR_COUNT = window.innerWidth < 768 ? 140 : 280;
    const Z_DEPTH = 1.6;

    const createStar = (randomZ = true): Star3D => {
      const pick = Math.random();
      return {
        x: (Math.random() - 0.5) * 2.4,
        y: (Math.random() - 0.5) * 2.1,
        z: randomZ ? 0.08 + Math.random() * Z_DEPTH : Z_DEPTH,
        prevZ: randomZ ? 0.08 + Math.random() * Z_DEPTH : Z_DEPTH,
        size: 0.7 + Math.random() * 1.4,
        hue: pick < 0.52 ? 'blue' : pick < 0.84 ? 'cyan' : 'white',
      };
    };

    const stars: Star3D[] = Array.from({ length: STAR_COUNT }, () => createStar(true));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX / Math.max(width, 1);
      pointer.targetY = e.clientY / Math.max(height, 1);
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    /** Draw a chamfered octagonal wireframe tunnel ring at normalized depth d in (0..1] */
    const drawOctagonRing = (
      cx: number,
      cy: number,
      halfW: number,
      halfH: number,
      alpha: number,
      dashed = false,
    ) => {
      const cutX = halfW * 0.24;
      const cutY = halfH * 0.24;
      ctx.save();
      ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
      ctx.lineWidth = alpha > 0.16 ? 1.25 : 1;
      if (dashed) ctx.setLineDash([5, 10]);
      ctx.beginPath();
      ctx.moveTo(cx - halfW + cutX, cy - halfH);
      ctx.lineTo(cx + halfW - cutX, cy - halfH);
      ctx.lineTo(cx + halfW, cy - halfH + cutY);
      ctx.lineTo(cx + halfW, cy + halfH - cutY);
      ctx.lineTo(cx + halfW - cutX, cy + halfH);
      ctx.lineTo(cx - halfW + cutX, cy + halfH);
      ctx.lineTo(cx - halfW, cy + halfH - cutY);
      ctx.lineTo(cx - halfW, cy - halfH + cutY);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    };

    const renderFrame = () => {
      time += 0.016;
      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      const camZ = cameraZRef ? cameraZRef.current : 0;
      const camVel = cameraVelRef ? cameraVelRef.current : 0;
      const absVel = Math.abs(camVel);

      // Center vanishing point subtly follows pointer
      const cx = width * 0.5 + (pointer.x - 0.5) * -58;
      const cy = height * 0.5 + (pointer.y - 0.5) * -42;

      // Deep space atmospheric backdrop shifting hue subtly with Z depth
      const depthMix = Math.min(Math.max(camZ / 4, 0), 1);
      const bg = ctx.createRadialGradient(
        cx,
        cy * (0.86 + depthMix * 0.16),
        width * 0.03,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.92,
      );
      bg.addColorStop(0, depthMix > 0.72 ? '#0b2a6b' : '#0b225c');
      bg.addColorStop(0.36, '#05153c');
      bg.addColorStop(0.76, '#020b24');
      bg.addColorStop(1, '#010614');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle glowing vanishing-point core pulse (intensifies during travel)
      const coreGlow = ctx.createRadialGradient(
        cx,
        cy,
        0,
        cx,
        cy,
        Math.min(width, height) * (0.28 + Math.min(absVel * 1.4, 0.24)),
      );
      coreGlow.addColorStop(0, `rgba(96, 165, 250, ${0.12 + Math.min(absVel * 0.65, 0.22)})`);
      coreGlow.addColorStop(0.5, 'rgba(30, 94, 255, 0.06)');
      coreGlow.addColorStop(1, 'rgba(30, 94, 255, 0)');
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      // 8-ray perspective corridor lines emanating from the vanishing point
      ctx.save();
      const rayAlpha = sectionRef.current === 'work' || absVel > 0.02 ? 0.18 : 0.1;
      ctx.strokeStyle = `rgba(59, 130, 246, ${rayAlpha})`;
      ctx.lineWidth = 1;
      const corners = [
        [0.14, 0],
        [0.86, 0],
        [1, 0.18],
        [1, 0.82],
        [0.86, 1],
        [0.14, 1],
        [0, 0.82],
        [0, 0.18],
      ];
      for (const [rx, ry] of corners) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(rx * width, ry * height);
        ctx.stroke();
      }
      ctx.restore();

      // Continuous octagonal tunnel rings moving past camera with Z depth
      const ringCount = 9;
      const ringOffset = reducedMotion ? 0 : (camZ * 1.85 + time * 0.055) % 1;
      for (let i = 0; i < ringCount; i++) {
        const raw = (i + ringOffset) / ringCount;
        // Exponential perspective projection gives dramatic "flying inside a tube" depth
        const depth = Math.pow(raw, 2.35);
        const halfW = width * (0.04 + depth * 0.84);
        const halfH = height * (0.04 + depth * 0.82);
        const alpha = (0.03 + depth * 0.22) * (raw > 0.9 ? (1 - raw) * 10 : 1);
        drawOctagonRing(cx, cy, halfW, halfH, alpha, i % 2 === 1 && depth < 0.55);
      }

      // 3D Warp Starfield streaming along Z axis!
      const baseDrift = reducedMotion ? 0 : 0.0018;
      const speedZ = reducedMotion ? 0 : baseDrift + camVel * 0.72;
      const fov = Math.min(width, height) * 0.72;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.prevZ = s.z;
        s.z -= speedZ;

        if (s.z <= 0.04) {
          const fresh = createStar(false);
          s.x = fresh.x;
          s.y = fresh.y;
          s.z = Z_DEPTH;
          s.prevZ = Z_DEPTH;
        } else if (s.z > Z_DEPTH + 0.05) {
          const fresh = createStar(false);
          s.x = fresh.x;
          s.y = fresh.y;
          s.z = 0.06;
          s.prevZ = 0.06;
        }

        const px = cx + (s.x / s.z) * fov;
        const py = cy + (s.y / s.z) * fov;

        if (px < -60 || px > width + 60 || py < -60 || py > height + 60) continue;

        const norm = 1 - Math.min(s.z / Z_DEPTH, 1);
        const alpha = 0.14 + norm * 0.82;
        const color =
          s.hue === 'cyan'
            ? `rgba(125, 211, 252, ${alpha})`
            : s.hue === 'blue'
              ? `rgba(96, 165, 250, ${alpha})`
              : `rgba(241, 245, 249, ${alpha * 0.92})`;

        // Render warp streaks when moving smoothly through Z space
        if (!reducedMotion && absVel > 0.004) {
          const streakZ = Math.min(Z_DEPTH, Math.max(0.04, s.z + camVel * 1.45));
          const sx = cx + (s.x / streakZ) * fov;
          const sy = cy + (s.y / streakZ) * fov;
          ctx.strokeStyle = color;
          ctx.lineWidth = s.size * (0.65 + norm * 0.9);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(px, py);
          ctx.stroke();
        } else {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(px, py, s.size * (0.45 + norm * 0.95), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [cameraZRef, cameraVelRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
