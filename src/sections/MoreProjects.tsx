import { motion } from 'motion/react';
import { ArrowUpRight, Github, Server } from 'lucide-react';
import { ModalProjectData } from '../components/CaseStudyModal';
import { TiltCard } from '../components/TiltCard';
import { MORE_PROJECTS, CompactProject } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useReveal } from '../hooks/useReveal';

interface MoreProjectsProps {
  onSelectProject: (project: ModalProjectData) => void;
}

function toModalData(p: CompactProject): ModalProjectData {
  return {
    slug: p.slug,
    title: p.title,
    subtitle: p.context,
    pitch: p.pitch,
    stack: p.stack,
    liveUrl: p.liveUrl,
    liveStatusLabel: p.liveStatusLabel,
    githubUrl: p.githubUrl,
    caseStudy: p.caseStudy,
  };
}

export function MoreProjects({ onSelectProject }: MoreProjectsProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section
      id="more-projects"
      ref={ref}
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-[var(--accent-primary)]">More Projects</span>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Full-Stack, MLOps &amp; Payment Systems
          </h3>
        </div>
        <p className="text-sm text-[var(--text-muted)] max-w-md">
          Additional builds across smart agriculture, campaign pipelines, MLOps lifecycle tracking, payment guardrails, and marketplace backends.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MORE_PROJECTS.map((project, idx) => (
          <motion.article
            key={project.slug}
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: idx * 0.07 }}
          >
            <TiltCard
              maxTilt={5}
              interactive
              onClick={() => onSelectProject(toModalData(project))}
              className="group h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 cursor-pointer hover:border-[var(--accent-primary)]/45 transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs text-[var(--accent-primary)] mb-2">
                  {project.context}
                </p>
                <h4 className="font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                  {project.title}
                </h4>
                <p className="mt-2.5 text-sm text-[var(--text-muted)] leading-relaxed">
                  {project.pitch}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] space-y-4">
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {project.stack.join(' · ')}
                </p>

                <div
                  className="flex flex-wrap items-center gap-2.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent-primary)] text-[#0A0F1C] hover:opacity-90 transition-opacity"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : project.liveStatusLabel ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border border-[var(--border-subtle)] text-[var(--text-muted)]">
                      <Server className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                      {project.liveStatusLabel}
                    </span>
                  ) : null}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]/60 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
