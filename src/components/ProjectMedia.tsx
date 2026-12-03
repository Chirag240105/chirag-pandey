import { useRef, useState } from 'react';
import { Layers, ShieldCheck, Cpu, LineChart, Orbit } from 'lucide-react';

interface ProjectMediaProps {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  videoUrl?: string;
  accentColor: 'teal' | 'indigo';
  stack: string[];
}

function getBlueprintIcon(slug: string) {
  const cls = 'w-6 h-6 text-[var(--accent-primary)]';
  switch (slug) {
    case 'orbit':
      return <Orbit className={cls} />;
    case 'agrismart':
      return <Cpu className={cls} />;
    case 'impactlens':
      return <ShieldCheck className={cls} />;
    case 'marketingos':
      return <Layers className={cls} />;
    default:
      return <LineChart className={cls} />;
  }
}

export function ProjectMedia({
  slug,
  title,
  subtitle,
  image,
  videoUrl,
  accentColor,
  stack,
}: ProjectMediaProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const gradientBackdrop =
    accentColor === 'teal'
      ? 'from-[#2DE2B0]/15 via-[#162033] to-[#0A0F1C]'
      : 'from-[#7C8CFF]/18 via-[#162033] to-[#0A0F1C]';

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#0A0F1C]"
    >
      {videoUrl ? (
        <video
          ref={videoRef}
          src={videoUrl}
          poster={!imgFailed ? image : undefined}
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        />
      ) : !imgFailed ? (
        <img
          src={image}
          alt={`${title} application preview`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        /* Graceful architectural visual fallback when screenshot PNG is not yet uploaded */
        <div
          className={`w-full h-full bg-gradient-to-br ${gradientBackdrop} p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)',
              backgroundSize: '20px 20px',
            }}
          />
          <div className="relative z-10 flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              {getBlueprintIcon(slug)}
            </div>
            <span className="font-mono text-[11px] text-[#9AA8BD]">
              /assets/projects/{slug}.png
            </span>
          </div>

          <div className="relative z-10 my-auto py-3">
            <p className="font-mono text-[11px] text-[#2DE2B0] mb-1 truncate">{subtitle}</p>
            <h4 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#E8EEF7]">
              {title}
            </h4>
          </div>

          <div className="relative z-10 flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] font-mono text-[#9AA8BD]">
            {stack.slice(0, 4).map((tech, idx) => (
              <span key={tech}>
                {tech}
                {idx < Math.min(3, stack.length - 1) ? ' ·' : ''}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
