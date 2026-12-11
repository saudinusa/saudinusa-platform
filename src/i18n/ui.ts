export const locales = ['id', 'ar', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'id';

export const localeNames: Record<Locale, string> = {
  id: 'Bahasa Indonesia',
  ar: 'العربية',
  en: 'English',
};

export const isRtl = (l: Locale) => l === 'ar';
export const isLocale = (v: unknown): v is Locale =>
  typeof v === 'string' && (locales as readonly string[]).includes(v);

const ui = {
  id: {
    'site.tagline': 'Jembatan budaya, komunitas, dan perdagangan Indonesia – Arab Saudi',
    'nav.home': 'Beranda',
    'nav.directory': 'Direktori',
    'home.cta': 'Jelajahi direktori',
    'home.intro':
      'Temukan UMKM, warisan budaya, komunitas, wisata edukasi, dan mitra dagang di Indonesia dan Arab Saudi dalam satu peta.',
    'dir.title': 'Direktori & Peta',
    'dir.all': 'Semua',
    'dir.country.ID': 'Indonesia',
    'dir.country.SA': 'Arab Saudi',
    'dir.empty': 'Belum ada entri.',
    'dir.sample': 'Menampilkan data contoh (database belum terhubung).',
    'type.umkm': 'UMKM',
    'type.heritage_site': 'Warisan Budaya',
    'type.community': 'Komunitas',
    'type.edu_tourism': 'Wisata Edukasi',
    'type.trade_partner': 'Mitra Dagang',
  },
  ar: {
    'site.tagline': 'جسر الثقافة والمجتمع والتجارة بين إندونيسيا والمملكة العربية السعودية',
    'nav.home': 'الرئيسية',
    'nav.directory': 'الدليل',
    'home.cta': 'تصفح الدليل',
    'home.intro':
      'اكتشف المشاريع الصغيرة والتراث الثقافي والمجتمعات والسياحة التعليمية والشركاء التجاريين في إندونيسيا والسعودية على خريطة واحدة.',
    'dir.title': 'الدليل والخريطة',
    'dir.all': 'الكل',
    'dir.country.ID': 'إندونيسيا',
    'dir.country.SA': 'السعودية',
    'dir.empty': 'لا توجد إدخالات بعد.',
    'dir.sample': 'عرض بيانات تجريبية (قاعدة البيانات غير متصلة بعد).',
    'type.umkm': 'مشاريع صغيرة',
    'type.heritage_site': 'تراث ثقافي',
    'type.community': 'مجتمع',
    'type.edu_tourism': 'سياحة تعليمية',
    'type.trade_partner': 'شريك تجاري',
  },
  en: {
    'site.tagline': 'Bridging culture, community and trade between Indonesia and Saudi Arabia',
    'nav.home': 'Home',
    'nav.directory': 'Directory',
    'home.cta': 'Explore the directory',
    'home.intro':
      'Discover SMEs, cultural heritage, communities, educational tourism and trade partners across Indonesia and Saudi Arabia on one map.',
    'dir.title': 'Directory & Map',
    'dir.all': 'All',
    'dir.country.ID': 'Indonesia',
    'dir.country.SA': 'Saudi Arabia',
    'dir.empty': 'No entries yet.',
    'dir.sample': 'Showing sample data (database not connected yet).',
    'type.umkm': 'SME',
    'type.heritage_site': 'Cultural Heritage',
    'type.community': 'Community',
    'type.edu_tourism': 'Educational Tourism',
    'type.trade_partner': 'Trade Partner',
  },
} as const;

export type UiKey = keyof (typeof ui)['id'];
export const useT = (l: Locale) => (k: UiKey) => ui[l][k] ?? ui.id[k];
