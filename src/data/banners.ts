import type { CategoryId } from './categories';

import heroHeavyGoldImg from '../assets/images/hero_heavy_gold_collection_1798538360208.jpg';
import bangleImg from '../assets/images/product_heavy_gold_bangle_1798538360484.jpg';
import chainNecklaceImg from '../assets/images/product_heavy_chain_necklace_1798538359689.jpg';
import minimalRingImg from '../assets/images/product_minimal_gold_ring_1798538359670.jpg';
import minimalEarringsImg from '../assets/images/product_minimal_earrings_1798538359893.jpg';
import coinsBullionImg from '../assets/images/product_gold_coins_bullion_1798538359936.jpg';
import giftSetSvg from '../assets/images/product_gold_gift_set.svg';
import parsianCoinSvg from '../assets/images/product_gold_parsian_coin.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface CollectionHighlightItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-heavy-gold',
    eyebrow: 'کلکسیون اختصاصی گالری طلای مسترگلد · بوشهر',
    title: 'شکوه طلاهای سنگین و ماندگار',
    subtitle:
      'تک‌پوش‌های پهن، زنجیرهای کارتیه و انگشترهای سیگنت با حضور چشمگیر و درخشش طبیعی طلا',
    ctaLabel: 'مشاهده طلاهای سنگین',
    targetCategory: 'heavy',
    image: heroHeavyGoldImg,
    gradientBg: 'from-[#0b0b0d] via-[#12110d] to-[#1f1a0f]',
  },
  {
    id: 'slide-minimal',
    eyebrow: 'زیبایی آرام برای استفاده روزمره',
    title: 'کلکسیون مدرن و مینیمال',
    subtitle:
      'انگشتر، گوشواره و مدالیون‌های ظریف با خطوط ساده و تعادل دقیق میان سبک و اصالت',
    ctaLabel: 'بررسی مدل‌های مینیمال',
    targetCategory: 'minimal',
    image: minimalEarringsImg,
    gradientBg: 'from-[#11100e] via-[#1b1812] to-[#2c2313]',
  },
  {
    id: 'slide-coins',
    eyebrow: 'سرمایه‌گذاری و هدایای ارزشمند',
    title: 'انواع سکه و پارسیان هدیه',
    subtitle:
      'معرفی نمونه‌های سکه تمام، نیم‌سکه، شمش و کارت‌های هدیه پارسیان در بسته‌بندی شکیل',
    ctaLabel: 'مشاهده بخش سکه',
    targetCategory: 'coins',
    image: coinsBullionImg,
    gradientBg: 'from-[#0d0d0f] via-[#1d180f] to-[#0d0d0f]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-heavy',
    tag: 'انتخاب شاخص',
    title: 'طلاهای سنگین',
    subtitle: 'تک‌پوش و زنجیر درشت',
    categoryId: 'heavy',
    image: chainNecklaceImg,
    surfaceGradient: 'from-[#0d0d0f] via-[#1c1913] to-[#3a2b0d]',
  },
  {
    id: 'quad-minimal',
    tag: 'ظریف و مدرن',
    title: 'مدل‌های مینیمال',
    subtitle: 'زیورآلات سبک روزمره',
    categoryId: 'minimal',
    image: minimalRingImg,
    surfaceGradient: 'from-[#141310] via-[#211d15] to-[#423212]',
  },
  {
    id: 'quad-coins',
    tag: 'سرمایه‌گذاری',
    title: 'سکه و شمش',
    subtitle: 'سکه تمام و پارسیان',
    categoryId: 'coins',
    image: parsianCoinSvg,
    surfaceGradient: 'from-[#0b0b0c] via-[#191610] to-[#31240a]',
  },
  {
    id: 'quad-gifts',
    tag: 'مناسبت‌های خاص',
    title: 'نیم‌ست و هدیه',
    subtitle: 'جعبه مخملی مشکی و طلایی',
    categoryId: 'gifts',
    image: giftSetSvg,
    surfaceGradient: 'from-[#12110f] via-[#1f1b13] to-[#3d2d0f]',
  },
];

export const COLLECTION_MARQUEE_ROW_1: CollectionHighlightItem[] = [
  { id: 'c-1', name: 'طلای سنگین', subtitle: 'زنجیر و تک‌پوش پهن' },
  { id: 'c-2', name: 'مدل مینیمال', subtitle: 'ظرافت در استفاده روزانه' },
  { id: 'c-3', name: 'سکه و شمش', subtitle: 'گزینه پس‌انداز و سرمایه' },
  { id: 'c-4', name: 'تک‌پوش تراش‌دار', subtitle: 'بازتاب نور طبیعی طلا' },
  { id: 'c-5', name: 'سکه پارسیان', subtitle: 'هدیه مناسب بودجه‌های مختلف' },
  { id: 'c-6', name: 'کلکسیون بوشهر', subtitle: 'انتخاب‌های محبوب منطقه' },
];

export const COLLECTION_MARQUEE_ROW_2: CollectionHighlightItem[] = [
  { id: 'c-7', name: 'زنجیر کارتیه', subtitle: 'حلقه‌های صاف و مستحکم' },
  { id: 'c-8', name: 'رینگ ساتن مات', subtitle: 'ساده، شیک و ماندگار' },
  { id: 'c-9', name: 'گوشواره قطره‌ای', subtitle: 'حجم بصری با وزن متعادل' },
  { id: 'c-10', name: 'انگشتر سیگنت', subtitle: 'طراحی کلاسیک با تضاد مشکی' },
  { id: 'c-11', name: 'نیم‌ست هدیه', subtitle: 'هماهنگی گردنبند و گوشواره' },
  { id: 'c-12', name: 'عیار ۱۸ استاندارد', subtitle: 'معرفی شفاف در مشخصات' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-bracelets',
    title: 'تک‌پوش و النگوهای سنگین',
    subtitle: 'تراش‌های هندسی و دستبندهای قفل تی‌بار',
    categoryId: 'bracelets',
    image: bangleImg,
  },
  {
    id: 'spot-minimal',
    title: 'زیورآلات مینیمال روزمره',
    subtitle: 'انگشترهای مدرن و گوشواره‌های حلقه‌ای سبک',
    categoryId: 'minimal',
    image: minimalEarringsImg,
  },
];
