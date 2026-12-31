import { useEffect, useRef } from 'react';

/**
 * Glowing 3D Fibonacci particle sphere rendered on Canvas 2D.
 * Evokes the central blue particle sculpture aesthetic of sztanki.com's About chapter
 * while staying ultra-lightweight and universally supported across browsers.
 */
export function OrbitalCore() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    const SIZE = 360;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Precompute Fibonacci sphere points for even holographic coverage
    const POINT_COUNT = 340;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const points = Array.from({ length: POINT_COUNT }, (_, i) => {
      const y = 1 - (i / (POINT_COUNT - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
      };
    });

    let frame = 0;
    let angle = 0;

    const draw = () => {
      ctx.clearRect(0, 0, SIZE, SIZE);
      const cx = SIZE / 2;
      const cy = SIZE / 2;
      const r = SIZE * 0.34;

      // Ambient radial core glow
      const glow = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r * 1.45);
      glow.addColorStop(0, 'rgba(96, 165, 250, 0.32)');
      glow.addColorStop(0.42, 'rgba(30, 94, 255, 0.14)');
      glow.addColorStop(1, 'rgba(2, 9, 28, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, SIZE, SIZE);

      // Subtle wireframe orbital rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.24, r * 0.32, Math.sin(angle * 0.4) * 0.18 - 0.22, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(125, 211, 252, 0.16)';
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.12, r * 0.38, 0.48, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const cosY = Math.cos(angle);
      const sinY = Math.sin(angle);
      const tilt = 0.28;
      const cosX = Math.cos(tilt);
      const sinX = Math.sin(tilt);

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        // Rotate Y then slight X tilt
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const depth = (z2 + 1) / 2; // 0 = back, 1 = front
        const scale = 0.72 + depth * 0.46;
        const px = cx + x1 * r * scale;
        const py = cy + y2 * r * scale;
        const alpha = 0.12 + depth * 0.82;
        const dotSize = 0.7 + depth * 1.65;

        ctx.fillStyle =
          depth > 0.72
            ? `rgba(125, 211, 252, ${alpha})`
            : `rgba(59, 130, 246, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        angle += 0.0055;
        frame = window.requestAnimationFrame(draw);
      }
    };

    draw();

    const onChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (!reducedMotion) {
        frame = window.requestAnimationFrame(draw);
      }
    };
    motionQuery.addEventListener('change', onChange);

    return () => {
      window.cancelAnimationFrame(frame);
      motionQuery.removeEventListener('change', onChange);
    };
  }, []);

  return (
    <div className="relative mx-auto flex h-[280px] w-[280px] items-center justify-center sm:h-[340px] sm:w-[340px]">
      {/* Outer dashed telemetry ring */}
      <div
        aria-hidden="true"
        className="animate-orbital-spin absolute inset-2 rounded-full border border-dashed border-[#3b82f6]/30"
      />
      <div
        aria-hidden="true"
        className="animate-orbital-spin-reverse absolute inset-7 rounded-full border border-[#7dd3fc]/20"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="h-full w-full"
      />
      {/* Subtle core coordinates */}
      <div className="pointer-events-none absolute -bottom-1 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#7dd3fc]/70">
        <span>SYS.CORE</span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#7dd3fc]" />
        <span>REACT · UI</span>
      </div>
    </div>
  );
}
