export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  goldLight: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  city: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'mrgold_bushehr',
  persianName: 'گالری طلای مسترگلد',
  latinName: 'MR',
  city: 'بوشهر',
  domainTitle: 'طلاهای سنگین، مدل‌های مینیمال و سکه در بوشهر',
  slogan: 'شکوه طلا، اصالت انتخاب',
  description:
    'پیش‌نمایش فروشگاه اینترنتی گالری طلای مسترگلد در بوشهر — ویترین اختصاصی طلاهای سنگین، زیورآلات مینیمال، سکه و هدایای ارزشمند با چیدمان لوکس، روشن و سازگار با موبایل.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، وزن‌ها، قیمت‌ها، تخفیف‌ها و موجودی نمایشی و نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/784426353_17921664492422088_5138358769639613941_n_48d660a9.jpg`,
  palette: {
    primary: '#9e7114',
    primaryHover: '#7d580d',
    primarySoft: 'rgba(184, 134, 30, 0.12)',
    goldLight: '#e2be64',
    secondary: '#1f5e4b',
    background: '#f8f7f3',
    surface: '#ffffff',
    surfaceAlt: '#f1efe8',
    text: '#171614',
    muted: '#635e53',
    border: '#e5e0d4',
    dark: '#0d0d0f',
    darkElevated: '#18181b',
  },
  searchKeywords: [
    'النگو سنگین',
    'زنجیر کارتیه',
    'انگشتر مینیمال',
    'سکه بهار آزادی',
    'سکه پارسیان',
    'گوشواره حلقه‌ای',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-gold-light', palette.goldLight);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
