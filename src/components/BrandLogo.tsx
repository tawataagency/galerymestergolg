import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`relative rounded-full overflow-hidden shrink-0 bg-[#0d0d0f] flex items-center justify-center ring-1 ring-[#d4a23c]/40 ${
          compact ? 'w-9 h-9' : 'w-11 h-11'
        }`}
      >
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm' : 'text-base lg:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {compact ? 'مسترگلد' : BRAND.persianName}
        </span>
        {!compact && (
          <span
            className={`text-[10px] font-medium mt-1 whitespace-nowrap ${
              isLightText ? 'text-[var(--brand-gold-light)]' : 'text-[var(--brand-primary)]'
            }`}
          >
            طلای سنگین، مینیمال و سکه · {BRAND.city}
          </span>
        )}
      </span>
    </span>
  );
}
