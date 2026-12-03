import { motion } from 'motion/react';
import { Award, GraduationCap, Users } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { TiltCard } from '../components/TiltCard';
import { EDUCATION_TIMELINE, EducationItem } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useReveal } from '../hooks/useReveal';

function getTypeIcon(type: EducationItem['type']) {
  const cls = 'w-4 h-4 text-[var(--accent-primary)]';
  switch (type) {
    case 'certification':
      return <Award className={cls} />;
    case 'activity':
      return <Users className={cls} />;
    default:
      return <GraduationCap className={cls} />;
  }
}

export function Education() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const prefersReduced = usePrefersReducedMotion();

  const certifications = EDUCATION_TIMELINE.filter((e) => e.type === 'certification');
  const academicAndActivities = EDUCATION_TIMELINE.filter((e) => e.type !== 'certification');

  return (
    <section
      id="education"
      ref={ref}
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <SectionHeader
        number="05"
        label="Credentials"
        title="Education, Certifications & Activities"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Timeline Column */}
        <div className="lg:col-span-7 relative">
          <div
            aria-hidden="true"
            className="absolute left-5 top-3 bottom-3 w-px bg-[var(--border-subtle)]"
          />

          <div className="space-y-6">
            {academicAndActivities.map((item, idx) => (
              <motion.div
                key={`${item.degree}-${item.period}`}
                initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                animate={isVisible ? { opacity: 1, x: 0 } : undefined}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-14"
              >
                <div className="absolute left-0 top-1.5 w-10 h-10 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] flex items-center justify-center">
                  {getTypeIcon(item.type)}
                </div>

                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[var(--text-muted)]">
                    <span>{item.period}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[var(--accent-primary)] tabular-nums">{item.score}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{item.institution}</p>
                  {item.details && (
                    <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">
                      {item.details}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Cards Column */}
        <div className="lg:col-span-5 space-y-5">
          <p className="font-mono text-xs text-[var(--accent-primary)]">
            Verified Certifications
          </p>
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.degree}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={isVisible ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, delay: 0.15 + idx * 0.1 }}
            >
              <TiltCard
                maxTilt={5}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 hover:border-[var(--accent-primary)]/45 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="w-11 h-11 rounded-xl border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-[var(--accent-primary)]" />
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                    {cert.period} · {cert.score}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                  {cert.degree}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--accent-primary)]">
                  {cert.institution}
                </p>
                {cert.details && (
                  <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">
                    {cert.details}
                  </p>
                )}
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
