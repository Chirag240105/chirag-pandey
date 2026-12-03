import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, Server, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProjectDecision } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface ModalProjectData {
  slug: string;
  title: string;
  subtitle: string;
  pitch: string;
  role?: string;
  stack: string[];
  liveUrl?: string;
  liveStatusLabel?: string;
  githubUrl: string;
  caseStudy: {
    problem: string;
    approach: string;
    decisions: ProjectDecision[];
    outcome: string;
  };
}

interface CaseStudyModalProps {
  project: ModalProjectData | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      prevFocus?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.2 }}
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md overscroll-contain"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto overscroll-contain touch-pan-y rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] p-6 sm:p-8 shadow-2xl focus:outline-none"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
              <div>
                <p className="font-mono text-xs text-[var(--accent-primary)] mb-2">
                  {project.subtitle}
                  {project.role ? ` · ${project.role}` : ''}
                </p>
                <h3 id="case-study-title" className="font-display text-2xl sm:text-3xl font-bold">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                  {project.pitch}
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="w-10 h-10 rounded-xl border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="py-6 space-y-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-mono text-xs text-[var(--accent-primary)] mb-2">
                    Problem
                  </h4>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {project.caseStudy.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs text-[var(--accent-primary)] mb-2">
                    My Approach
                  </h4>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {project.caseStudy.approach}
                  </p>
                </div>
              </div>

              {/* Key Decisions */}
              <div>
                <h4 className="font-mono text-xs text-[var(--accent-primary)] mb-3">
                  Key Decisions &amp; Architecture
                </h4>
                <div className="space-y-3">
                  {project.caseStudy.decisions.map((decision) => (
                    <div
                      key={decision.title}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4"
                    >
                      <h5 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {decision.title}
                      </h5>
                      <p className="mt-1 text-sm text-[var(--text-muted)] leading-relaxed">
                        {decision.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcome */}
              <div>
                <h4 className="font-mono text-xs text-[var(--accent-primary)] mb-2">
                  Outcome
                </h4>
                <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                  {project.caseStudy.outcome}
                </p>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="font-mono text-xs text-[var(--text-muted)] mb-2">
                  Tech Stack
                </h4>
                <p className="font-mono text-xs text-[var(--text-primary)] leading-relaxed">
                  {project.stack.join(' · ')}
                </p>
              </div>
            </div>

            {/* Footer actions */}
            <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[var(--accent-primary)] text-[#0A0F1C] hover:opacity-90 transition-opacity"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : project.liveStatusLabel ? (
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono border border-[var(--border-subtle)] text-[var(--text-muted)]">
                    <Server className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                    {project.liveStatusLabel}
                  </span>
                ) : null}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]/60 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] px-3 py-2"
              >
                Press Esc to close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
