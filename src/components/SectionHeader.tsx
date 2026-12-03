import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ScrambleText } from './ScrambleText';
import { SplitText } from './SplitText';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  number: string;
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ number, label, title, subtitle }: SectionHeaderProps) {
  const numRef = useRef<HTMLSpanElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced || !numRef.current) return;
    const el = numRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 24 },
        {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <div className="relative mb-12 md:mb-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <ScrambleText
            text={label}
            className="inline-block font-mono text-xs tracking-wider text-[var(--accent-primary)] mb-3"
          />
          <SplitText
            text={title}
            as="h2"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]"
          />
          {subtitle && (
            <p className="mt-4 max-w-2xl text-base md:text-lg text-[var(--text-muted)] leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <span
          ref={numRef}
          aria-hidden="true"
          className="hidden sm:block font-display text-6xl md:text-8xl font-extrabold leading-none select-none text-transparent text-stroke-subtle opacity-60 tabular-nums shrink-0"
        >
          {number}
        </span>
      </div>
      <div className="mt-6 h-px w-full bg-[var(--border-subtle)]" />
    </div>
  );
}
