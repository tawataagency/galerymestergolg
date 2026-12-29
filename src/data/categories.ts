export type CategoryId =
  | 'all'
  | 'heavy'
  | 'minimal'
  | 'coins'
  | 'bracelets'
  | 'gifts';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه آثار',
    shortTitle: 'همه',
    description: 'نمایش تمام طلاهای سنگین، مدل‌های مینیمال و سکه‌های نمونه گالری مسترگلد',
  },
  {
    id: 'heavy',
    title: 'طلاهای سنگین',
    shortTitle: 'سنگین',
    description: 'زنجیرهای درشت، تک‌پوش‌های پهن و انگشترهای سیگنت با حضور چشمگیر',
  },
  {
    id: 'minimal',
    title: 'مدل‌های مینیمال',
    shortTitle: 'مینیمال',
    description: 'انگشتر، گوشواره و آویزهای ظریف مناسب استفاده روزمره',
  },
  {
    id: 'coins',
    title: 'سکه و شمش',
    shortTitle: 'سکه',
    description: 'سکه‌های سرمایه‌گذاری و سکه‌های پارسیان وکیوم‌شده (نمونه نمایشی)',
  },
  {
    id: 'bracelets',
    title: 'النگو و دستبند',
    shortTitle: 'دستبند',
    description: 'النگوهای تراش‌خورده و دستبندهای زنجیری سنگین و سبک',
  },
  {
    id: 'gifts',
    title: 'نیم‌ست و هدیه',
    shortTitle: 'هدیه',
    description: 'انتخاب‌های ماندگار و جعبه هدیه مناسب مناسبت‌های ارزشمند',
  },
];
