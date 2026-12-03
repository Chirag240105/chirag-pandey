import { RefObject, useEffect } from 'react';
import { useIsTouchDevice } from './useIsTouchDevice';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

// Tunable Ribbon Cursor constants (switch to '#2DE2B0' and '#0F766E' for teal theme)
export const CURSOR_HEAD = '#3B82F6';
export const CURSOR_TAIL = '#1E3A8A';
export const TRAIL_POINTS = 36;
export const MAX_WIDTH = 2.6;
export const HEAD_LERP = 0.35;
export const CHAIN_LERP = 0.42;

export const DOT_RADIUS = 4; // 8px diameter
export const RING_BASE_RADIUS = 11; // 22px diameter
export const RING_HOVER_RADIUS = 22; // 44px diameter
export const RING_DOWN_RADIUS = 8; // 16px diameter

interface ChainPoint {
  x: number;
  y: number;
}

function parseHexRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function useRibbonCursor(canvasRef: RefObject<HTMLCanvasElement | null>): {
  enabled: boolean;
} {
  const isTouch = useIsTouchDevice();
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (isTouch || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const headRgb = parseHexRgb(CURSOR_HEAD);
    const tailRgb = parseHexRgb(CURSOR_TAIL);

    const head09 = `rgba(${headRgb.r}, ${headRgb.g}, ${headRgb.b}, 0.9)`;
    const tail035 = `rgba(${tailRgb.r}, ${tailRgb.g}, ${tailRgb.b}, 0.35)`;
    const tail0 = `rgba(${tailRgb.r}, ${tailRgb.g}, ${tailRgb.b}, 0)`;
    const dotFill = `rgb(${headRgb.r}, ${headRgb.g}, ${headRgb.b})`;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      settledDrawn = false;
    };

    // Pre-allocated chain and edge arrays (zero per-frame allocations)
    const points: ChainPoint[] = Array.from({ length: TRAIL_POINTS }, () => ({ x: -100, y: -100 }));
    const leftX = new Float64Array(TRAIL_POINTS);
    const leftY = new Float64Array(TRAIL_POINTS);
    const rightX = new Float64Array(TRAIL_POINTS);
    const rightY = new Float64Array(TRAIL_POINTS);
    const halfWidths = new Float64Array(TRAIL_POINTS);
    for (let i = 0; i < TRAIL_POINTS; i++) {
      halfWidths[i] =
        i === TRAIL_POINTS - 1
          ? 0
          : (MAX_WIDTH * 0.5) * Math.pow(1 - i / (TRAIL_POINTS - 1), 1.3);
    }

    let visible = false;
    let hovering = false;
    let pressed = false;
    let targetX = -100;
    let targetY = -100;
    let ringRadius = RING_BASE_RADIUS;
    let ringFillAlpha = 0;
    let ringStrokeAlpha = 0.35;
    let settledDrawn = false;
    let clearedAfterHide = true;

    let rafId = 0;
    let lastTime = performance.now();
    let paused = document.hidden;

    resize();

    const resetChain = (x: number, y: number) => {
      for (let i = 0; i < TRAIL_POINTS; i++) {
        points[i].x = x;
        points[i].y = y;
      }
    };

    const isInteractiveTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest('a, button, [role="button"], [data-cursor]'));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        resetChain(targetX, targetY);
        hovering = isInteractiveTarget(e.target);
        visible = true;
        clearedAfterHide = false;
        lastTime = performance.now();
        document.body.classList.add('has-custom-cursor');
      }
      settledDrawn = false;
    };

    const onPointerOver = (e: PointerEvent) => {
      const next = isInteractiveTarget(e.target);
      if (next !== hovering) {
        hovering = next;
        settledDrawn = false;
      }
    };

    const onPointerOut = (e: PointerEvent) => {
      const next = isInteractiveTarget(e.relatedTarget);
      if (next !== hovering) {
        hovering = next;
        settledDrawn = false;
      }
    };

    const onPointerDown = () => {
      if (!pressed) {
        pressed = true;
        settledDrawn = false;
      }
    };

    const onPointerUp = () => {
      if (pressed) {
        pressed = false;
        settledDrawn = false;
      }
    };

    const hideCursor = () => {
      visible = false;
      hovering = false;
      pressed = false;
      settledDrawn = false;
      document.body.classList.remove('has-custom-cursor');
    };

    const render = (now: number) => {
      if (paused) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!visible) {
        if (!clearedAfterHide) {
          ctx.clearRect(0, 0, width, height);
          clearedAfterHide = true;
        }
        rafId = requestAnimationFrame(render);
        return;
      }

      const targetRadius = pressed
        ? RING_DOWN_RADIUS
        : hovering
          ? RING_HOVER_RADIUS
          : RING_BASE_RADIUS;
      const targetFillAlpha = hovering && !pressed ? 0.12 : 0;
      const targetStrokeAlpha = hovering ? 0.65 : 0.35;

      const ringK = 1 - Math.pow(1 - 0.22, dt * 60);
      ringRadius += (targetRadius - ringRadius) * ringK;
      ringFillAlpha += (targetFillAlpha - ringFillAlpha) * ringK;
      ringStrokeAlpha += (targetStrokeAlpha - ringStrokeAlpha) * ringK;

      if (prefersReduced) {
        points[0].x = targetX;
        points[0].y = targetY;

        const ringSettled =
          Math.abs(ringRadius - targetRadius) < 0.02 &&
          Math.abs(ringFillAlpha - targetFillAlpha) < 0.002;

        if (!settledDrawn || !ringSettled) {
          ctx.clearRect(0, 0, width, height);

          ctx.beginPath();
          ctx.arc(points[0].x, points[0].y, ringRadius, 0, Math.PI * 2);
          if (ringFillAlpha > 0.004) {
            ctx.fillStyle = `rgba(${headRgb.r}, ${headRgb.g}, ${headRgb.b}, ${ringFillAlpha.toFixed(3)})`;
            ctx.fill();
          }
          ctx.lineWidth = 1;
          ctx.strokeStyle = `rgba(${headRgb.r}, ${headRgb.g}, ${headRgb.b}, ${ringStrokeAlpha.toFixed(3)})`;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(points[0].x, points[0].y, DOT_RADIUS, 0, Math.PI * 2);
          ctx.fillStyle = dotFill;
          ctx.fill();

          if (ringSettled) {
            settledDrawn = true;
          }
        }

        rafId = requestAnimationFrame(render);
        return;
      }

      const headK = 1 - Math.pow(1 - HEAD_LERP, dt * 60);
      const chainK = 1 - Math.pow(1 - CHAIN_LERP, dt * 60);

      points[0].x += (targetX - points[0].x) * headK;
      points[0].y += (targetY - points[0].y) * headK;

      let maxSpread = Math.hypot(targetX - points[0].x, targetY - points[0].y);

      for (let i = 1; i < TRAIL_POINTS; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        curr.x += (prev.x - curr.x) * chainK;
        curr.y += (prev.y - curr.y) * chainK;
        const d = Math.hypot(points[0].x - curr.x, points[0].y - curr.y);
        if (d > maxSpread) maxSpread = d;
      }

      const ringSettled =
        Math.abs(ringRadius - targetRadius) < 0.02 &&
        Math.abs(ringFillAlpha - targetFillAlpha) < 0.002;
      const chainConverged = maxSpread < 0.08;

      if (settledDrawn && chainConverged && ringSettled) {
        rafId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const head = points[0];
      const tail = points[TRAIL_POINTS - 1];
      const headTailDist = Math.hypot(tail.x - head.x, tail.y - head.y);

      if (headTailDist > 0.35) {
        let lastNx = 0;
        let lastNy = -1;

        for (let i = 0; i < TRAIL_POINTS; i++) {
          const prev = i === 0 ? points[0] : points[i - 1];
          const next = i === TRAIL_POINTS - 1 ? points[TRAIL_POINTS - 1] : points[i + 1];
          const dx = next.x - prev.x;
          const dy = next.y - prev.y;
          const len = Math.hypot(dx, dy);

          let nx = lastNx;
          let ny = lastNy;
          if (len > 0.0001) {
            nx = -dy / len;
            ny = dx / len;
            lastNx = nx;
            lastNy = ny;
          }

          const hw = halfWidths[i];
          leftX[i] = points[i].x + nx * hw;
          leftY[i] = points[i].y + ny * hw;
          rightX[i] = points[i].x - nx * hw;
          rightY[i] = points[i].y - ny * hw;
        }

        ctx.beginPath();
        ctx.moveTo(leftX[0], leftY[0]);

        for (let i = 1; i < TRAIL_POINTS - 1; i++) {
          const midX = (leftX[i] + leftX[i + 1]) * 0.5;
          const midY = (leftY[i] + leftY[i + 1]) * 0.5;
          ctx.quadraticCurveTo(leftX[i], leftY[i], midX, midY);
        }

        ctx.quadraticCurveTo(
          leftX[TRAIL_POINTS - 1],
          leftY[TRAIL_POINTS - 1],
          rightX[TRAIL_POINTS - 1],
          rightY[TRAIL_POINTS - 1]
        );

        for (let i = TRAIL_POINTS - 2; i >= 1; i--) {
          const midX = (rightX[i] + rightX[i - 1]) * 0.5;
          const midY = (rightY[i] + rightY[i - 1]) * 0.5;
          ctx.quadraticCurveTo(rightX[i], rightY[i], midX, midY);
        }

        ctx.quadraticCurveTo(rightX[0], rightY[0], leftX[0], leftY[0]);
        ctx.closePath();

        const grad = ctx.createLinearGradient(head.x, head.y, tail.x, tail.y);
        grad.addColorStop(0, head09);
        grad.addColorStop(0.5, tail035);
        grad.addColorStop(1, tail0);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Thin outer ring
      ctx.beginPath();
      ctx.arc(head.x, head.y, ringRadius, 0, Math.PI * 2);
      if (ringFillAlpha > 0.004) {
        ctx.fillStyle = `rgba(${headRgb.r}, ${headRgb.g}, ${headRgb.b}, ${ringFillAlpha.toFixed(3)})`;
        ctx.fill();
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(${headRgb.r}, ${headRgb.g}, ${headRgb.b}, ${ringStrokeAlpha.toFixed(3)})`;
      ctx.stroke();

      // Solid head dot
      ctx.beginPath();
      ctx.arc(head.x, head.y, DOT_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = dotFill;
      ctx.fill();

      settledDrawn = chainConverged && ringSettled;
      rafId = requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      paused = document.hidden;
      if (!paused && rafId === 0) {
        lastTime = performance.now();
        settledDrawn = false;
        rafId = requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerout', onPointerOut, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', hideCursor);
    window.addEventListener('blur', hideCursor);
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (!paused) {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', hideCursor);
      window.removeEventListener('blur', hideCursor);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [canvasRef, isTouch, prefersReduced]);

  return { enabled: !isTouch };
}
