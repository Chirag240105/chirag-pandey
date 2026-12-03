import { ArrowUp } from 'lucide-react';
import { SocialIconRow } from '../components/SocialIconRow';
import { PERSONAL_INFO } from '../data/content';

interface FooterProps {
  onBackToTop: () => void;
  easterActive: boolean;
}

export function Footer({ onBackToTop, easterActive }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/45 py-10 pb-24 md:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            Designed &amp; built by {PERSONAL_INFO.fullName}
          </p>
          <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
            &copy; {PERSONAL_INFO.year} · {easterActive ? 'Konami accent mode active' : 'All rights reserved'}
          </p>
        </div>

        <SocialIconRow size="sm" />

        <button
          type="button"
          onClick={onBackToTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)] transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
