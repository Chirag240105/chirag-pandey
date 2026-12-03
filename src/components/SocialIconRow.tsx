import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { SOCIAL_LINKS, SocialLink } from '../data/content';
import { MagneticButton } from './MagneticButton';

interface SocialIconRowProps {
  size?: 'sm' | 'md';
  className?: string;
}

function getIcon(id: SocialLink['id'], iconClass: string) {
  switch (id) {
    case 'github':
      return <Github className={iconClass} />;
    case 'linkedin':
      return <Linkedin className={iconClass} />;
    case 'leetcode':
      return <Code2 className={iconClass} />;
    case 'email':
      return <Mail className={iconClass} />;
    default:
      return <Code2 className={iconClass} />;
  }
}

export function SocialIconRow({ size = 'md', className = '' }: SocialIconRowProps) {
  const activeLinks = SOCIAL_LINKS.filter((link) => link.href.trim().length > 0);
  const btnSize = size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';
  const iconClass = size === 'sm' ? 'w-4 h-4' : 'w-[18px] h-[18px]';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {activeLinks.map((link) => {
        const isMail = link.href.startsWith('mailto:');
        return (
          <MagneticButton
            key={link.id}
            href={link.href}
            target={isMail ? undefined : '_blank'}
            rel={isMail ? undefined : 'noopener noreferrer'}
            ariaLabel={link.label}
            strength={0.32}
            className={`${btnSize} rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)]/50 transition-colors duration-200`}
          >
            {getIcon(link.id, iconClass)}
          </MagneticButton>
        );
      })}
    </div>
  );
}
