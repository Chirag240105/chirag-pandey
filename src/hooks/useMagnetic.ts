import { useCallback, useEffect, useRef, useState } from 'react';
import { useIsTouchDevice } from './useIsTouchDevice';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

interface UseMagneticOptions {
  radius?: number;
  strength?: number;
}

export function useMagnetic<T extends HTMLElement = HTMLElement>({
  radius = 80,
  strength = 0.28,
}: UseMagneticOptions = {}) {
  const ref = useRef<T | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isTouch = useIsTouchDevice();
  const prefersReduced = usePrefersReducedMotion();
  const disabled = isTouch || prefersReduced;

  const reset = useCallback(() => {
    setOffset({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    if (disabled) {
      setOffset({ x: 0, y: 0 });
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.hypot(dx, dy);

      if (dist < radius + Math.max(rect.width, rect.height) / 2) {
        setOffset({
          x: dx * strength,
          y: dy * strength,
        });
      } else if (offset.x !== 0 || offset.y !== 0) {
        setOffset({ x: 0, y: 0 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [disabled, radius, strength, offset.x, offset.y]);

  return {
    ref,
    style: disabled
      ? undefined
      : {
          transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
          transition:
            offset.x === 0 && offset.y === 0
              ? 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)'
              : 'transform 0.12s cubic-bezier(0.16, 1, 0.3, 1)',
        },
    reset,
  };
}
