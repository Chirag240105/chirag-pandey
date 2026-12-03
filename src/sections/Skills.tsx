import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, Server, ShieldCheck, Database, Cpu, Terminal, Code2 } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { TiltCard } from '../components/TiltCard';
import { CORE_STRENGTHS, SKILL_CATEGORIES } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useReveal } from '../hooks/useReveal';

function getCategoryIcon(id: string) {
  const cls = 'w-4 h-4 text-[var(--accent-primary)]';
  switch (id) {
    case 'languages':
      return <Code2 className={cls} />;
    case 'ai-llm':
      return <Cpu className={cls} />;
    case 'backend-apis':
      return <Server className={cls} />;
    case 'databases-web':
      return <Database className={cls} />;
    case 'cloud-devops-testing':
      return <Terminal className={cls} />;
    case 'data-ml':
      return <Layers className={cls} />;
    case 'core-cs':
      return <ShieldCheck className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { ref, isVisible } = useReveal<HTMLElement>();
  const prefersReduced = usePrefersReducedMotion();

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" ref={ref} className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        number="02"
        label="Capabilities"
        title="Technical Stack & Core Strengths"
        subtitle="Focused on reliable API boundaries, type-safe schemas, database integrity, and practical ML integration."
      />

      {/* Core Strengths Highlight Row */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10"
      >
        <p className="font-mono text-xs text-[var(--text-muted)] mb-4">Core strengths</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CORE_STRENGTHS.map((strength) => (
            <TiltCard
              key={strength}
              maxTilt={5}
              className="rounded-2xl border border-[var(--accent-primary)]/25 bg-[var(--bg-surface)] px-4 py-4 flex items-center justify-center text-center hover:border-[var(--accent-primary)]/60 transition-colors"
            >
              <span className="font-display text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                {strength}
              </span>
            </TiltCard>
          ))}
        </div>
      </motion.div>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter skills by category"
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] w-fit mb-8"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          onClick={() => setActiveCategory('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            activeCategory === 'all'
              ? 'bg-[var(--accent-primary)] text-[#0A0F1C]'
              : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
          }`}
        >
          All
        </button>
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeCategory === cat.id
                ? 'bg-[var(--accent-primary)] text-[#0A0F1C]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Categorized Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleCategories.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={isVisible ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
          >
            <TiltCard
              maxTilt={4}
              className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {category.name}
                </h3>
                {getCategoryIcon(category.id)}
              </div>

              <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-[var(--text-muted)]">
                {category.items.map((item, itemIdx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span className="text-[var(--text-primary)]/90 hover:text-[var(--accent-primary)] transition-colors">
                      {item}
                    </span>
                    {itemIdx < category.items.length - 1 && (
                      <span aria-hidden="true" className="text-[var(--border-strong)]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
