import { ReactNode } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
  download?: boolean | string;
}

export function MagneticButton({
  children,
  href,
  target,
  rel,
  onClick,
  className = '',
  ariaLabel,
  type = 'button',
  strength = 0.25,
  download,
}: MagneticButtonProps) {
  const { ref, style, reset } = useMagnetic<HTMLAnchorElement & HTMLButtonElement>({
    radius: 80,
    strength,
  });

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        target={target}
        rel={rel}
        download={download}
        onClick={onClick}
        onMouseLeave={reset}
        aria-label={ariaLabel}
        style={style}
        className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseLeave={reset}
      aria-label={ariaLabel}
      style={style}
      className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 ${className}`}
    >
      {children}
    </button>
  );
}
