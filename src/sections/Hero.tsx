import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { SocialIconRow } from '../components/SocialIconRow';
import { HERO_CONFIG, PERSONAL_INFO } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

// Tunable head + eye tracking and scroll-split constants
export const HEAD_LERP = 0.06;
export const EYE_LERP = 0.2;
export const HEAD_MAX_TRANSLATE_X = 7;
export const HEAD_MAX_ROTATE_Y = 11;
export const HEAD_MAX_ROTATE_X = 6;
export const HEAD_MAX_ROTATE_Z = 2.6;
export const EYE_MAX_X = 8;
export const EYE_MAX_Y = 3.6;
export const IDLE_TIMEOUT_MS = 3500;
export const NAME_SLIDE_MAX_VW = 30;

interface HeroProps {
  onNavigate: (id: string) => void;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function Hero({ onNavigate }: HeroProps) {
  const prefersReduced = usePrefersReducedMotion();

  const trackRef = useRef<HTMLDivElement | null>(null);
  const figureRef = useRef<HTMLElement | null>(null);
  const headRef = useRef<SVGSVGElement | null>(null);
  const irisLRef = useRef<SVGImageElement | null>(null);
  const irisRRef = useRef<SVGImageElement | null>(null);
  const name1Ref = useRef<HTMLSpanElement | null>(null);
  const name2Ref = useRef<HTMLSpanElement | null>(null);
  const cueRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let lastMove = 0;
    let idle = true;
    const gaze = { x: 0, y: 0 };
    const eyes = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      lastMove = performance.now();
      idle = false;
    };

    const onPointerLeave = () => {
      idle = true;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;

    const frame = (t: number) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(frame);
        return;
      }

      const figure = figureRef.current;
      const head = headRef.current;
      const irisL = irisLRef.current;
      const irisR = irisRRef.current;
      const track = trackRef.current;
      const n1 = name1Ref.current;
      const n2 = name2Ref.current;
      const cue = cueRef.current;

      if (figure && head && irisL && irisR) {
        const fr = figure.getBoundingClientRect();
        const hx = fr.left + fr.width * 0.53;
        const hy = fr.top + fr.height * 0.36;

        let tx =
          idle && !finePointer
            ? Math.sin(t / 1800) * 0.6
            : clamp((mx - hx) / (window.innerWidth * 0.5), -1, 1);
        let ty =
          idle && !finePointer
            ? Math.sin(t / 2300) * 0.25
            : clamp((my - hy) / (window.innerHeight * 0.5), -1, 1);

        if (finePointer && t - lastMove > IDLE_TIMEOUT_MS) {
          tx = 0;
          ty = 0;
        }
        if (prefersReduced) {
          tx = 0;
          ty = 0;
        }

        gaze.x += (tx - gaze.x) * HEAD_LERP;
        gaze.y += (ty - gaze.y) * HEAD_LERP;
        eyes.x += (tx - eyes.x) * EYE_LERP;
        eyes.y += (ty - eyes.y) * EYE_LERP;

        head.style.transform = `perspective(900px) translateX(${(gaze.x * HEAD_MAX_TRANSLATE_X).toFixed(2)}px) rotateY(${(gaze.x * HEAD_MAX_ROTATE_Y).toFixed(2)}deg) rotateX(${(-gaze.y * HEAD_MAX_ROTATE_X).toFixed(2)}deg) rotateZ(${(gaze.x * HEAD_MAX_ROTATE_Z).toFixed(2)}deg)`;
        const eyeTransform = `translate(${(eyes.x * EYE_MAX_X).toFixed(2)}px, ${(eyes.y * EYE_MAX_Y).toFixed(2)}px)`;
        irisL.style.transform = eyeTransform;
        irisR.style.transform = eyeTransform;
      }

      if (track && n1 && n2 && cue) {
        if (prefersReduced) {
          n1.style.transform = 'translateX(0)';
          n2.style.transform = 'translateX(0)';
          cue.style.opacity = '1';
        } else {
          const trackRect = track.getBoundingClientRect();
          const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
          const p = clamp(-trackRect.top / maxScroll, 0, 1);
          n1.style.transform = `translateX(${(-p * NAME_SLIDE_MAX_VW).toFixed(2)}vw)`;
          n2.style.transform = `translateX(${(p * NAME_SLIDE_MAX_VW).toFixed(2)}vw)`;
          cue.style.opacity = String(1 - clamp(p * 6, 0, 1));
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [prefersReduced]);

  return (
    <div id="hero" ref={trackRef} className="relative h-[190vh] w-full">
      <section
        aria-label="Introduction"
        className="sticky top-0 h-[100svh] w-full overflow-hidden grid place-items-end justify-items-center"
      >
        {/* Subtle architectural grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--border-strong) 1px, transparent 1px), linear-gradient(to bottom, var(--border-strong) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        {/* Soft teal radial glow behind the figure */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -bottom-[10%] -translate-x-1/2 w-[min(900px,95vw)] aspect-square rounded-full blur-[34px] z-[1]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(var(--accent-primary-rgb), 0.3), transparent 70%)',
          }}
        />

