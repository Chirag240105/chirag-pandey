import { useRef } from 'react';
import { useRibbonCursor } from '../hooks/useRibbonCursor';

export function RibbonCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { enabled } = useRibbonCursor(canvasRef);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999]"
    />
  );
}
