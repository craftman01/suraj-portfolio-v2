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
  size: number;
  hue: 'blue' | 'cyan' | 'white';
}

interface BokehOrb {
  x: number;
  y: number;
  radius: number;
  speedX: number;
  speedY: number;
  alpha: number;
  color: string;
  depth: number;
}

interface Shard {
  angle: number;
  dist: number;
  z: number;
  size: number;
  spin: number;
  spinSpeed: number;
}

interface VortexParticle {
  angle: number;
  radius: number;
  yNorm: number;
  speed: number;
  size: number;
  alpha: number;
}

interface NebulaCloud {
  x: number;
  y: number;
  rx: number;
  color: string;
  alpha: number;
  phase: number;
  speed: number;
  depth: number;
}

interface DataTick {
  side: -1 | 1;
  offsetX: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

const SECTION_INDEX: Record<SpatialSection, number> = {
  home: 0,
  about: 1,
  experience: 2,
  work: 3,
  contact: 4,
};

/**
 * Multi-layered atmospheric Canvas 2D spatial world inspired by sztanki.com:
 * 1. Drifting volumetric nebula clouds (breaks flat solid gradient)
 * 2. Smoothly morphing station-specific ambient landmarks (Z = 0..4)
 * 3. Endless octagonal cobalt warp tunnel + 3D streaming starfield
 * 4. Peripheral constellation hairlines + soft foreground bokeh orbs
 * 5. Whisper-quiet cockpit edge telemetry ruler ticks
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

    const isMobile = window.innerWidth < 768;
    const STAR_COUNT = isMobile ? 130 : 260;
    const Z_DEPTH = 1.6;

    const createStar = (randomZ = true): Star3D => {
      const pick = Math.random();
      return {
        x: (Math.random() - 0.5) * 2.4,
        y: (Math.random() - 0.5) * 2.1,
        z: randomZ ? 0.08 + Math.random() * Z_DEPTH : Z_DEPTH,
        size: 0.7 + Math.random() * 1.45,
        hue: pick < 0.52 ? 'blue' : pick < 0.84 ? 'cyan' : 'white',
      };
    };

    const stars: Star3D[] = Array.from({ length: STAR_COUNT }, () => createStar(true));

    // Volumetric deep-space nebula clouds (soft multi-hue atmosphere)
    const nebulae: NebulaCloud[] = [
      { x: 0.2, y: 0.26, rx: 0.48, color: '30, 94, 255', alpha: 0.16, phase: 0.4, speed: 0.14, depth: 0.3 },
      { x: 0.82, y: 0.3, rx: 0.44, color: '67, 56, 202', alpha: 0.14, phase: 1.9, speed: 0.11, depth: 0.35 },
      { x: 0.72, y: 0.78, rx: 0.42, color: '6, 182, 212', alpha: 0.11, phase: 3.1, speed: 0.16, depth: 0.25 },
      { x: 0.24, y: 0.74, rx: 0.46, color: '37, 99, 235', alpha: 0.13, phase: 4.5, speed: 0.12, depth: 0.4 },
    ];

    // Out-of-focus foreground bokeh orbs around the edges
    const bokehOrbs: BokehOrb[] = Array.from({ length: isMobile ? 6 : 11 }, (_, i) => {
      const edge = i % 2 === 0 ? Math.random() * 0.26 : 0.74 + Math.random() * 0.26;
      const palettes = ['59, 130, 246', '56, 189, 248', '99, 102, 241'];
      return {
        x: edge,
        y: Math.random(),
        radius: 26 + Math.random() * 58,
        speedX: (Math.random() - 0.5) * 0.00018,
        speedY: -0.00012 - Math.random() * 0.00022,
        alpha: 0.035 + Math.random() * 0.045,
        color: palettes[i % palettes.length],
        depth: 0.7 + Math.random() * 0.9,
      };
    });

    // Floating wireframe diamond shards framing the Work tunnel flanks
    const shards: Shard[] = Array.from({ length: isMobile ? 6 : 12 }, (_, i) => ({
      angle: ((i / (isMobile ? 6 : 12)) * Math.PI * 2) + (Math.random() - 0.5) * 0.3,
      dist: 0.58 + Math.random() * 0.45,
      z: 0.2 + Math.random() * 1.2,
      size: 12 + Math.random() * 18,
      spin: Math.random() * Math.PI,
      spinSpeed: (Math.random() - 0.5) * 0.012,
    }));

    // Rising particle vortex for Contact finale
    const vortex: VortexParticle[] = Array.from({ length: isMobile ? 32 : 60 }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 0.05 + Math.random() * 0.28,
      yNorm: Math.random(),
      speed: 0.0014 + Math.random() * 0.0028,
      size: 1 + Math.random() * 1.9,
      alpha: 0.25 + Math.random() * 0.6,
    }));

    // Subtle vertical data ticks along far edges for Experience station
    const dataTicks: DataTick[] = Array.from({ length: isMobile ? 10 : 22 }, (_, i) => ({
      side: i % 2 === 0 ? -1 : 1,
      offsetX: 28 + Math.random() * 110,
      y: Math.random(),
      len: 14 + Math.random() * 34,
      speed: 0.0007 + Math.random() * 0.0014,
      alpha: 0.12 + Math.random() * 0.22,
    }));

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
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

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
      ctx.lineWidth = alpha > 0.18 ? 1.3 : 1;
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

    const drawHomeAtmosphere = (cx: number, cy: number, weight: number) => {
      if (weight <= 0.01) return;
      ctx.save();

      // Diagonal volumetric god-ray light shafts fanning behind wordmark
      const shaftCount = 5;
      for (let i = 0; i < shaftCount; i++) {
        const angle = -0.68 + i * 0.34 + (reducedMotion ? 0 : Math.sin(time * 0.32 + i) * 0.04);
        const len = Math.max(width, height) * 0.92;
        const spread = 0.09;
        const x1 = cx + Math.sin(angle - spread) * len;
        const y1 = cy - Math.cos(angle - spread) * len;
        const x2 = cx + Math.sin(angle + spread) * len;
        const y2 = cy - Math.cos(angle + spread) * len;

        const g = ctx.createLinearGradient(cx, cy, (x1 + x2) / 2, (y1 + y2) / 2);
        g.addColorStop(0, `rgba(96, 165, 250, ${0.11 * weight})`);
        g.addColorStop(0.45, `rgba(30, 94, 255, ${0.045 * weight})`);
        g.addColorStop(1, 'rgba(30, 94, 255, 0)');

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.closePath();
        ctx.fill();
      }

      // Faint radar compass rings framing the hero
      const r1 = Math.min(width, height) * 0.33;
      const r2 = Math.min(width, height) * 0.44;
      ctx.strokeStyle = `rgba(96, 165, 250, ${0.14 * weight})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r1, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([3, 9]);
      ctx.strokeStyle = `rgba(125, 211, 252, ${0.12 * weight})`;
      ctx.beginPath();
      ctx.arc(cx, cy, r2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Rotating sweep arc on outer compass
      const sweep = reducedMotion ? 0 : time * 0.25;
      ctx.strokeStyle = `rgba(125, 211, 252, ${0.38 * weight})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, r2, sweep, sweep + 0.42);
      ctx.stroke();

      ctx.restore();
    };

    const drawAboutAtmosphere = (cx: number, cy: number, weight: number) => {
      if (weight <= 0.01) return;
      ctx.save();

      // Expanding concentric sonar arcs
      const maxR = Math.min(width, height) * 0.56;
      for (let i = 0; i < 3; i++) {
        const phase = reducedMotion ? i / 3 : ((time * 0.14 + i / 3) % 1);
        const r = maxR * (0.2 + phase * 0.8);
        const alpha = (1 - phase) * 0.16 * weight;
        ctx.strokeStyle = `rgba(125, 211, 252, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, r, -Math.PI * 0.85, Math.PI * 0.85);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawExperienceAtmosphere = (cx: number, weight: number) => {
      if (weight <= 0.01) return;
      ctx.save();

      // Subtle 3D receding perspective floor grid
      const horizonY = height * 0.64;
      const baseAlpha = 0.22 * weight;
      ctx.strokeStyle = `rgba(59, 130, 246, ${baseAlpha})`;
      ctx.lineWidth = 1;

      const rays = 14;
      for (let i = -rays / 2; i <= rays / 2; i++) {
        const spread = i / (rays / 2);
        ctx.beginPath();
        ctx.moveTo(cx + spread * 60, horizonY);
        ctx.lineTo(width * 0.5 + spread * width * 1.15, height + 20);
        ctx.stroke();
      }

      const rowDrift = reducedMotion ? 0 : (time * 0.12) % 1;
      for (let i = 0; i < 9; i++) {
        const t = (i + rowDrift) / 9;
        const depth = Math.pow(t, 2.2);
        const y = horizonY + depth * (height - horizonY + 30);
        ctx.strokeStyle = `rgba(96, 165, 250, ${baseAlpha * (0.15 + depth * 0.85)})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Faint slow-falling vertical data ticks along far edges
      for (const tick of dataTicks) {
        if (!reducedMotion) {
          tick.y = (tick.y + tick.speed) % 1;
        }
        const x = tick.side === -1 ? tick.offsetX : width - tick.offsetX;
        const y = tick.y * height;
        const grad = ctx.createLinearGradient(x, y - tick.len, x, y);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        grad.addColorStop(1, `rgba(125, 211, 252, ${tick.alpha * weight})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(x, y - tick.len);
        ctx.lineTo(x, y);
        ctx.stroke();
      }

      ctx.restore();
    };

    const drawWorkAtmosphere = (cx: number, cy: number, weight: number, camVel: number) => {
      if (weight <= 0.01) return;
      ctx.save();

      // Drifting wireframe diamond shards flanking the Work showcase planes
      const fov = Math.min(width, height) * 0.72;
      for (const sh of shards) {
        if (!reducedMotion) {
          sh.spin += sh.spinSpeed;
          sh.z -= 0.0012 + camVel * 0.4;
          if (sh.z < 0.12) sh.z = 1.35;
          if (sh.z > 1.4) sh.z = 0.15;
        }
        const sx = cx + ((Math.cos(sh.angle) * sh.dist) / sh.z) * fov * 0.65;
        const sy = cy + ((Math.sin(sh.angle) * sh.dist) / sh.z) * fov * 0.48;
        const r = sh.size * (0.45 + (1.4 - sh.z) * 0.65);
        const alpha = (0.1 + (1.4 - sh.z) * 0.2) * weight;

        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(sh.spin);
        ctx.strokeStyle = `rgba(96, 165, 250, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.lineTo(r * 0.68, 0);
        ctx.lineTo(0, r);
        ctx.lineTo(-r * 0.68, 0);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    };

    const drawContactAtmosphere = (cx: number, weight: number) => {
      if (weight <= 0.01) return;
      ctx.save();

      // Rising glowing vortex particles drifting upward from the floor ring
      const floorY = height * 0.84;
      for (const vp of vortex) {
        if (!reducedMotion) {
          vp.yNorm += vp.speed;
          vp.angle += 0.006;
          if (vp.yNorm > 1) vp.yNorm = 0;
        }
        const x = cx + Math.cos(vp.angle) * width * vp.radius * (1 - vp.yNorm * 0.35);
        const y = floorY - vp.yNorm * height * 0.72;
        const fade = Math.sin(vp.yNorm * Math.PI);
        ctx.fillStyle = `rgba(125, 211, 252, ${vp.alpha * fade * weight})`;
        ctx.beginPath();
        ctx.arc(x, y, vp.size * (0.65 + (1 - vp.yNorm) * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const drawEdgeTelemetry = () => {
      if (isMobile) return;
      ctx.save();
      const leftX = 18;
      const topY = height * 0.24;
      const span = height * 0.52;
      const steps = 20;

      ctx.strokeStyle = 'rgba(96, 165, 250, 0.2)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= steps; i++) {
        const y = topY + (i / steps) * span;
        const major = i % 5 === 0;
        ctx.beginPath();
        ctx.moveTo(leftX, y);
        ctx.lineTo(leftX + (major ? 12 : 5), y);
        ctx.stroke();
      }

      // Subtle bottom-left corner crosshair
      const bx = 22;
      const by = height - 22;
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.26)';
      ctx.beginPath();
      ctx.moveTo(bx - 6, by);
      ctx.lineTo(bx + 6, by);
      ctx.moveTo(bx, by - 6);
      ctx.lineTo(bx, by + 6);
      ctx.stroke();
      ctx.restore();
    };

    const renderFrame = () => {
      time += 0.016;
      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      const fallbackZ = SECTION_INDEX[sectionRef.current] ?? 0;
      const camZ = cameraZRef ? cameraZRef.current : fallbackZ;
      const camVel = cameraVelRef ? cameraVelRef.current : 0;
      const absVel = Math.abs(camVel);

      const cx = width * 0.5 + (pointer.x - 0.5) * -58;
      const cy = height * 0.5 + (pointer.y - 0.5) * -42;

      // 1. Deep cosmic base
      const depthMix = Math.min(Math.max(camZ / 4, 0), 1);
      const bg = ctx.createRadialGradient(
        cx,
        cy * (0.86 + depthMix * 0.16),
        width * 0.03,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.94,
      );
      bg.addColorStop(0, depthMix > 0.72 ? '#0d2f7a' : '#0c2463');
      bg.addColorStop(0.38, '#05153c');
      bg.addColorStop(0.76, '#020b24');
      bg.addColorStop(1, '#010614');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // 2. Volumetric drifting nebula clouds
      for (const n of nebulae) {
        const driftX = reducedMotion ? 0 : Math.sin(time * n.speed + n.phase) * 0.045;
        const driftY = reducedMotion ? 0 : Math.cos(time * n.speed * 0.8 + n.phase) * 0.035;
        const nx = (n.x + driftX) * width + (pointer.x - 0.5) * -65 * n.depth;
        const ny = (n.y + driftY) * height + (pointer.y - 0.5) * -50 * n.depth;
        const rad = Math.max(width, height) * n.rx;
        const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, rad);
        ng.addColorStop(0, `rgba(${n.color}, ${n.alpha})`);
        ng.addColorStop(0.5, `rgba(${n.color}, ${n.alpha * 0.35})`);
        ng.addColorStop(1, `rgba(${n.color}, 0)`);
        ctx.fillStyle = ng;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Vanishing-point ambient glow (boosts during warp travel)
      const coreGlow = ctx.createRadialGradient(
        cx,
        cy,
        0,
        cx,
        cy,
        Math.min(width, height) * (0.3 + Math.min(absVel * 1.4, 0.25)),
      );
      coreGlow.addColorStop(0, `rgba(96, 165, 250, ${0.14 + Math.min(absVel * 0.65, 0.22)})`);
      coreGlow.addColorStop(0.5, 'rgba(30, 94, 255, 0.06)');
      coreGlow.addColorStop(1, 'rgba(30, 94, 255, 0)');
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      // 4. Smoothly cross-faded station-specific ambient worlds
      const wHome = Math.max(0, 1 - Math.abs(camZ - 0));
      const wAbout = Math.max(0, 1 - Math.abs(camZ - 1));
      const wExp = Math.max(0, 1 - Math.abs(camZ - 2));
      const wWork = Math.max(0, 1 - Math.abs(camZ - 3));
      const wContact = Math.max(0, 1 - Math.abs(camZ - 4));

      drawHomeAtmosphere(cx, cy, wHome);
      drawAboutAtmosphere(cx, cy, wAbout);
      drawExperienceAtmosphere(cx, wExp);
      drawWorkAtmosphere(cx, cy, wWork, camVel);
      drawContactAtmosphere(cx, wContact);

      // 5. Perspective corridor rays + octagonal tunnel gates
      ctx.save();
      const rayAlpha = 0.09 + wWork * 0.1 + Math.min(absVel * 0.8, 0.09);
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

      const ringCount = 9;
      const ringOffset = reducedMotion ? 0 : (camZ * 1.85 + time * 0.055) % 1;
      for (let i = 0; i < ringCount; i++) {
        const raw = (i + ringOffset) / ringCount;
        const depth = Math.pow(raw, 2.35);
        const halfW = width * (0.04 + depth * 0.84);
        const halfH = height * (0.04 + depth * 0.82);
        const boost = 1 + wWork * 0.45;
        const alpha = (0.035 + depth * 0.21) * boost * (raw > 0.9 ? (1 - raw) * 10 : 1);
        drawOctagonRing(cx, cy, halfW, halfH, alpha, i % 2 === 1 && depth < 0.55);
      }

      // 6. 3D Warp Starfield + peripheral constellation hairlines
      const baseDrift = reducedMotion ? 0 : 0.0018;
      const speedZ = reducedMotion ? 0 : baseDrift + camVel * 0.72;
      const fov = Math.min(width, height) * 0.72;
      const screenPts: { x: number; y: number; norm: number }[] = [];

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.z -= speedZ;

        if (s.z <= 0.04) {
          const fresh = createStar(false);
          s.x = fresh.x;
          s.y = fresh.y;
          s.z = Z_DEPTH;
        } else if (s.z > Z_DEPTH + 0.05) {
          const fresh = createStar(false);
          s.x = fresh.x;
          s.y = fresh.y;
          s.z = 0.06;
        }

        const px = cx + (s.x / s.z) * fov;
        const py = cy + (s.y / s.z) * fov;
        if (px < -60 || px > width + 60 || py < -60 || py > height + 60) continue;

        const norm = 1 - Math.min(s.z / Z_DEPTH, 1);
        if (!isMobile && norm > 0.25 && norm < 0.72 && screenPts.length < 48) {
          screenPts.push({ x: px, y: py, norm });
        }

        const alpha = 0.14 + norm * 0.82;
        const color =
          s.hue === 'cyan'
            ? `rgba(125, 211, 252, ${alpha})`
            : s.hue === 'blue'
              ? `rgba(96, 165, 250, ${alpha})`
              : `rgba(241, 245, 249, ${alpha * 0.92})`;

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

      // Faint hairline links between close midground stars (faded near center)
      if (!isMobile && absVel < 0.025) {
        ctx.save();
        ctx.lineWidth = 0.7;
        for (let i = 0; i < screenPts.length; i++) {
          const a = screenPts[i];
          const centerDist = Math.hypot(a.x - width * 0.5, a.y - height * 0.5);
          if (centerDist < Math.min(width, height) * 0.22) continue;
          for (let j = i + 1; j < screenPts.length; j++) {
            const b = screenPts[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 98) {
              const alpha = (1 - d / 98) * 0.14;
              ctx.strokeStyle = `rgba(96, 165, 250, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

      // 7. Soft foreground bokeh depth orbs (stronger mouse parallax)
      for (const orb of bokehOrbs) {
        if (!reducedMotion) {
          orb.x = (orb.x + orb.speedX + 1) % 1;
          orb.y = (orb.y + orb.speedY + 1) % 1;
        }
        const ox = orb.x * width + (pointer.x - 0.5) * -95 * orb.depth;
        const oy = orb.y * height + (pointer.y - 0.5) * -75 * orb.depth;
        const og = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.radius);
        og.addColorStop(0, `rgba(${orb.color}, ${orb.alpha})`);
        og.addColorStop(0.55, `rgba(${orb.color}, ${orb.alpha * 0.35})`);
        og.addColorStop(1, `rgba(${orb.color}, 0)`);
        ctx.fillStyle = og;
        ctx.beginPath();
        ctx.arc(ox, oy, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 8. Whisper-quiet edge telemetry ruler ticks
      drawEdgeTelemetry();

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
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      />
      {/* Ultra-subtle film grain kills dark navy gradient banding */}
      <div aria-hidden="true" className="cosmic-grain pointer-events-none fixed inset-0 -z-[9]" />
    </>
  );
}
