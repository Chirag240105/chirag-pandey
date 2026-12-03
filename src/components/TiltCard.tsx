import { MouseEvent, ReactNode, useRef, useState } from 'react';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
  interactive?: boolean;
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  onClick,
  interactive = false,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isTouch = useIsTouchDevice();
  const prefersReduced = usePrefersReducedMotion();
  const disabled = isTouch || prefersReduced;

  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (disabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 2 * maxTilt;
    const rx = (0.5 - py) * 2 * maxTilt;

    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div
      ref={cardRef}
      data-cursor={interactive ? 'true' : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={
        disabled
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transition: tilt.active
                ? 'transform 0.14s cubic-bezier(0.16, 1, 0.3, 1)'
                : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
            }
      }
      className={`relative overflow-hidden ${className}`}
    >
      {!disabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(var(--accent-primary-rgb), 0.12), transparent 60%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