        {/* LAYER 1 (BACK, z-10): Giant CHIRAG / PANDEY splitting horizontally on scroll */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center items-center select-none pb-[6vh] px-2"
        >
          <div
            className="font-display font-extrabold tracking-[-0.04em] leading-[0.82] uppercase text-center"
            style={{ fontSize: 'clamp(4.75rem, 21vw, 21rem)' }}
          >
            <span
              ref={name1Ref}
              className="block will-change-transform bg-gradient-to-b from-[#E8EEF7]/90 to-[#E8EEF7]/10 bg-clip-text text-transparent"
            >
              {PERSONAL_INFO.firstName}
            </span>
            <span
              ref={name2Ref}
              className="block will-change-transform bg-gradient-to-b from-[#E8EEF7]/85 to-[#E8EEF7]/10 bg-clip-text text-transparent"
            >
              {PERSONAL_INFO.lastName}
            </span>
          </div>
        </div>

        {/* LAYER 2 (MIDDLE, z-20): Layered static body + tracking head & irises */}
        <figure
          ref={figureRef}
          className="relative z-20 h-[min(70vh,138vw)] sm:h-[min(90vh,138vw)] aspect-[816/1284] max-w-[100vw] m-0 pointer-events-none"
        >
          <img
            src={HERO_CONFIG.bodyImage}
            alt=""
            className="absolute left-0 w-full block select-none"
            style={{
              top: 'calc(705 / 1284 * 100%)',
              height: 'calc(579 / 1284 * 100%)',
            }}
          />

          <svg
            ref={headRef}
            viewBox="0 0 816 745"
            role="img"
            aria-label={`Illustrated portrait of ${PERSONAL_INFO.fullName}, whose head and eyes follow the cursor`}
            className="absolute left-0 top-0 w-full overflow-visible will-change-transform"
            style={{
              height: 'calc(745 / 1284 * 100%)',
              transformOrigin: '53% 100%',
              transform: 'perspective(900px)',
            }}
          >
            <defs>
              <clipPath id="eyeL">
                <ellipse cx="368" cy="450.5" rx="31" ry="8" />
              </clipPath>
              <clipPath id="eyeR">
                <ellipse cx="514" cy="451.5" rx="31" ry="8" />
              </clipPath>
            </defs>

            <image href={HERO_CONFIG.headImage} x="0" y="0" width="816" height="745" />

            <g clipPath="url(#eyeL)">
              <image
                ref={irisLRef}
                href={HERO_CONFIG.irisLeftImage}
                x="354"
                y="434"
                width="28"
                height="28"
              />
            </g>
            <g clipPath="url(#eyeR)">
              <image
                ref={irisRRef}
                href={HERO_CONFIG.irisRightImage}
                x="500"
                y="435"
                width="28"
                height="28"
              />
            </g>
          </svg>
        </figure>

        {/* LAYER 3 (FRONT, z-30): Editorial UI flanking the figure without touching the face */}
        <div className="pointer-events-none absolute inset-0 z-30 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-20 pb-8 md:pt-24 md:pb-12 flex flex-col justify-between">
          {/* Upper row */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="pointer-events-auto max-w-md">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--glass-bg)] backdrop-blur-md mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-primary)]" />
                </span>
                <span className="font-mono text-xs text-[var(--text-primary)]">
                  {PERSONAL_INFO.availability}
                </span>
              </div>

              <p className="font-mono text-xs sm:text-sm tracking-wide text-[var(--accent-primary)] mb-2">
                {PERSONAL_INFO.role}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight leading-[1.15] text-[var(--text-primary)] [text-wrap:balance]">
                {PERSONAL_INFO.tagline}
              </h1>
            </div>

            <div className="hidden lg:flex flex-col items-end text-right max-w-xs">
              <span className="font-mono text-xs text-[var(--text-muted)]">
                KIET Group of Institutions
              </span>
              <span className="font-mono text-xs text-[var(--text-primary)] mt-1 tabular-nums">
                B.Tech CSE · 2024 - 2028
              </span>
            </div>
          </div>

          {/* Lower row */}
          <div className="mt-auto pt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="pointer-events-auto max-w-sm rounded-2xl border border-[var(--border-subtle)] bg-[var(--glass-bg)] backdrop-blur-md p-4 sm:p-5">
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {PERSONAL_INFO.shortLine}
              </p>
              <div className="mt-4">
                <SocialIconRow size="sm" />
              </div>
            </div>

            <div className="pointer-events-auto flex flex-col items-start lg:items-end gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton
                  onClick={() => onNavigate('projects')}
                  className="px-5 py-3 rounded-xl text-sm font-semibold bg-[var(--accent-primary)] text-[#0A0F1C] hover:opacity-95 transition-opacity gap-2 shadow-lg"
                >
                  <span>View Projects</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>

                <MagneticButton
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--glass-bg)] backdrop-blur-md text-[var(--text-primary)] hover:border-[var(--accent-primary)]/60 transition-colors gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </MagneticButton>

                <MagneticButton
                  onClick={() => onNavigate('contact')}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Contact
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>

        {/* Centered scroll cue fading on scroll */}
        <button
          ref={cueRef}
          type="button"
          onClick={() => onNavigate('about')}
          className="absolute left-1/2 bottom-4 -translate-x-1/2 z-30 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-opacity"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </section>
    </div>
  );
}
