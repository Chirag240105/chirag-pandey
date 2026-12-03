import { MARQUEE_TECH } from '../data/content';

export function Marquee() {
  const items = [...MARQUEE_TECH, ...MARQUEE_TECH];

  return (
    <div
      aria-label="Core technologies"
      className="marquee-wrapper relative border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 backdrop-blur-sm py-4 overflow-hidden select-none"
    >
      <div className="flex w-max animate-marquee">
        {items.map((tech, idx) => (
          <div key={`${tech}-${idx}`} className="flex items-center">
            <span className="font-mono text-xs sm:text-sm tracking-wider text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors px-5 sm:px-7 whitespace-nowrap">
              {tech}
            </span>
            <span aria-hidden="true" className="text-[var(--accent-primary)]/50 font-mono text-xs">
              /
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
