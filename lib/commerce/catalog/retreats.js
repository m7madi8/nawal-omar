import { STR_PUBLIC_LISTED } from '../../localRetreats/spaceToReturnCommerce.js';
import { DUBAI_PUBLIC_ENABLED } from '../../dubai/public.js';
import { BOOKING_STATUS } from '../constants.js';
import { applyRetreatCatalogOverride } from '../catalog-overrides.js';

export const RETREAT_CATALOG = {
  'wadi-rum': {
    id: 'wadi-rum',
    commerceType: 'retreat',
    category: 'retreat',
    source: 'wadi-rum-registration',
    title: {
      en: 'Registration | Wadi Rum Desert Retreat',
      ar: 'التسجيل | ريتريت وادي رم',
    },
    description: {
      en: 'Wadi Rum desert retreat',
      ar: 'ريتريت وادي رم',
    },
    images: ['/media/wadi-rum/cover.jpg'],
    date: '2026-10-22',
    endDate: '2026-10-26',
    location: { en: 'Jordan', ar: 'الأردن' },
    pricing: {
      currency: 'ILS',
      amount: 3650,
    },
    // Authoritative per-room totals (ILS). The deposit is WADI_RUM_DEPOSIT_ILS for every room.
    // Resolve with resolveRetreatRoom() (own-property lookup); never trust a client price.
    rooms: Object.freeze({
      panorama: Object.freeze({
        id: 'panorama',
        currency: 'ILS',
        amount: 3650,
        label: Object.freeze({ en: 'Panorama Room', ar: 'غرفة بانوراما' }),
      }),
      bubbles: Object.freeze({
        id: 'bubbles',
        currency: 'ILS',
        amount: 3850,
        label: Object.freeze({ en: 'Bubbles Room', ar: 'غرفة بابلز' }),
      }),
    }),
    capacity: 20,
    bookingStatus: BOOKING_STATUS.CLOSED,
    metadata: {
      pagePath: '/retreats/wadi-rum',
      schedule: 'past',
    },
  },
  zanzibar: {
    id: 'zanzibar',
    commerceType: 'retreat',
    category: 'retreat',
    source: 'zanzibar-retreat-reserve',
    title: { en: 'Zanzibar Retreat', ar: 'ريتريت زنجبار' },
    description: {
      en: 'Zanzibar beach retreat',
      ar: 'ريتريت زنجبار',
    },
    images: ['/media/zanzibar/NUR-Beach-Hotel---Jambiani.jpg'],
    date: '2026-07-07',
    endDate: '2026-07-14',
    location: { en: 'Zanzibar', ar: 'زنجبار' },
    pricing: {
      currency: 'USD',
      amount: 0,
    },
    capacity: null,
    bookingStatus: BOOKING_STATUS.CLOSED,
    metadata: {
      pagePath: '/retreats/zanzibar',
      schedule: 'past',
    },
  },
  'new-year-features': {
    id: 'new-year-features',
    commerceType: 'retreat',
    category: 'retreat',
    source: 'new-year-features-registration',
    title: {
      en: 'Features of a New Year',
      ar: 'خلوة ملامح عامٍ جديد',
    },
    description: {
      en: 'Women’s year-end day retreat — Yarka',
      ar: 'خلوة نسائية لنهاية السنة — يركا',
    },
    images: ['/media/local-retreats/new-year-features/nyf-2026-meditation.jpg'],
    date: '2026-12-26',
    endDate: '2026-12-26',
    location: { en: 'Yarka', ar: 'يركا' },
    pricing: {
      currency: 'ILS',
      amount: 595,
    },
    capacity: null,
    bookingStatus: BOOKING_STATUS.SOLD_OUT,
    metadata: {
      pagePath: '/local-retreats/new-year-features',
      retreatTypeLabel: 'New Year Features | خلوة ملامح عامٍ جديد',
      dateOptions: [{ id: 'saturday-2026-12-26', date: '2026-12-26', capacity: 20 }],
    },
  },
  'space-to-return': {
    id: 'space-to-return',
    commerceType: 'retreat',
    category: 'retreat',
    source: 'space-to-return-registration',
    title: {
      en: 'A Space to Return',
      ar: 'مساحة للعودة',
    },
    description: {
      en: 'Local retreat at Slowness — Kibbutz Moran',
      ar: 'خلوة محلية في Slowness — كيبوتس מورan',
    },
    images: ['/media/local-retreats/a-space-to-return-card-cover.jpg'],
    date: '2026-11-28',
    endDate: '2026-11-29',
    location: { en: 'Galilee, Israel', ar: 'الجليل' },
    pricing: {
      currency: 'ILS',
      amount: 2350,
    },
    rooms: Object.freeze({
      double: Object.freeze({
        id: 'double',
        currency: 'ILS',
        amount: 2350,
        bookingStatus: BOOKING_STATUS.OPEN,
        label: Object.freeze({
          en: 'Double room | 2 people per room',
          ar: 'غرفة زوجية | شخصان بالغرفة',
        }),
      }),
      triple: Object.freeze({
        id: 'triple',
        currency: 'ILS',
        amount: 2025,
        bookingStatus: BOOKING_STATUS.SOLD_OUT,
        label: Object.freeze({
          en: 'Triple room | 3 sharers per room',
          ar: 'غرفة ثلاثية | 3 مشاركات بالغرفة',
        }),
      }),
    }),
    capacity: null,
    bookingStatus: BOOKING_STATUS.OPEN,
    metadata: {
      pagePath: '/local-retreats/a-space-to-return',
      retreatTypeLabel: 'A Space to Return | مساحة للعودة',
      publicListed: STR_PUBLIC_LISTED,
    },
  },
  dubai: {
    id: 'dubai',
    commerceType: 'retreat',
    category: 'retreat',
    source: 'dubai-registration',
    title: {
      en: 'SHE AWAKENS · حين تستيقظ',
      ar: 'حين تستيقظ · SHE AWAKENS',
    },
    description: {
      en: 'Luxeglamp UAQ retreat — neuroscience, yoga, and feminine awakening',
      ar: 'ريتريت أم القيوين — علم الأعصاب واليوغا والأنوثة',
    },
    images: ['/media/dubai/luxeglamp-umm-al-quwain-luxa-terra-16x9-2400.avif'],
    date: '2027-01-22',
    endDate: '2027-01-24',
    location: { en: 'Umm Al Quwain, UAE', ar: 'أم القيوين، الإمارات' },
    pricing: {
      currency: 'USD',
      amount: 1990,
    },
    rooms: Object.freeze({
      shared: Object.freeze({
        id: 'shared',
        currency: 'USD',
        amount: 1990,
        label: Object.freeze({
          en: 'Shared room (per person)',
          ar: 'غرفة مشتركة (للشخص الواحد)',
        }),
      }),
    }),
    capacity: null,
    bookingStatus: BOOKING_STATUS.OPEN,
    metadata: {
      pagePath: '/dubai',
      retreatTypeLabel: 'SHE AWAKENS · حين تستيقظ',
    },
  },
  morocco: {
    id: 'morocco',
    commerceType: 'retreat',
    category: 'retreat',
    source: 'morocco-registration',
    title: {
      en: 'The Art of Becoming · Morocco 2027',
      ar: 'بين ما كنتُ وما أُصبح · المغرب 2027',
    },
    description: {
      en: 'Women’s Morocco retreat — May 2027',
      ar: 'ريتريت نسائي في المغرب — مايو 2027',
    },
    images: ['/media/morocco/blackrhinoprivatetravel-20261104-0009.jpg'],
    date: '2027-05-01',
    endDate: '2027-05-07',
    location: { en: 'Morocco', ar: 'المغرب' },
    pricing: {
      currency: 'USD',
      amount: 2190,
    },
    // Early-bird per-person totals (USD). Deposit is MOROCCO_DEPOSIT_USD for every room.
    rooms: Object.freeze({
      triple: Object.freeze({
        id: 'triple',
        currency: 'USD',
        amount: 2190,
        label: Object.freeze({ en: 'Triple room', ar: 'غرفة ثلاثية' }),
      }),
      double: Object.freeze({
        id: 'double',
        currency: 'USD',
        amount: 2650,
        label: Object.freeze({
          en: 'Double room · private bath',
          ar: 'غرفة ثنائية · حمام خاص',
        }),
      }),
      single: Object.freeze({
        id: 'single',
        currency: 'USD',
        amount: 3150,
        label: Object.freeze({
          en: 'Single room · private bath',
          ar: 'غرفة فردية · حمام خاص',
        }),
      }),
    }),
    capacity: null,
    bookingStatus: BOOKING_STATUS.OPEN,
    metadata: {
      pagePath: '/retreats/morocco',
      retreatTypeLabel: 'Morocco 2027 · The Art of Becoming',
    },
  },
  dahab: {
    id: 'dahab',
    commerceType: 'retreat',
    category: 'retreat',
    source: 'dahab-retreat-reserve',
    title: { en: 'Dahab Retreat', ar: 'ريتريت دهب' },
    description: {
      en: 'Dahab retreat by the Red Sea',
      ar: 'ريتريت دهب على البحر الأحمر',
    },
    images: ['/media/dahab/cover.jpeg'],
    date: '2026-08-19',
    endDate: '2026-08-23',
    location: { en: 'Egypt', ar: 'مصر' },
    pricing: {
      currency: 'ILS',
      amount: 0,
    },
    capacity: null,
    bookingStatus: BOOKING_STATUS.CLOSED,
    metadata: {
      pagePath: '/retreats/dahab',
    },
  },
};

export function getRetreat(id) {
  const base = RETREAT_CATALOG[id];
  if (!base) return null;
  let item = applyRetreatCatalogOverride(base, id);
  if (id === 'dubai' && !DUBAI_PUBLIC_ENABLED) {
    item = { ...item, bookingStatus: BOOKING_STATUS.CLOSED };
  }
  return item;
}

export function listRetreats() {
  return Object.keys(RETREAT_CATALOG).map((id) => getRetreat(id));
}
