import { SocialIconRow } from './SocialIconRow';

interface FloatingDockProps {
  sections: { id: string; label: string }[];
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function FloatingDock({
  sections,
  activeSection,
  onNavigate,
}: FloatingDockProps) {
  return (
    <aside
      aria-label="Quick section dock"
      className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-40 items-center gap-3 px-4 py-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--glass-bg)] backdrop-blur-xl shadow-2xl"
    >
      {/* Section dots */}
      <div className="flex items-center gap-1.5 pr-2 border-r border-[var(--border-subtle)]">
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onNavigate(section.id)}
              title={section.label}
              aria-label={`Jump to ${section.label}`}
              className={`group relative flex items-center gap-1.5 px-2 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'text-[var(--accent-primary)] bg-[var(--bg-elevated)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full transition-transform ${
                  isActive
                    ? 'bg-[var(--accent-primary)] scale-125'
                    : 'bg-[var(--text-muted)]/40 group-hover:bg-[var(--text-primary)]'
                }`}
              />
              {isActive && <span>{section.label}</span>}
            </button>
          );
        })}
      </div>

      {/* Social quick row */}
      <SocialIconRow size="sm" />
    </aside>
  );
}
