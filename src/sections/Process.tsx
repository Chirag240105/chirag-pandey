import { motion } from 'motion/react';
import { CheckCircle2, Database, Search, Shield, Sparkles } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { TiltCard } from '../components/TiltCard';
import { ENGINEERING_PRINCIPLES, PROCESS_STEPS, ProcessStep } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useReveal } from '../hooks/useReveal';

function getStepIcon(iconName: ProcessStep['iconName']) {
  const cls = 'w-5 h-5 text-[var(--accent-primary)]';
  switch (iconName) {
    case 'search':
      return <Search className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'shield':
      return <Shield className={cls} />;
    case 'check':
      return <CheckCircle2 className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
  }
}

export function Process() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section
      id="process"
      ref={ref}
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <SectionHeader
        number="04"
        label="How I Work"
        title="Engineering Process & Principles"
        subtitle="Every system starts with failure modes and data invariants before adding interfaces or AI layers."
      />

      {/* 5-Step Process Grid */}
      <div className="relative grid grid-cols-1 md:grid-cols-5 gap-4">
        {PROCESS_STEPS.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={isVisible ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <TiltCard
              maxTilt={4}
              className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between hover:border-[var(--accent-primary)]/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-center">
                    {getStepIcon(item.iconName)}
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-display text-base font-bold text-[var(--text-primary)] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Engineering Principles Row */}
      <div className="mt-12">
        <p className="font-mono text-xs text-[var(--accent-primary)] mb-4">
          Engineering principles in production
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ENGINEERING_PRINCIPLES.map((principle, idx) => (
            <motion.div
              key={principle.title}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={isVisible ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.45, delay: 0.25 + idx * 0.07 }}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/45 p-5"
            >
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {principle.project}
              </span>
              <h4 className="mt-1.5 font-display text-base font-semibold text-[var(--text-primary)]">
                {principle.title}
              </h4>
              <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                {principle.example}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
