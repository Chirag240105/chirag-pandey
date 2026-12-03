import { motion } from 'motion/react';
import { ArrowUpRight, Code2, Github, Linkedin } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { TiltCard } from '../components/TiltCard';
import { CODING_PROFILES, CodingProfile } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useReveal } from '../hooks/useReveal';

function getPlatformIcon(platform: CodingProfile['platform']) {
  const cls = 'w-5 h-5 text-[var(--accent-primary)]';
  switch (platform) {
    case 'GitHub':
      return <Github className={cls} />;
    case 'LeetCode':
      return <Code2 className={cls} />;
    case 'LinkedIn':
      return <Linkedin className={cls} />;
  }
}

export function CodingProfiles() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const prefersReduced = usePrefersReducedMotion();

  const formatMetric = (val?: string) => (val && val.trim().length > 0 ? val : '--');

  return (
    <section
      id="profiles"
      ref={ref}
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <SectionHeader
        number="06"
        label="Profiles"
        title="Coding Profiles & Code Activity"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CODING_PROFILES.map((profile, idx) => (
          <motion.a
            key={profile.platform}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="block group"
          >
            <TiltCard
              maxTilt={5}
              interactive
              className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 hover:border-[var(--accent-primary)]/45 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-center">
                    {getPlatformIcon(profile.platform)}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-[var(--text-primary)]">
                  {profile.platform}
                </h3>
                <p className="font-mono text-xs text-[var(--accent-primary)] mt-1">
                  @{profile.username}
                </p>
                <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">
                  {profile.description}
                </p>

                {profile.platform === 'GitHub' && profile.githubGraphImage && (
                  <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3">
                    <img
                      src={profile.githubGraphImage}
                      alt="GitHub contribution activity"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full rounded-lg"
                    />
                  </div>
                )}
              </div>

              {profile.primaryMetricLabel || profile.secondaryMetricLabel ? (
                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] grid grid-cols-2 gap-4">
                  {profile.primaryMetricLabel && (
                    <div>
                      <span className="block font-mono text-[11px] text-[var(--text-muted)]">
                        {profile.primaryMetricLabel}
                      </span>
                      <span className="mt-1 block font-display text-lg font-bold text-[var(--text-primary)] tabular-nums">
                        {formatMetric(profile.primaryMetricValue)}
                      </span>
                    </div>
                  )}

                  {profile.secondaryMetricLabel && (
                    <div>
                      <span className="block font-mono text-[11px] text-[var(--text-muted)]">
                        {profile.secondaryMetricLabel}
                      </span>
                      <span className="mt-1 block font-display text-lg font-bold text-[var(--text-primary)] tabular-nums">
                        {formatMetric(profile.secondaryMetricValue)}
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-xs text-[var(--accent-primary)]">
                  <span>View {profile.platform} profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              )}
            </TiltCard>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
