import type { CategoryId } from './categories';

import bangleImg from '../assets/images/product_heavy_gold_bangle_1798538360484.jpg';
import chainNecklaceImg from '../assets/images/product_heavy_chain_necklace_1798538359689.jpg';
import minimalRingImg from '../assets/images/product_minimal_gold_ring_1798538359670.jpg';
import minimalEarringsImg from '../assets/images/product_minimal_earrings_1798538359893.jpg';
import coinsBullionImg from '../assets/images/product_gold_coins_bullion_1798538359936.jpg';
import parsianCoinSvg from '../assets/images/product_gold_parsian_coin.svg';
import giftSetSvg from '../assets/images/product_gold_gift_set.svg';
import signetRingSvg from '../assets/images/product_gold_signet_ring.svg';

export type StoryIconKey =
  | 'crown'
  | 'link'
  | 'ring'
  | 'sparkles'
  | 'coins'
  | 'gift'
  | 'gem'
  | 'shield';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-bangle',
    title: 'تک‌پوش سنگین',
    icon: 'crown',
    coverImage: bangleImg,
    badge: 'شاخص',
    slides: [
      {
        id: 'st-1-1',
        headline: 'تک‌پوش‌های سنگین تراش‌خورده',
        caption: 'جلوه ماندگار طلای ۱۸ عیار با سطوح زاویه‌دار و بازتاب طبیعی نور در گالری مسترگلد.',
        accentLabel: 'کلکسیون سنگین',
        targetProductId: 'mg-heavy-bangle-geo',
        gradientClass: 'from-[#0d0d0f] via-[#20190d] to-[#0d0d0f]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب سایز ۲ و ۳ بر اساس اندازه مچ',
        caption: 'در صفحه محصول می‌توانید وزن تقریبی و وضعیت موجودی هر سایز را به‌صورت شفاف بررسی کنید.',
        accentLabel: 'راهنمای انتخاب',
        targetProductId: 'mg-heavy-bangle-geo',
        gradientClass: 'from-[#14120e] via-[#2c210e] to-[#0d0d0f]',
      },
    ],
  },
  {
    id: 'story-chain',
    title: 'زنجیر کارتیه',
    icon: 'link',
    coverImage: chainNecklaceImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'زنجیر سنگین کارتیه پهن',
        caption: 'حلقه‌های صاف و مستحکم در دو طول ۴۵ و ۵۰ سانتی‌متر و رنگ‌های طلای زرد و سفید.',
        accentLabel: 'طلای سنگین',
        targetProductId: 'mg-cartier-chain-heavy',
        gradientClass: 'from-[#0e0e10] via-[#231b0e] to-[#0e0e10]',
      },
    ],
  },
  {
    id: 'story-ring',
    title: 'حلقه مینیمال',
    icon: 'ring',
    coverImage: minimalRingImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'سادگی لوکس برای هر روز',
        caption: 'رینگ‌های ساتن مات با لبه‌های پخ‌خورده براق مناسب استفاده روزانه و ست زوج.',
        accentLabel: 'کلکسیون مینیمال',
        targetProductId: 'mg-minimal-band-ring',
        gradientClass: 'from-[#11100e] via-[#262015] to-[#11100e]',
      },
    ],
  },
  {
    id: 'story-earrings',
    title: 'گوشواره قطره',
    icon: 'sparkles',
    coverImage: minimalEarringsImg,
    slides: [
      {
        id: 'st-4-1',
        headline: 'گوشواره مینیمال قطره‌ای',
        caption: 'فرم حجیم و درخشان با وزن مهندسی‌شده برای راحتی در استفاده طولانی‌مدت.',
        accentLabel: 'مدل‌های مینیمال',
        targetProductId: 'mg-minimal-hoop-earrings',
        gradientClass: 'from-[#0d0d0f] via-[#241c0d] to-[#0d0d0f]',
      },
    ],
  },
  {
    id: 'story-coins',
    title: 'سکه و شمش',
    icon: 'coins',
    coverImage: coinsBullionImg,
    badge: 'سرمایه',
    slides: [
      {
        id: 'st-5-1',
        headline: 'بخش سکه و شمش سرمایه‌گذاری',
        caption: 'معرفی انواع سکه تمام، نیم‌سکه و شمش گرمی (قیمت و موجودی این نسخه نمایشی است).',
        accentLabel: 'سرمایه‌گذاری',
        targetProductId: 'mg-gold-coins-investment',
        gradientClass: 'from-[#0d0d0f] via-[#2e230d] to-[#0d0d0f]',
      },
    ],
  },
  {
    id: 'story-parsian',
    title: 'پارسیان هدیه',
    icon: 'gem',
    coverImage: parsianCoinSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'سکه پارسیان در بسته‌بندی مشکی و طلایی',
        caption: 'انتخابی منعطف در وزن‌های ۵۰۰ سوتی تا ۲ گرمی برای هدیه دادن به عزیزان.',
        accentLabel: 'هدیه ارزشمند',
        targetProductId: 'mg-parsian-gift-coin',
        gradientClass: 'from-[#0c0c0e] via-[#1f190f] to-[#0c0c0e]',
      },
    ],
  },
  {
    id: 'story-signet',
    title: 'انگشتر سیگنت',
    icon: 'shield',
    coverImage: signetRingSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'رکاب سنگین سیگنت با صفحه تیره',
        caption: 'تضاد اصیل مشکی و طلایی برای علاقه‌مندان به طلاهای شاخص و کلاسیک.',
        accentLabel: 'طلای سنگین',
        targetProductId: 'mg-heavy-signet-ring',
        gradientClass: 'from-[#0f0f11] via-[#221a0d] to-[#0f0f11]',
      },
    ],
  },
  {
    id: 'story-gift',
    title: 'نیم‌ست هدیه',
    icon: 'gift',
    coverImage: giftSetSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'نیم‌ست هدیه در جعبه مخملی',
        caption: 'گردنبند و گوشواره هماهنگ با طراحی کلاسیک اشکی، آماده برای مناسبت‌های خاص.',
        accentLabel: 'پیشنهاد هدیه',
        targetProductId: 'mg-gift-half-set',
        gradientClass: 'from-[#0d0d0f] via-[#241c0d] to-[#0d0d0f]',
      },
    ],
  },
];
