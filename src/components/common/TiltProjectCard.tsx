import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface TiltProjectCardProps {
  children: ReactNode;
  accentColor?: string;
  className?: string;
}

export function TiltProjectCard({
  children,
  accentColor = '#3b82f6',
  className = '',
}: TiltProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * 9;
    const rotateX = -(relY - 0.5) * 9;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`
    );
    setGlowPos({
      x: Math.round(relX * 100),
      y: Math.round(relY * 100),
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
    setGlowPos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative overflow-hidden rounded-2xl border border-slate-800/85 bg-[#090f22]/85 backdrop-blur-md ${className}`}
    >
      <div
        aria-hidden="true"
        style={{
          opacity: glowPos.opacity,
          background: `radial-gradient(360px circle at ${glowPos.x}% ${glowPos.y}%, ${accentColor}28, transparent 70%)`,
          transition: 'opacity 200ms ease',
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
