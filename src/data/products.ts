import type { CategoryId } from './categories';

import bangleImg from '../assets/images/product_heavy_gold_bangle_1798538360484.jpg';
import chainNecklaceImg from '../assets/images/product_heavy_chain_necklace_1798538359689.jpg';
import minimalRingImg from '../assets/images/product_minimal_gold_ring_1798538359670.jpg';
import minimalEarringsImg from '../assets/images/product_minimal_earrings_1798538359893.jpg';
import coinsBullionImg from '../assets/images/product_gold_coins_bullion_1798538359936.jpg';
import pendantSvg from '../assets/images/product_gold_pendant_minimal.svg';
import parsianCoinSvg from '../assets/images/product_gold_parsian_coin.svg';
import braceletChainSvg from '../assets/images/product_gold_bracelet_chain.svg';
import giftSetSvg from '../assets/images/product_gold_gift_set.svg';
import signetRingSvg from '../assets/images/product_gold_signet_ring.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  subtitleCode: string;
  collectionName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'mg-heavy-bangle-geo',
    title: 'تک‌پوش سنگین طلا تراش هندسی کلکسیون سلطنتی',
    subtitleCode: 'طلای ۱۸ عیار · کد نمونه MG-101',
    collectionName: 'کلکسیون سنگین مسترگلد',
    categoryId: 'bracelets',
    categoryLabel: 'النگو و دستبند',
    image: bangleImg,
    gallery: [bangleImg, braceletChainSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'شاخص گالری',
    bestSellerRank: 1,
    shortDescription:
      'تک‌پوش پهن و سنگین با تراش‌های مورب آینه‌ای و بدنه مستحکم، طراحی‌شده برای جلوه‌ای باشکوه و ماندگار.',
    fullDescription:
      'این مدل نمایشی با تمرکز بر طلاهای سنگین و فرم هندسی زاویه‌دار طراحی شده است تا بازتاب نور طبیعی طلا را روی مچ دست دوچندان کند. تمام وزن‌ها، عیار، قیمت‌ها و وضعیت موجودی در این صفحه صرفاً نمونه طراحی هستند.',
    variants: [
      {
        id: 'bangle-yellow-s2',
        label: 'طلای زرد · سایز ۲ (۲۸.۵ گرم)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'سایز و وزن تقریبی',
        optionValue: 'سایز ۲ · ۲۸.۵ گرم',
        price: 168500000,
        originalPrice: 176000000,
        stock: 3,
        image: bangleImg,
      },
      {
        id: 'bangle-yellow-s3',
        label: 'طلای زرد · سایز ۳ (۳۱.۲ گرم)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'سایز و وزن تقریبی',
        optionValue: 'سایز ۳ · ۳۱.۲ گرم',
        price: 184200000,
        stock: 2,
        image: bangleImg,
      },
      {
        id: 'bangle-rose-s2',
        label: 'رزگلد · سایز ۲ (۲۷.۸ گرم)',
        colorName: 'رزگلد',
        colorHex: '#c98c7b',
        optionGroupLabel: 'سایز و وزن تقریبی',
        optionValue: 'سایز ۲ · ۲۷.۸ گرم',
        price: 164800000,
        stock: 0,
        image: bangleImg,
      },
    ],
    specs: [
      { label: 'عیار نمایشی', value: '۱۸ عیار (۷۵۰)' },
      { label: 'بازه وزن نمونه', value: '۲۷.۸ تا ۳۱.۲ گرم' },
      { label: 'نوع پرداخت سطح', value: 'تراش هندسی ترکیبی مات و براق' },
      { label: 'مناسب برای', value: 'طلای سنگین مجلسی و سرمایه‌گذاری شخصی' },
      { label: 'وضعیت داده', value: 'اطلاعات و قیمت نمایشی برای پیش‌نمایش' },
    ],
    faqs: [
      {
        question: 'چگونه سایز مناسب تک‌پوش را اندازه‌گیری کنم؟',
        answer: 'قطر داخلی دستبند یا النگوی فعلی خود را با خط‌کش اندازه بگیرید؛ معمولاً قطر ۵.۷ سانتی‌متر معادل سایز ۲ و ۶ سانتی‌متر معادل سایز ۳ است.',
      },
      {
        question: 'آیا وزن و قیمت نمایش داده‌شده نهایی هستند؟',
        answer: 'خیر، ارقام این صفحه صرفاً برای پیش‌نمایش قالب هستند و در فروش واقعی بر اساس وزن دقیق ترازو و نرخ روز محاسبه می‌شوند.',
      },
    ],
  },
  {
    id: 'mg-cartier-chain-heavy',
    title: 'گردنبند و زنجیر سنگین کارتیه پهن کلاسیک',
    subtitleCode: 'طلای ۱۸ عیار · کد نمونه MG-102',
    collectionName: 'کلکسیون سنگین مسترگلد',
    categoryId: 'heavy',
    categoryLabel: 'طلاهای سنگین',
    image: chainNecklaceImg,
    gallery: [chainNecklaceImg, braceletChainSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'زنجیر حلقه‌تخت و سنگین کارتیه با قفل محکم و نشست متعادل روی گردن، قابل انتخاب در طول‌های مختلف.',
    fullDescription:
      'زنجیر کارتیه پهن یکی از محبوب‌ترین انتخاب‌ها میان خریداران طلاهای سنگین در بوشهر است. حلقه‌های صاف و صیقل‌خورده این اثر نمایشی علاوه بر زیبایی ماندگار، استحکام مناسبی برای استفاده مداوم دارند.',
    variants: [
      {
        id: 'chain-yellow-45',
        label: 'طلای زرد · ۴۵ سانتی‌متر (۴۲.۶ گرم)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'طول و وزن تقریبی',
        optionValue: '۴۵ سانت · ۴۲.۶ گرم',
        price: 252000000,
        originalPrice: 263500000,
        stock: 2,
        image: chainNecklaceImg,
      },
      {
        id: 'chain-yellow-50',
        label: 'طلای زرد · ۵۰ سانتی‌متر (۴۹.۴ گرم)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'طول و وزن تقریبی',
        optionValue: '۵۰ سانت · ۴۹.۴ گرم',
        price: 291500000,
        stock: 1,
        image: chainNecklaceImg,
      },
      {
        id: 'chain-white-45',
        label: 'طلای سفید · ۴۵ سانتی‌متر (۴۳.۰ گرم)',
        colorName: 'طلای سفید',
        colorHex: '#cfd2d6',
        optionGroupLabel: 'طول و وزن تقریبی',
        optionValue: '۴۵ سانت · ۴۳.۰ گرم',
        price: 256000000,
        stock: 2,
        image: chainNecklaceImg,
      },
    ],
    specs: [
      { label: 'عیار نمایشی', value: '۱۸ عیار (۷۵۰)' },
      { label: 'نوع زنجیر', value: 'کارتیه حلقه‌تخت (Curb Link)' },
      { label: 'عرض حلقه نمونه', value: '۸ میلی‌متر' },
      { label: 'نوع قفل', value: 'طوطی فشاری دوبل' },
      { label: 'وضعیت داده', value: 'اطلاعات و قیمت نمایشی برای پیش‌نمایش' },
    ],
    faqs: [
      {
        question: 'طول ۴۵ یا ۵۰ سانتی‌متر برای چه استایلی مناسب‌تر است؟',
        answer: 'طول ۴۵ سانتی‌متر کمی پایین‌تر از استخوان ترقوه می‌نشیند و طول ۵۰ سانتی‌متر جلوه آزادتر و مناسب‌تری برای یقه باز یا روی لباس دارد.',
      },
    ],
  },
  {
    id: 'mg-minimal-band-ring',
    title: 'انگشتر مینیمال طلا سطح مات با لبه پخ‌خورده',
    subtitleCode: 'طلای ۱۸ عیار · کد نمونه MG-201',
    collectionName: 'کلکسیون مینیمال',
    categoryId: 'minimal',
    categoryLabel: 'مدل‌های مینیمال',
    image: minimalRingImg,
    gallery: [minimalRingImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'رینگ ساده و مدرن با پرداخت ساتن مات در مرکز و لبه‌های براق، مناسب استفاده روزانه و ست زوج.',
    fullDescription:
      'اگر به دنبال طلایی ظریف، خوش‌دست و بی‌زمان هستید، این رینگ مینیمال نمونه ترکیبی متعادل از بافت ساتن برس‌خورده و لبه‌های براق آینه‌ای ارائه می‌دهد.',
    variants: [
      {
        id: 'ring-yellow-54',
        label: 'طلای زرد · سایز ۵۴ (۵.۲ گرم)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'سایز حلقه و وزن',
        optionValue: 'سایز ۵۴ · ۵.۲ گرم',
        price: 31400000,
        originalPrice: 33200000,
        stock: 5,
        image: minimalRingImg,
      },
      {
        id: 'ring-yellow-58',
        label: 'طلای زرد · سایز ۵۸ (۵.۸ گرم)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'سایز حلقه و وزن',
        optionValue: 'سایز ۵۸ · ۵.۸ گرم',
        price: 34900000,
        stock: 4,
        image: minimalRingImg,
      },
      {
        id: 'ring-rose-54',
        label: 'رزگلد · سایز ۵۴ (۵.۱ گرم)',
        colorName: 'رزگلد',
        colorHex: '#c98c7b',
        optionGroupLabel: 'سایز حلقه و وزن',
        optionValue: 'سایز ۵۴ · ۵.۱ گرم',
        price: 30900000,
        stock: 3,
        image: minimalRingImg,
      },
    ],
    specs: [
      { label: 'عیار نمایشی', value: '۱۸ عیار (۷۵۰)' },
      { label: 'پهنای رکاب', value: '۶ میلی‌متر' },
      { label: 'پرداخت سطح', value: 'مرکز ساتن مات · لبه‌های آینه‌ای' },
      { label: 'کاربری', value: 'روزمره، حلقه مینیمال یا هدیه' },
    ],
    faqs: [
      {
        question: 'آیا سطح مات طلا در استفاده روزمره تغییر می‌کند؟',
        answer: 'در تماس طولانی با سطوح زبر ممکن است بافت مات نرم‌تر شود که با پرداخت ساده در گالری دوباره قابل احیا است.',
      },
    ],
  },
  {
    id: 'mg-minimal-hoop-earrings',
    title: 'گوشواره مینیمال طلا طرح قطره‌ای حجیم',
    subtitleCode: 'طلای ۱۸ عیار · کد نمونه MG-202',
    collectionName: 'کلکسیون مینیمال',
    categoryId: 'minimal',
    categoryLabel: 'مدل‌های مینیمال',
    image: minimalEarringsImg,
    gallery: [minimalEarringsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'فرم سیال و حجیم با وزن کنترل‌شده و قفل سوزنی مطمئن برای درخشش آرام در استفاده روزمره و مجلسی.',
    fullDescription:
      'طراحی قطره‌ای صیقلی این گوشواره نمونه، حجم بصری چشمگیری دارد اما به‌صورت مهندسی‌شده سبک ساخته می‌شود تا در استفاده طولانی‌مدت روی لاله گوش احساس خستگی ایجاد نکند.',
    variants: [
      {
        id: 'ear-yellow-sm',
        label: 'طلای زرد · متوسط (۶.۴ گرم)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'اندازه و وزن جفت',
        optionValue: 'متوسط · ۶.۴ گرم',
        price: 38800000,
        originalPrice: 41000000,
        stock: 4,
        image: minimalEarringsImg,
      },
      {
        id: 'ear-white-sm',
        label: 'طلای سفید · متوسط (۶.۶ گرم)',
        colorName: 'طلای سفید',
        colorHex: '#cfd2d6',
        optionGroupLabel: 'اندازه و وزن جفت',
        optionValue: 'متوسط · ۶.۶ گرم',
        price: 39900000,
        stock: 2,
        image: minimalEarringsImg,
      },
    ],
    specs: [
      { label: 'عیار نمایشی', value: '۱۸ عیار (۷۵۰)' },
      { label: 'وزن نمایشی جفت', value: '۶.۴ تا ۶.۶ گرم' },
      { label: 'نوع قفل', value: 'پین سوزنی پشت‌قفل محکم' },
      { label: 'جلوه سطح', value: 'آینه‌ای تمام‌براق' },
    ],
    faqs: [
      {
        question: 'آیا وزن درج‌شده مربوط به یک لنگه است یا جفت؟',
        answer: 'وزن‌های ذکرشده در این صفحه نمایشی مربوط به هر دو لنگه گوشواره به‌صورت یک جفت است.',
      },
    ],
  },
  {
    id: 'mg-gold-coins-investment',
    title: 'مجموعه سکه تمام و شمش سرمایه‌گذاری (نمونه)',
    subtitleCode: 'طلای ۲۲ و ۲۴ عیار · کد نمونه MG-301',
    collectionName: 'بخش سکه و شمش',
    categoryId: 'coins',
    categoryLabel: 'سکه و شمش',
    image: coinsBullionImg,
    gallery: [coinsBullionImg, parsianCoinSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'سرمایه‌گذاری',
    bestSellerRank: 5,
    shortDescription:
      'انتخابی شفاف برای نمایش انواع سکه تمام، نیم‌سکه و شمش گرمی ویژه علاقه‌مندان به سرمایه‌گذاری در طلا.',
    fullDescription:
      'این کارت محصول برای نمایش ساختار انتخاب نوع و وزن در بخش سکه و شمش گالری طلای مسترگلد ایجاد شده است. تمامی قیمت‌ها، عیارها و وضعیت موجودی در این پیش‌نمایش نمایشی هستند و مبنای خرید واقعی نیستند.',
    variants: [
      {
        id: 'coin-full-22k',
        label: 'سکه تمام (نمونه · ۸.۱۳۳ گرم)',
        colorName: 'سکه ۲۲ عیار',
        colorHex: '#e0b443',
        optionGroupLabel: 'نوع قطعه و وزن',
        optionValue: 'سکه تمام · ۸.۱۳۳ گرم',
        price: 54500000,
        stock: 6,
        image: coinsBullionImg,
      },
      {
        id: 'coin-half-22k',
        label: 'نیم‌سکه (نمونه · ۴.۰۶۶ گرم)',
        colorName: 'سکه ۲۲ عیار',
        colorHex: '#e0b443',
        optionGroupLabel: 'نوع قطعه و وزن',
        optionValue: 'نیم‌سکه · ۴.۰۶۶ گرم',
        price: 29200000,
        stock: 8,
        image: coinsBullionImg,
      },
      {
        id: 'bullion-5g-24k',
        label: 'شمش ۵ گرمی (نمونه · ۲۴ عیار)',
        colorName: 'شمش ۲۴ عیار',
        colorHex: '#ecc964',
        optionGroupLabel: 'نوع قطعه و وزن',
        optionValue: 'شمش ۵ گرم · ۹۹۵',
        price: 36800000,
        stock: 4,
        image: coinsBullionImg,
      },
    ],
    specs: [
      { label: 'عیار سکه نمونه', value: '۲۲ عیار (۹۰۰)' },
      { label: 'عیار شمش نمونه', value: '۲۴ عیار (۹۹۵)' },
      { label: 'کاربرد اصلی', value: 'پس‌انداز بلندمدت و سرمایه‌گذاری' },
      { label: 'بسته‌بندی', value: 'قاب محافظ شفاف (پلمپ در سفارش واقعی)' },
      { label: 'توجه مهم', value: 'قیمت و موجودی کاملاً نمایشی است' },
    ],
    faqs: [
      {
        question: 'آیا قیمت سکه و شمش در این سایت لحظه‌ای است؟',
        answer: 'خیر، این نسخه پیش‌نمایش رابط کاربری است و هیچ اتصال زنده به نرخ بازار یا درگاه فروش ندارد.',
      },
    ],
  },
  {
    id: 'mg-parsian-gift-coin',
    title: 'سکه پارسیان هدیه در کارت وکیوم مشکی و طلایی',
    subtitleCode: 'طلای ۱۸ عیار · کد نمونه MG-302',
    collectionName: 'بخش سکه و هدیه',
    categoryId: 'coins',
    categoryLabel: 'سکه و شمش',
    image: parsianCoinSvg,
    gallery: [parsianCoinSvg, coinsBullionImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'گزینه‌ای منعطف برای هدیه تولد، عقد و مناسبت‌های رسمی در وزن‌های سوتی و یک گرمی.',
    fullDescription:
      'سکه پارسیان با بسته‌بندی شکیل مشکی و طلایی یکی از رایج‌ترین هدایای ارزشمند در گالری‌های طلا است. انتخاب وزن دقیق در این صفحه به خریدار اجازه می‌دهد بودجه دلخواه خود را تنظیم کند.',
    variants: [
      {
        id: 'parsian-500',
        label: '۵۰۰ سوتی (۰.۵ گرم · ۱۸ عیار)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'وزن سکه پارسیان',
        optionValue: '۵۰۰ سوت (۰.۵ گرم)',
        price: 3450000,
        stock: 15,
        image: parsianCoinSvg,
      },
      {
        id: 'parsian-1000',
        label: '۱۰۰۰ سوتی (۱ گرم · ۱۸ عیار)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'وزن سکه پارسیان',
        optionValue: '۱۰۰۰ سوت (۱ گرم)',
        price: 6700000,
        stock: 10,
        image: parsianCoinSvg,
      },
      {
        id: 'parsian-2000',
        label: '۲۰۰۰ سوتی (۲ گرم · ۱۸ عیار)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'وزن سکه پارسیان',
        optionValue: '۲۰۰۰ سوت (۲ گرم)',
        price: 13200000,
        stock: 5,
        image: parsianCoinSvg,
      },
    ],
    specs: [
      { label: 'عیار نمایشی', value: '۱۸ عیار (۷۵۰)' },
      { label: 'بازه وزن نمونه', value: '۰.۵ تا ۲ گرم' },
      { label: 'بسته‌بندی', value: 'کارت وکیوم مشکی با حاشیه طلایی' },
      { label: 'کاربری', value: 'هدیه مناسبتی و پس‌انداز خرد' },
    ],
    faqs: [
      {
        question: 'تفاوت سکه پارسیان با سکه بهار آزادی چیست؟',
        answer: 'سکه پارسیان معمولاً با عیار ۱۸ (۷۵۰) و در وزن‌های متنوع کوچک تولید می‌شود و گزینه مناسبی برای هدیه دادن با بودجه‌های مختلف است.',
      },
    ],
  },
  {
    id: 'mg-heavy-chain-bracelet',
    title: 'دستبند زنجیری سنگین قفل تی‌بار کلاسیک',
    subtitleCode: 'طلای ۱۸ عیار · کد نمونه MG-103',
    collectionName: 'کلکسیون سنگین مسترگلد',
    categoryId: 'bracelets',
    categoryLabel: 'النگو و دستبند',
    image: braceletChainSvg,
    gallery: [braceletChainSvg, bangleImg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'دستبند حلقه‌ای درشت با قفل تی‌بار تزئینی، قابل ست کردن با زنجیر گردنبندهای سنگین.',
    fullDescription:
      'این دستبند زنجیری نمایشی ترکیبی از وزن قابل توجه و طراحی کلاسیک مدرن است که به‌تنهایی یا در کنار ساعت مچی جلوه‌ای شاخص می‌سازد.',
    variants: [
      {
        id: 'brac-18cm',
        label: 'طلای زرد · طول ۱۸ سانت (۱۹.۲ گرم)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'طول و وزن تقریبی',
        optionValue: '۱۸ سانت · ۱۹.۲ گرم',
        price: 113500000,
        stock: 3,
        image: braceletChainSvg,
      },
      {
        id: 'brac-20cm',
        label: 'طلای زرد · طول ۲۰ سانت (۲۱.۸ گرم)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'طول و وزن تقریبی',
        optionValue: '۲۰ سانت · ۲۱.۸ گرم',
        price: 128800000,
        stock: 2,
        image: braceletChainSvg,
      },
    ],
    specs: [
      { label: 'عیار نمایشی', value: '۱۸ عیار (۷۵۰)' },
      { label: 'نوع قفل', value: 'قفل تی‌بار (T-Bar) ایمن' },
      { label: 'وزن نمونه', value: '۱۹.۲ تا ۲۱.۸ گرم' },
    ],
    faqs: [],
  },
  {
    id: 'mg-minimal-medallion',
    title: 'گردنبند مینیمال آویز مدالیون ستاره‌ای',
    subtitleCode: 'طلای ۱۸ عیار · کد نمونه MG-203',
    collectionName: 'کلکسیون مینیمال',
    categoryId: 'minimal',
    categoryLabel: 'مدل‌های مینیمال',
    image: pendantSvg,
    gallery: [pendantSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'آویز مدالیون ظریف با نقش هندسی ظریف و زنجیر باریک درخشان برای استفاده روزمره یا لایه‌بندی.',
    fullDescription:
      'این مدل نمایشی با تمرکز بر ظرافت و وزن سبک طراحی شده و انتخابی دلنشین برای علاقه‌مندان به زیورآلات مینیمال یا هدیه‌های صمیمانه است.',
    variants: [
      {
        id: 'pendant-std',
        label: 'طلای زرد · ۴۲ سانتی‌متر (۴.۶ گرم)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'وزن و طول',
        optionValue: '۴۲ سانت · ۴.۶ گرم',
        price: 27900000,
        originalPrice: 29500000,
        stock: 6,
        image: pendantSvg,
      },
    ],
    specs: [
      { label: 'عیار نمایشی', value: '۱۸ عیار (۷۵۰)' },
      { label: 'وزن نمایشی', value: '۴.۶ گرم' },
      { label: 'طول زنجیر', value: '۴۲ سانتی‌متر با حلقه تنظیم' },
    ],
    faqs: [],
  },
  {
    id: 'mg-heavy-signet-ring',
    title: 'انگشتر سیگنت سنگین طلا با صفحه مشکی انیکس',
    subtitleCode: 'طلای ۱۸ عیار · کد نمونه MG-104',
    collectionName: 'کلکسیون سنگین مسترگلد',
    categoryId: 'heavy',
    categoryLabel: 'طلاهای سنگین',
    image: signetRingSvg,
    gallery: [signetRingSvg, minimalRingImg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'رکاب سنگین و پهن هشت‌ضلعی با صفحه تیره متضاد، الهام‌گرفته از هویت مشکی و طلایی گالری.',
    fullDescription:
      'انگشتر سیگنت با فرم کلاسیک و وزن سنگین، جلوه‌ای منحصربه‌فرد برای علاقه‌مندان به آثار پرقدرت و خاص است.',
    variants: [
      {
        id: 'signet-60',
        label: 'طلای زرد · سایز ۶۰ (۱۴.۸ گرم)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'سایز حلقه و وزن',
        optionValue: 'سایز ۶۰ · ۱۴.۸ گرم',
        price: 88200000,
        stock: 2,
        image: signetRingSvg,
      },
      {
        id: 'signet-62',
        label: 'طلای زرد · سایز ۶۲ (۱۶.۱ گرم)',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'سایز حلقه و وزن',
        optionValue: 'سایز ۶۲ · ۱۶.۱ گرم',
        price: 95900000,
        stock: 2,
        image: signetRingSvg,
      },
    ],
    specs: [
      { label: 'عیار نمایشی', value: '۱۸ عیار (۷۵۰)' },
      { label: 'نگین / صفحه', value: 'طرح مشکی مات (نمونه)' },
      { label: 'وزن نمایشی', value: '۱۴.۸ تا ۱۶.۱ گرم' },
    ],
    faqs: [],
  },
  {
    id: 'mg-gift-half-set',
    title: 'نیم‌ست هدیه طلا طرح قطره در جعبه مخملی',
    subtitleCode: 'طلای ۱۸ عیار · کد نمونه MG-401',
    collectionName: 'مجموعه هدیه',
    categoryId: 'gifts',
    categoryLabel: 'نیم‌ست و هدیه',
    image: giftSetSvg,
    gallery: [giftSetSvg, pendantSvg],
    hasVariants: false,
    shortDescription:
      'شامل گردنبند و یک جفت گوشواره هماهنگ با طراحی کلاسیک اشکی، آماده برای تقدیم در مناسبت‌های خاص.',
    fullDescription:
      'نیم‌ست نمایشی طرح قطره انتخابی متوازن بین وزن معقول و جلوه رسمی است که درون جعبه مخملی مشکی با نوار طلایی ارائه می‌شود.',
    variants: [
      {
        id: 'giftset-std',
        label: 'طلای زرد · مجموع ۱۱.۵ گرم',
        colorName: 'طلای زرد',
        colorHex: '#d4a23c',
        optionGroupLabel: 'مشخصات مجموعه',
        optionValue: 'گردنبند + گوشواره · ۱۱.۵ گرم',
        price: 68400000,
        stock: 3,
        image: giftSetSvg,
      },
    ],
    specs: [
      { label: 'عیار نمایشی', value: '۱۸ عیار (۷۵۰)' },
      { label: 'اقلام مجموعه', value: '۱ عدد گردنبند + ۱ جفت گوشواره' },
      { label: 'وزن نمایشی کل', value: '۱۱.۵ گرم' },
      { label: 'بسته‌بندی', value: 'جعبه مخملی مشکی هدیه' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
