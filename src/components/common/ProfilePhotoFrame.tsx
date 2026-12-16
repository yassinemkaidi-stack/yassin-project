import { Camera } from 'lucide-react';
import { STUDIO_BRAND } from '../../data/studioData';
import { SafeImage } from './SafeImage';

interface ProfilePhotoFrameProps {
  label: string;
  title: string;
  hint: string;
  compact?: boolean;
}

export function ProfilePhotoFrame({
  label,
  title,
  hint,
  compact = false,
}: ProfilePhotoFrameProps) {
  const hasPhoto = STUDIO_BRAND.profilePhotoUrl.trim().length > 0;

  if (hasPhoto) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#080d1c] ${
          compact ? 'h-24 w-24' : 'h-full min-h-[340px] w-full'
        }`}
      >
        <SafeImage
          src={STUDIO_BRAND.profilePhotoUrl}
          alt={title}
          fallbackLabel={hint}
          className="h-full w-full object-cover object-top"
          containerClassName="h-full w-full"
        />
        {!compact && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050d]/85 via-transparent to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-xs font-medium text-blue-400">{label}</p>
              <p className="mt-1 text-lg font-semibold text-white">{title}</p>
            </div>
          </>
        )}
      </div>
    );
  }

  if (compact) {
    return (
      <div
        aria-label={hint}
        title={label}
        className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-dashed border-blue-500/35 bg-gradient-to-br from-[#0b132b] via-[#070b1a] to-[#111834] text-blue-300"
      >
        <Camera className="h-6 w-6 text-blue-400/90" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      aria-label={hint}
      className="relative flex h-full min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#080f24]/90 via-[#050814]/90 to-[#111230]/80 p-7 backdrop-blur-md"
    >
      {/* Subtle architectural corner markers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-xl border border-dashed border-blue-500/20"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-blue-400">
          {label}
        </span>
        <span className="font-mono text-xs text-slate-500">1:1 / 3:4</span>
      </div>

      <div className="relative z-10 my-8 flex flex-col items-center justify-center text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-500/30 bg-[#0b142c]/90 text-blue-400 shadow-[0_0_40px_-12px_rgba(59,130,246,0.65)]">
          <Camera className="h-8 w-8" aria-hidden="true" />
        </div>
        <p className="mt-5 text-lg font-semibold text-white">{title}</p>
        <p className="mt-1.5 max-w-[24ch] text-xs leading-relaxed text-slate-400">{hint}</p>
      </div>

      <div className="relative z-10 border-t border-slate-800/80 pt-4 text-center">
        <code className="text-[11px] text-slate-400">src/data/studioData.ts</code>
      </div>
    </div>
  );
}
