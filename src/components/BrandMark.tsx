interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandMark({ variant = 'dark', compact = false }: BrandMarkProps) {
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#0B1622]';
  const subColor = variant === 'light' ? 'text-[#DFC589]' : 'text-[#1B6589]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`flex items-center justify-center rounded-xl shrink-0 ${
          compact ? 'h-10 w-11 p-1.5' : 'h-11 w-13 p-1.5'
        } ${
          variant === 'light'
            ? 'bg-white/10 ring-1 ring-[#C5A663]/40'
            : 'bg-[#0F3C54] ring-1 ring-[#C5A663]/50 shadow-xs'
        }`}
      >
        <img
          src="/images/steller-logo.webp"
          alt="Steller Elevators Crest"
          width={180}
          height={153}
          decoding="async"
          className="h-full w-full object-contain drop-shadow-xs"
        />
      </div>

      <div className="leading-none">
        <div
          className={`font-display font-extrabold tracking-[0.22em] ${
            compact ? 'text-base' : 'text-lg sm:text-xl'
          } ${titleColor}`}
        >
          STELLER
        </div>
        <div
          className={`mt-1 text-[10px] font-semibold tracking-[0.34em] ${subColor}`}
        >
          ELEVATORS
        </div>
      </div>
    </div>
  );
}
