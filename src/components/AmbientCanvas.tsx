import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface LightningSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
  alphaScale: number;
}

interface LightningBolt {
  segments: LightningSegment[];
  originX: number;
  originY: number;
  life: number;
  duration: number;
  isTeal: boolean;
}

function buildBoltSegments(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  displacement: number,
  depth: number,
  width: number,
  alphaScale: number,
  out: LightningSegment[]
) {
  if (depth <= 0) {
    out.push({ x1, y1, x2, y2, width, alphaScale });
    return;
  }

  const midX = (x1 + x2) * 0.5 + (Math.random() - 0.5) * displacement;
  const midY = (y1 + y2) * 0.5 + (Math.random() - 0.5) * displacement * 0.65;

  buildBoltSegments(x1, y1, midX, midY, displacement * 0.54, depth - 1, width, alphaScale, out);
  buildBoltSegments(midX, midY, x2, y2, displacement * 0.54, depth - 1, width, alphaScale, out);

  if (depth >= 2 && Math.random() < 0.42) {
    const branchLen = Math.hypot(x2 - x1, y2 - y1) * (0.45 + Math.random() * 0.35);
    const angle = Math.atan2(y2 - y1, x2 - x1) + (Math.random() > 0.5 ? 0.55 : -0.55);
    buildBoltSegments(
      midX,
      midY,
      midX + Math.cos(angle) * branchLen,
      midY + Math.sin(angle) * branchLen,
      displacement * 0.45,
      depth - 2,
      Math.max(0.7, width * 0.55),
      alphaScale * 0.55,
      out
    );
  }
}

function createLightningBolt(width: number, height: number): LightningBolt {
  const startX = width * (0.12 + Math.random() * 0.76);
  const startY = Math.random() < 0.7 ? -10 : height * Math.random() * 0.25;
  const endX = startX + (Math.random() - 0.5) * Math.min(340, width * 0.38);
  const endY = startY + height * (0.28 + Math.random() * 0.42);
  const segments: LightningSegment[] = [];

  buildBoltSegments(
    startX,
    startY,
    endX,
    endY,
    Math.min(130, width * 0.16),
    4,
    1.6,
    1,
    segments
  );

  return {
    segments,
    originX: startX,
    originY: Math.max(40, startY + 60),
    life: 0,
    duration: 420 + Math.random() * 180,
    isTeal: Math.random() > 0.35,
  };
}

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particleCount = width < 768 ? 18 : 34;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + (i % 3) * 0.6,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      alpha: 0.12 + Math.random() * 0.25,
      isSecondary: i % 4 === 0,
    }));

    let activeBolt: LightningBolt | null = null;
    let nextBoltCooldown = 900;
    let lastTime = performance.now();

    const render = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        animId = requestAnimationFrame(render);
        return;
      }

      const dt = Math.min(50, Math.max(1, now - lastTime));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isSecondary
          ? `rgba(124, 140, 255, ${p.alpha})`
          : `rgba(45, 226, 176, ${p.alpha})`;
        ctx.fill();
      }

      if (!activeBolt) {
        nextBoltCooldown -= dt;
        if (nextBoltCooldown <= 0) {
          activeBolt = createLightningBolt(width, height);
          nextBoltCooldown = 4200 + Math.random() * 3800;
        }
      } else {
        activeBolt.life += dt;
        const progress = activeBolt.life / activeBolt.duration;

        if (progress >= 1) {
          activeBolt = null;
        } else {
          // Crisp double-flicker envelope mimicking natural lightning decay
          const flicker =
            progress < 0.14
              ? progress / 0.14
              : progress < 0.26
                ? 0.35
                : progress < 0.38
                  ? 0.95
                  : Math.pow(1 - (progress - 0.38) / 0.62, 1.7);

          const rgb = activeBolt.isTeal ? '45, 226, 176' : '124, 140, 255';

          // Subtle atmospheric ambient glow near strike origin
          const flashRadius = Math.min(440, width * 0.42);
          const flash = ctx.createRadialGradient(
            activeBolt.originX,
            activeBolt.originY,
            0,
            activeBolt.originX,
            activeBolt.originY,
            flashRadius
          );
          flash.addColorStop(0, `rgba(${rgb}, ${(flicker * 0.11).toFixed(3)})`);
          flash.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = flash;
          ctx.fillRect(0, 0, width, height);

          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          // Outer glow pass
          for (const seg of activeBolt.segments) {
            ctx.beginPath();
            ctx.moveTo(seg.x1, seg.y1);
            ctx.lineTo(seg.x2, seg.y2);
            ctx.lineWidth = seg.width * 3.8;
            ctx.strokeStyle = `rgba(${rgb}, ${(flicker * seg.alphaScale * 0.16).toFixed(3)})`;
            ctx.stroke();
          }

          // Crisp core filament pass
          for (const seg of activeBolt.segments) {
            ctx.beginPath();
            ctx.moveTo(seg.x1, seg.y1);
            ctx.lineTo(seg.x2, seg.y2);
            ctx.lineWidth = seg.width;
            ctx.strokeStyle = `rgba(232, 244, 255, ${(flicker * seg.alphaScale * 0.55).toFixed(3)})`;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-75"
    />
  );
}
