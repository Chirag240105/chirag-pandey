import { motion } from 'motion/react';
import { SectionHeader } from '../components/SectionHeader';
import { TiltCard } from '../components/TiltCard';
import { ABOUT_CONTENT } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useReveal } from '../hooks/useReveal';

export function About() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const prefersReduced = usePrefersReducedMotion();

  const firstPara = ABOUT_CONTENT.paragraphs[0];
  const phrase = ABOUT_CONTENT.leadPhrase;
  const splitIdx = firstPara.indexOf(phrase);
  const beforePhrase = splitIdx >= 0 ? firstPara.slice(0, splitIdx) : firstPara;
  const afterPhrase = splitIdx >= 0 ? firstPara.slice(splitIdx + phrase.length) : '';

  return (
    <section id="about" ref={ref} className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        number="01"
        label="About"
        title="Backend discipline meets practical AI."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Bio Column */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24, filter: 'blur(6px)' }}
          animate={isVisible ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <p className="text-lg sm:text-xl leading-relaxed text-[var(--text-primary)] font-normal">
            {beforePhrase}
            {splitIdx >= 0 && (
              <span className="relative inline font-medium text-[var(--text-primary)]">
                <span className="relative z-10">{phrase}</span>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: prefersReduced ? 1 : 0 }}
                  animate={isVisible ? { scaleX: 1 } : undefined}
                  transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 bottom-0.5 h-[6px] w-full origin-left bg-[var(--accent-primary)]/28 rounded-sm"
                />
              </span>
            )}
            {afterPhrase}
          </p>

          <p className="text-base sm:text-lg leading-relaxed text-[var(--text-muted)]">
            {ABOUT_CONTENT.paragraphs[1]}
          </p>
        </motion.div>

        {/* Right Bento Fact Grid */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24, filter: 'blur(6px)' }}
          animate={isVisible ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {ABOUT_CONTENT.bentoFacts.map((fact) => (
            <TiltCard
              key={fact.label}
              maxTilt={4}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <span className="block font-mono text-xs text-[var(--accent-primary)] mb-2">
                {fact.label}
              </span>
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                {fact.value}
              </h3>
              {fact.detail && (
                <p className="mt-1.5 text-sm text-[var(--text-muted)] leading-snug">
                  {fact.detail}
                </p>
              )}
            </TiltCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
