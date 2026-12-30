interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#14532D]';
  const markBg = variant === 'light' ? 'bg-[#FACC15]' : 'bg-[#14532D]';
  const rayStroke = variant === 'light' ? '#14532D' : '#FACC15';
  const panelFill = variant === 'light' ? '#14532D' : '#22C55E';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${markBg}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
          <circle cx="16" cy="11.5" r="4.5" fill={rayStroke} />
          <path
            d="M16 3.5V5.5M9.5 6.5L11 8M22.5 6.5L21 8M6.5 12H8.5M23.5 12H25.5"
            stroke={rayStroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M6.5 25L9.5 17.5H22.5L25.5 25H6.5Z"
            fill={panelFill}
          />
          <path
            d="M12.5 17.5L11 25M19.5 17.5L21 25M8 21.2H24"
            stroke={variant === 'light' ? '#FFFFFF' : '#14532D'}
            strokeWidth="1.2"
          />
        </svg>
      </span>
      <span
        className={`font-display font-bold tracking-tight ${textColor} ${
          compact ? 'text-sm sm:text-base' : 'text-sm lg:text-[15px] xl:text-base'
        }`}
      >
        SHRI SANWARIYA SOLAR SOLUTION
      </span>
    </span>
  );
}
