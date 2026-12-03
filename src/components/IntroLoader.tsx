import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface IntroLoaderProps {
  onComplete: () => void;
}

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [count, setCount] = useState(0);
  const [isDone, setIsDone] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setIsDone(true);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsDone(true);
          onComplete();
        }, 240);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cancelAnimationFrame(rafId);
        setIsDone(true);
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0A0F1C] text-[#E8EEF7] px-6 py-8 md:px-12 md:py-10"
          role="dialog"
          aria-label="Loading portfolio"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs tracking-wider text-[#9AA8BD]">
              {PERSONAL_INFO.fullName}
            </span>
            <button
              type="button"
              onClick={() => {
                setIsDone(true);
                onComplete();
              }}
              className="font-mono text-xs text-[#9AA8BD] hover:text-[#2DE2B0] transition-colors px-3 py-1.5 rounded-lg border border-white/10"
            >
              Skip intro
            </button>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="font-mono text-xs text-[#2DE2B0] mb-3"
              >
                {PERSONAL_INFO.role}
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight"
              >
                {PERSONAL_INFO.fullName}
              </motion.h2>
            </div>

            <div className="font-mono text-5xl sm:text-7xl font-semibold tabular-nums text-[#2DE2B0]">
              {String(count).padStart(2, '0')}
              <span className="text-2xl text-[#9AA8BD] ml-1">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
