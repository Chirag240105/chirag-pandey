import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, Server } from 'lucide-react';
import { ModalProjectData } from '../components/CaseStudyModal';
import { ProjectMedia } from '../components/ProjectMedia';
import { SectionHeader } from '../components/SectionHeader';
import { TiltCard } from '../components/TiltCard';
import { FEATURED_PROJECTS, FeaturedProject } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface FeaturedProjectsProps {
  onSelectProject: (project: ModalProjectData) => void;
}

function toModalData(p: FeaturedProject): ModalProjectData {
  return {
    slug: p.slug,
    title: p.title,
    subtitle: p.subtitle,
    pitch: p.pitch,
    role: p.role,
    stack: p.stack,
    liveUrl: p.liveUrl,
    liveStatusLabel: p.liveStatusLabel,
    githubUrl: p.githubUrl,
    caseStudy: p.caseStudy,
  };
}

export function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const triggerEl = triggerRef.current;
    const trackEl = trackRef.current;
    if (!triggerEl || !trackEl) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => Math.max(0, trackEl.scrollWidth - window.innerWidth + 120);

      gsap.to(trackEl, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 10%',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    });

    return () => mm.revert();
  }, [prefersReduced]);

  return (
    <section id="projects" className="relative py-20 md:py-28 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="03"
          label="Featured Work"
          title="Production Systems & Case Studies"
          subtitle="Scroll through the flagship builds below, or select any project to inspect architectural decisions, security controls, and test coverage."
        />
      </div>

      {/* Pinned horizontal track on lg+, clean vertical stack on mobile/tablet */}
      <div ref={triggerRef} className="w-full">
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row gap-6 lg:gap-8 px-4 sm:px-6 lg:px-12 lg:w-max"
        >
          {FEATURED_PROJECTS.map((project, index) => (
            <article
              key={project.slug}
              className="w-full lg:w-[680px] xl:w-[740px] shrink-0"
            >
              <TiltCard
                maxTilt={4}
                interactive
                onClick={() => onSelectProject(toModalData(project))}
                className="group h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7 cursor-pointer hover:border-[var(--accent-primary)]/45 transition-colors flex flex-col justify-between"
              >
                <div>
                  <ProjectMedia
                    slug={project.slug}
                    title={project.title}
                    subtitle={project.subtitle}
                    image={project.image}
                    videoUrl={project.videoUrl}
                    accentColor={project.accentColor}
                    stack={project.stack}
                  />

                  <div className="mt-5 flex items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
                    <span>
                      0{index + 1} · {project.role}
                    </span>
                    <span className="text-[var(--accent-primary)]">Click for case study</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                    {project.pitch}
                  </p>

                  {/* 3 Key Highlights */}
                  <ul className="mt-4 space-y-1.5 text-sm text-[var(--text-primary)]/90">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack & Links */}
                <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="font-mono text-xs text-[var(--text-muted)] line-clamp-2 max-w-md">
                    {project.stack.join(' · ')}
                  </p>

                  <div
                    className="flex items-center gap-2.5 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--accent-primary)] text-[#0A0F1C] hover:opacity-90 transition-opacity whitespace-nowrap"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : project.liveStatusLabel ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono border border-[var(--border-subtle)] text-[var(--text-muted)] whitespace-nowrap">
                        <Server className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                        {project.liveStatusLabel}
                      </span>
                    ) : null}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]/60 transition-colors whitespace-nowrap"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </TiltCard>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
