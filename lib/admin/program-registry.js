import { isSpaceToReturnContentReady } from '../localRetreats/loadSpaceToReturnContent.js';
import { loadSpaceToReturnContent } from '../localRetreats/loadSpaceToReturnContent.js';
import {
  isNewYearFeaturesContentReady,
  loadNewYearFeaturesContent,
} from '../localRetreats/loadNewYearFeaturesContent.js';
import { getRetreat } from '../commerce/catalog/retreats.js';
import { getEvent } from '../commerce/catalog/events.js';
import { STR_PUBLIC_LISTED } from '../localRetreats/spaceToReturnCommerce.js';
import { effectiveBookingStatus } from '../commerce/catalog-overrides.js';

/**
 * Admin-facing inventory of public programs (read-only metadata + management hooks).
 * Does not drive public routing — documents what the dashboard can manage today.
 */
export function buildAdminProgramRegistry() {
  const str = getRetreat('space-to-return');
  const strContentReady = isSpaceToReturnContentReady(loadSpaceToReturnContent());
  const nyf = getRetreat('new-year-features');
  const nyfContentReady = isNewYearFeaturesContentReady(loadNewYearFeaturesContent());

  return [
    {
      id: 'local-retreats-hub',
      section: 'local-retreats',
      sectionLabel: { en: 'Local Retreats', ar: 'خلوات محلية' },
      title: { en: 'Local Retreats hub', ar: 'صفحة الخلوات المحلية' },
      publicPath: '/local-retreats',
      integration: 'partial',
      capabilities: {
        list: false,
        create: false,
        editCopy: false,
        editMedia: false,
        publish: false,
        bookings: false,
      },
      notes:
        'Hub layout and hero copy are in app/local-retreats/page.jsx. Program cards are driven by hardcoded markup plus JSON teasers where available.',
    },
    {
      id: 'space-to-return',
      section: 'local-retreats',
      sectionLabel: { en: 'Local Retreats', ar: 'خلوات محلية' },
      title: str?.title || { en: 'A Space to Return', ar: 'مساحة للعودة' },
      publicPath: '/local-retreats/a-space-to-return',
      registrationSource: 'space-to-return-registration',
      commerce: { type: 'retreat', id: 'space-to-return' },
      bookingStatus: str
        ? effectiveBookingStatus('retreat', 'space-to-return', str.bookingStatus)
        : 'unknown',
      publicListed: STR_PUBLIC_LISTED,
      contentReady: strContentReady,
      integration: strContentReady ? 'partial' : 'broken',
      capabilities: {
        list: true,
        create: false,
        editCopy: true,
        editMedia: false,
        publish: true,
        bookings: true,
      },
      admin: {
        bookingsView: '/admin/local-retreats',
        contentApi: '/api/admin/content/local-retreats/space-to-return',
        catalogApi: '/api/admin/content/catalog-overrides',
      },
      notes:
        'Page copy: content/local-retreats/space-to-return/*.json. Prices/dates in lib/commerce/catalog/retreats.js. Images: public/media/local-retreats/space-to-return/. Public hub + page: lib/localRetreats/spaceToReturnCommerce.js STR_PUBLIC_LISTED (admin unchanged).',
    },
    {
      id: 'new-year-features',
      section: 'local-retreats',
      sectionLabel: { en: 'Local Retreats', ar: 'خلوات محلية' },
      title: nyf?.title || { en: 'Features of a New Year', ar: 'خلوة ملامح عامٍ جديد' },
      publicPath: '/local-retreats/new-year-features',
      registrationSource: 'new-year-features-registration',
      commerce: { type: 'retreat', id: 'new-year-features' },
      bookingStatus: nyf
        ? effectiveBookingStatus('retreat', 'new-year-features', nyf.bookingStatus)
        : 'unknown',
      contentReady: nyfContentReady,
      integration: nyfContentReady ? 'partial' : 'broken',
      capabilities: {
        list: true,
        create: false,
        editCopy: true,
        editMedia: false,
        publish: true,
        bookings: true,
      },
      admin: {
        bookingsView: '/admin/local-retreats',
        contentApi: '/api/admin/content/local-retreats/new-year-features',
        catalogApi: '/api/admin/content/catalog-overrides',
      },
      notes:
        'Page copy: content/local-retreats/new-year-features/*.json. Full-day Hyp checkout at 595 ILS in lib/commerce/catalog/retreats.js. Images: public/media/local-retreats/new-year-features/.',
    },
    {
      id: 'retreats-hub',
      section: 'retreats',
      sectionLabel: { en: 'Retreats (Trips)', ar: 'الرحلات' },
      title: { en: 'Retreats hub', ar: 'صفحة الرحلات' },
      publicPath: '/retreats',
      integration: 'partial',
      capabilities: {
        list: false,
        create: false,
        editCopy: false,
        editMedia: false,
        publish: false,
        bookings: false,
      },
      notes:
        'Other 2027 teasers hardcoded in app/retreats/page.jsx. Morocco has its own program row below.',
    },
    (() => {
      const dubai = getRetreat('dubai');
      return {
        id: 'dubai',
        section: 'retreats',
        sectionLabel: { en: 'Retreats (Trips)', ar: 'الرحلات' },
        title: dubai?.title || {
          en: 'SHE AWAKENS · حين تستيقظ',
          ar: 'حين تستيقظ · SHE AWAKENS',
        },
        publicPath: '/dubai',
        registrationSource: 'dubai-registration',
        commerce: { type: 'retreat', id: 'dubai' },
        bookingStatus: dubai
          ? effectiveBookingStatus('retreat', 'dubai', dubai.bookingStatus)
          : 'open',
        integration: 'partial',
        capabilities: {
          list: true,
          create: false,
          editCopy: true,
          editMedia: false,
          publish: true,
          bookings: true,
        },
        admin: {
          bookingsView: '/admin/retreats',
        },
        notes:
          'Flagship page app/dubai. Registration at /register/dubai · $400 USD deposit (Hyp). Copy in lib/dubai/content.js.',
      };
    })(),
    (() => {
      const morocco = getRetreat('morocco');
      return {
        id: 'morocco',
        section: 'retreats',
        sectionLabel: { en: 'Retreats (Trips)', ar: 'الرحلات' },
        title: morocco?.title || {
          en: 'The Art of Becoming · Morocco 2027',
          ar: 'بين ما كنتُ وما أُصبح · المغرب 2027',
        },
        publicPath: '/retreats/morocco',
        registrationSource: 'morocco-registration',
        commerce: { type: 'retreat', id: 'morocco' },
        bookingStatus: morocco
          ? effectiveBookingStatus('retreat', 'morocco', morocco.bookingStatus)
          : 'open',
        integration: 'partial',
        capabilities: {
          list: true,
          create: false,
          editCopy: true,
          editMedia: false,
          publish: true,
          bookings: true,
        },
        admin: {
          bookingsView: '/admin/retreats',
        },
        notes:
          'Page copy: content/retreats/morocco/*.json. Public form posts to /api/retreat-request (source morocco-registration).',
      };
    })(),
    ...['wadi-rum', 'zanzibar', 'dahab'].map((id) => {
      const item = getRetreat(id);
      return {
        id,
        section: 'retreats',
        sectionLabel: { en: 'Retreats (Trips)', ar: 'الرحلات' },
        title: item?.title || { en: id, ar: id },
        publicPath: item?.metadata?.pagePath || `/retreats/${id}`,
        registrationSource: item?.source || '',
        commerce: { type: 'retreat', id },
        bookingStatus: item
          ? effectiveBookingStatus('retreat', id, item.bookingStatus)
          : 'unknown',
        integration: 'partial',
        capabilities: {
          list: true,
          create: false,
          editCopy: false,
          editMedia: false,
          publish: true,
          bookings: true,
        },
        admin: {
          bookingsView: '/admin/retreats',
          catalogApi: '/api/admin/content/catalog-overrides',
        },
        notes: 'Retreat page copy in HTML/i18n. Commerce catalog in lib/commerce/catalog/retreats.js.',
      };
    }),
    {
      id: 'private-sessions',
      section: 'private-sessions',
      sectionLabel: { en: 'Private Sessions', ar: 'جلسات خاصة' },
      title: { en: 'Private Sessions', ar: 'جلسات خاصة' },
      publicPath: '/private-sessions',
      registrationSource: 'private-sessions-page',
      integration: 'partial',
      capabilities: {
        list: true,
        create: false,
        editCopy: false,
        editMedia: false,
        publish: false,
        bookings: true,
      },
      admin: { bookingsView: '/admin/private-sessions' },
      notes: 'Program list in lib/privateSessionsConfig.js. Bridal ritual: /private-sessions/bridal-ritual.',
    },
    {
      id: 'yoga',
      section: 'yoga',
      sectionLabel: { en: 'Yoga', ar: 'اليوغا' },
      title: { en: 'Yoga hub', ar: 'اليوغا' },
      publicPath: '/yoga',
      integration: 'partial',
      capabilities: {
        list: false,
        create: false,
        editCopy: false,
        editMedia: false,
        publish: false,
        bookings: true,
      },
      admin: { bookingsView: '/admin/events' },
      notes: 'Haifa yoga page is static. Class requests appear under Events in admin.',
    },
    ...['ice-bath', 'sound-healing', 'nature-chocolate'].map((id) => {
      const item = getEvent(id);
      return {
        id,
        section: 'events-legacy',
        sectionLabel: { en: 'Events (legacy)', ar: 'فعاليات (قديمة)' },
        title: item?.title || { en: id, ar: id },
        publicPath: item?.metadata?.pagePath || `/events/${id}`,
        registrationSource: item?.source || '',
        commerce: { type: 'event', id },
        bookingStatus: item ? effectiveBookingStatus('event', id, item.bookingStatus) : 'unknown',
        integration: 'partial',
        capabilities: {
          list: true,
          create: false,
          editCopy: false,
          editMedia: false,
          publish: true,
          bookings: true,
        },
        admin: {
          bookingsView: '/admin/events',
          catalogApi: '/api/admin/content/catalog-overrides',
        },
        notes: 'Public /events/* routes redirect to /local-retreats; historical bookings still in admin Events.',
      };
    }),
  ];
}
