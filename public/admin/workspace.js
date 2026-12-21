/* Nawal Yoga Admin Workspace */
(function () {
  var AUTH_KEY = 'yogaAdminSession';
  var SESSION_REVISION = 2;
  var COSTS_KEY = 'nawalShopCosts';
  var LEGACY_CLASS_KEY = 'yogaClassRequests';
  var CONFIG = window.YOGA_DASHBOARD_CONFIG || {};
  var SUPABASE_URL = String(CONFIG.supabaseUrl || '').trim().replace(/\/+$/, '');
  var SUPABASE_ANON_KEY = String(CONFIG.supabaseAnonKey || '').trim();
  var SUPABASE_TABLE = String(CONFIG.supabaseTable || 'retreat_requests').trim();

  function adminFetch(url, options) {
    var opts = options || {};
    opts.credentials = 'include';
    opts.headers = opts.headers || {};
    if (!opts.headers['X-Requested-With']) {
      opts.headers['X-Requested-With'] = 'XMLHttpRequest';
    }
    return fetch(url, opts);
  }
  var USERNAME = 'nawal';
  var OWNER_NAME = 'Nawal Omar';
  var DEVELOPER_USERNAME = 'mohammad';
  var DEVELOPER_NAME = 'Mohammad';
  var OWNER_AVATAR = '/media/home/nawal_aom.jpg';
  var DEVELOPER_AVATAR = '/media/me.webp';
  var WADI_RUM_STAFF_PERMISSIONS = ['overview', 'retreats'];
  var SALMA_STAFF_PERMISSIONS = ['retreats', 'medical'];
  var WADI_RUM_STAFF_SOURCE_SCOPE = 'wadi-rum';
  var BUILTIN_STAFF = [
    {
      id: 'builtin-shatha',
      name: 'Shatha',
      username: 'shada',
      aliases: ['sahda', 'shatha'],
      permissions: WADI_RUM_STAFF_PERMISSIONS.slice(),
      sourceScope: WADI_RUM_STAFF_SOURCE_SCOPE,
      viewOnly: false,
      locked: true,
    },
    {
      id: 'builtin-salma',
      name: 'Salma',
      username: 'salma',
      aliases: [],
      permissions: SALMA_STAFF_PERMISSIONS.slice(),
      sourceScope: WADI_RUM_STAFF_SOURCE_SCOPE,
      viewOnly: false,
      locked: true,
    },
  ];

  /* Icon set — 18px line icons, inherit currentColor */
  var ICONS = {
    overview: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
    retreats: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19h18"/><path d="m6 19 5.2-11L14 14l1.6-2.6L21 19"/><path d="M9.5 19 12 14.5"/></svg>',
    'local-retreats': '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"/><circle cx="12" cy="11" r="1.2" fill="currentColor" stroke="none"/></svg>',
    events: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="16" rx="2.2"/><path d="M3.5 9.5h17"/><path d="M8 3v3M16 3v3"/><circle cx="8.2" cy="13.5" r="1"/><circle cx="12" cy="13.5" r="1"/><circle cx="15.8" cy="13.5" r="1"/></svg>',
    'private-sessions': '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 19c.8-3 3.2-4.8 6.5-4.8s5.7 1.8 6.5 4.8"/><path d="M17.2 11.2 19 9.4"/><path d="M19 9.4v2.8"/></svg>',
    community: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8.5" r="3"/><path d="M2.8 19c.7-3 3-4.8 6.2-4.8s5.5 1.8 6.2 4.8"/><circle cx="17" cy="8" r="2.2"/><path d="M15.6 14.4c2.6.3 4.4 2 5 4.6"/></svg>',
    medical: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 8.6c0 5-8.8 10.4-8.8 10.4S3.2 13.6 3.2 8.6a4.6 4.6 0 0 1 8.4-2.6 4.6 4.6 0 0 1 8.4 2.6 4.6 4.6 0 0 1-.2 1"/><path d="M6 11h2.2l1.3-2.4L11 13l1.1-2h2.4"/></svg>',
    feedback: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.8l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8L12 2.8Z"/><path d="M5 19.5h14"/></svg>',
    analytics: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16V10"/><path d="M12 16V7"/><path d="M16 16v-5"/><path d="M20 16v-8"/></svg>',
    content: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h8l4 4v13a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z"/><path d="M14 3.5V8h4.5"/><path d="M8.5 12.5h7M8.5 15.5h7M8.5 18h4"/></svg>',
    settings: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 13.5a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.9 2.9l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.9-2.9l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H4a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.9-2.9l.1.1a1.7 1.7 0 0 0 1.9.3H10a1.7 1.7 0 0 0 1-1.6V4a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.9 2.9l-.1.1a1.7 1.7 0 0 0-.3 1.9V10a1.7 1.7 0 0 0 1.6 1H20a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.6 1Z"/></svg>',
    shop: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16l-1.2 11.2A2 2 0 0 1 16.8 21H7.2a2 2 0 0 1-2-1.8L4 8Z"/><path d="M8 8V6.5A4 4 0 0 1 12 2.5 4 4 0 0 1 16 6.5V8"/></svg>',
    orders: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h13l-1.4 9.2A2 2 0 0 1 16.6 18H8.5A2 2 0 0 1 6.5 16.3L5 4H3"/><circle cx="9" cy="20.5" r="1.3"/><circle cx="17" cy="20.5" r="1.3"/></svg>',
    invoices: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h9l3 3v13H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"/><path d="M15 4v4h4"/><path d="M8 12h8M8 16h5"/></svg>',
    sales: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h16"/><path d="M6 16V10"/><path d="M12 16V6"/><path d="M18 16v-4"/><path d="M4 8.5c3-3 6 3 9 0s6 3 9 0"/></svg>',
    staff: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="8" r="2.6"/><path d="M3.4 18.4c.6-2.8 2.8-4.4 5.1-4.4s4.5 1.6 5.1 4.4"/><circle cx="16.6" cy="8.4" r="2.1"/><path d="M15.4 14.3c2.3.3 3.9 1.8 4.5 4.1"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.2-5.5"/><path d="M20 4v5h-5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    empty: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5Z"/><path d="M4 8.5 12 13l8-4.5M12 13v7"/></svg>',
  };

  var VIEWS = [
    { id: 'overview', path: '/admin/overview', label: 'Overview', group: null },
    { id: 'local-retreats', path: '/admin/local-retreats', label: 'Local Retreats', group: 'Bookings' },
    { id: 'retreats', path: '/admin/retreats', label: 'Trips', group: 'Bookings' },
    { id: 'events', path: '/admin/events', label: 'Events', group: 'Bookings' },
    { id: 'private-sessions', path: '/admin/private-sessions', label: 'Private Sessions', group: 'Bookings' },
    { id: 'community', path: '/admin/community', label: 'Community', group: 'People' },
    { id: 'medical', path: '/admin/medical', label: 'Medical forms', group: 'Intake' },
    { id: 'feedback', path: '/admin/feedback', label: 'Feedback', group: 'Intake' },
    { id: 'analytics', path: '/admin/analytics', label: 'Analytics', group: 'Workspace' },
    { id: 'shop', path: '/admin/shop', label: 'Shop', group: 'Commerce' },
    { id: 'orders', path: '/admin/orders', label: 'Orders', group: 'Commerce' },
    { id: 'invoices', path: '/admin/invoices', label: 'Invoices', group: 'Commerce' },
    { id: 'sales', path: '/admin/sales', label: 'Sales & profit', group: 'Commerce' },
    { id: 'staff', path: '/admin/staff', label: 'Team', group: 'Workspace' },
    { id: 'content', path: '/admin/content', label: 'Content', group: 'Workspace' },
    { id: 'settings', path: '/admin/settings', label: 'Settings', group: 'Workspace' },
  ];

  var OWNER_ONLY_VIEWS = ['staff', 'settings'];
  var STAFF_PERMISSIONS = [
    { id: 'overview', label: 'Overview', hint: 'Dashboard snapshot' },
    { id: 'local-retreats', label: 'Local Retreats', hint: 'Local programs (Space to Return, Features of a New Year)' },
    { id: 'retreats', label: 'Trips', hint: 'International retreat reservations' },
    { id: 'events', label: 'Events', hint: 'Events and classes' },
    { id: 'private-sessions', label: 'Private Sessions', hint: 'Private yoga, sound healing, ice bath' },
    { id: 'community', label: 'Community', hint: 'Returning guests' },
    { id: 'medical', label: 'Medical forms', hint: 'Health intake' },
    { id: 'feedback', label: 'Feedback', hint: 'Post-experience evaluations' },
    { id: 'analytics', label: 'Analytics', hint: 'Page views and form drop-offs' },
    { id: 'shop', label: 'Shop', hint: 'Catalog and products' },
    { id: 'orders', label: 'Orders', hint: 'Fulfill shop orders' },
    { id: 'invoices', label: 'Invoices', hint: 'Payment receipts and collections' },
    { id: 'sales', label: 'Sales & profit', hint: 'Revenue and profit' },
    { id: 'content', label: 'Content', hint: 'Public pages and links' },
  ];

  var SOURCE_LABELS = {
    'mountain-voice-registration': "Nawal's Care",
    'ice-bath-health': 'Ice Bath Health Form',
    'ice-bath-registration': 'Ice Bath Day Retreat',
    'wadi-rum-registration': 'Registration | Wadi Rum Desert Retreat',
    'space-to-return-registration': 'A Space to Return | مساحة للعودة',
    'new-year-features-registration': 'Features of a New Year | خلوة ملامح عامٍ جديد',
    'wadi-rum-health': 'Wadi Rum Health Form',
    'zanzibar-retreat-reserve': 'Zanzibar Retreat',
    'dahab-retreat-reserve': 'Dahab Retreat',
    'morocco-registration': 'Morocco 2027 · The Art of Becoming',
    'dubai-registration': 'SHE AWAKENS · حين تستيقظ',
    'yoga-class-registration': 'Haifa Yoga',
    'yoga-class-request': 'Haifa Yoga',
    'sound-healing-registration': 'Sound Healing',
    'nature-chocolate-registration': 'Nature & Chocolate',
    'feedback-dahab': 'Feedback · Dahab',
    'feedback-wadi-rum': 'Feedback · Wadi Rum',
    'feedback-zanzibar': 'Feedback · Zanzibar',
    'feedback-sound-healing': 'Feedback · Sound Healing',
    'feedback-nature-chocolate': 'Feedback · Nature & Chocolate',
    'feedback-ice': 'Feedback · Ice Bath',
    'shop-order': 'Shop order',
    'private-sessions-page': 'Private Sessions',
  };

  var PRIVATE_SESSION_SOURCE = 'private-sessions-page';
  var PRIVATE_SESSION_LABELS = {
    yoga: 'Private Yoga',
    sound: 'Sound Healing',
    ice: 'Ice Bath',
    bride: 'A Space for the Bride',
  };
  var PRIVATE_SESSION_CATALOG = [
    {
      id: 'yoga',
      name: 'Private Yoga',
      image: '/media/private-sessions/private-yoga.jpg',
    },
    {
      id: 'sound',
      name: 'Sound Healing',
      image: '/media/events/sound-healing-01.jpg',
    },
    {
      id: 'ice',
      name: 'Ice Bath',
      image: '/media/private-sessions/ice-bath.jpg',
    },
    {
      id: 'bride',
      name: 'A Space for the Bride',
      image: '/media/private-sessions/bride.jpg',
    },
  ];

  var PLACE_BY_SOURCE = {
    'wadi-rum-registration': 'wadi-rum',
    'wadi-rum-health': 'wadi-rum',
    'zanzibar-retreat-reserve': 'zanzibar',
    'dahab-retreat-reserve': 'dahab',
    'morocco-registration': 'morocco',
    'dubai-registration': 'dubai',
    'mountain-voice-registration': 'mountain-voice',
    'ice-bath-registration': 'ice-bath',
    'ice-bath-health': 'ice-bath',
    'yoga-class-registration': 'haifa-yoga',
    'yoga-class-request': 'haifa-yoga',
    'sound-healing-registration': 'sound-healing',
    'nature-chocolate-registration': 'nature-chocolate',
    'feedback-dahab': 'dahab',
    'feedback-wadi-rum': 'wadi-rum',
    'feedback-zanzibar': 'zanzibar',
    'feedback-sound-healing': 'sound-healing',
    'feedback-nature-chocolate': 'nature-chocolate',
    'feedback-ice': 'ice-bath',
    'shop-order': 'shop',
  };

  var PLACE_CATALOG = {
    'wadi-rum': { id: 'wadi-rum', name: 'Registration | Wadi Rum Desert Retreat', image: '/media/wadi-rum/cover.jpg' },
    'zanzibar': { id: 'zanzibar', name: 'Zanzibar Retreat', image: '/media/zanzibar/NUR-Beach-Hotel---Jambiani.jpg' },
    'dahab': { id: 'dahab', name: 'Dahab Retreat', image: '/media/dahab/cover.jpeg' },
    'mountain-voice': { id: 'mountain-voice', name: "Nawal's Care", image: '/media/nawal.png', imagePosition: '50% 8%' },
    'ice-bath': { id: 'ice-bath', name: 'Ice Bath Day Retreat', image: '/media/events/ice-bath/hero.jpg' },
    'sound-healing': { id: 'sound-healing', name: 'Sound Healing', image: '/media/events/sound-healing-01.jpg' },
    'nature-chocolate': { id: 'nature-chocolate', name: 'Nature & Chocolate', image: '/media/events/nature-chocolate-hero.jpg' },
    'haifa-yoga': { id: 'haifa-yoga', name: 'Haifa Yoga', image: '/media/haifa/hero.jpg' },
    'space-to-return': {
      id: 'space-to-return',
      name: 'A Space to Return',
      image: '/media/local-retreats/a-space-to-return-card-cover.jpg',
    },
    'new-year-features': {
      id: 'new-year-features',
      name: 'Features of a New Year',
      image: '/media/local-retreats/new-year-features/nyf-2026-meditation.jpg',
    },
    morocco: {
      id: 'morocco',
      name: 'Morocco 2027 · The Art of Becoming',
      image: '/media/morocco/blackrhinoprivatetravel-20261104-0009.jpg',
    },
    dubai: {
      id: 'dubai',
      name: 'SHE AWAKENS · حين تستيقظ',
      image: '/media/dubai/luxeglamp-umm-al-quwain-luxa-terra-16x9-2400.avif',
    },
    shop: { id: 'shop', name: 'Nawal Shop', image: '/media/products/nawal-prod.png' },
  };

  var RETREAT_CATALOG = [
    {
      id: 'space-to-return',
      name: 'A Space to Return | مساحة للعودة',
      source: 'space-to-return-registration',
      image: '/media/local-retreats/a-space-to-return-card-cover.jpg',
      dates: '28–29 Nov 2026',
      location: 'Slowness — Kibbutz Moran',
      formPath: '/local-retreats/a-space-to-return#str-register',
      schedule: 'upcoming',
      hub: 'local-retreats',
      startDate: '2026-11-28',
      endDate: '2026-11-29',
    },
    {
      id: 'new-year-features',
      name: 'Features of a New Year | خلوة ملامح عامٍ جديد',
      source: 'new-year-features-registration',
      image: '/media/local-retreats/new-year-features/nyf-2026-meditation.jpg',
      dates: '26 Dec 2026',
      location: 'Yarka',
      formPath: '/local-retreats/new-year-features#nyf-register',
      schedule: 'upcoming',
      hub: 'local-retreats',
      startDate: '2026-12-26',
      endDate: '2026-12-26',
    },
    {
      id: 'morocco',
      name: 'Morocco 2027 · The Art of Becoming',
      source: 'morocco-registration',
      image: '/media/morocco/blackrhinoprivatetravel-20261104-0009.jpg',
      dates: 'May 2027',
      location: 'Morocco',
      formPath: '/retreats/morocco#mor-register',
      schedule: 'upcoming',
      startDate: '2027-05-01',
      endDate: '2027-05-07',
    },
    {
      id: 'dubai',
      name: 'SHE AWAKENS · حين تستيقظ',
      source: 'dubai-registration',
      image: '/media/dubai/luxeglamp-umm-al-quwain-luxa-terra-16x9-2400.avif',
      dates: '22–24 Jan 2027',
      location: 'Umm Al Quwain, UAE',
      formPath: '/register/dubai',
      schedule: 'upcoming',
      startDate: '2027-01-22',
      endDate: '2027-01-24',
    },
    {
      id: 'wadi-rum',
      name: 'Registration | Wadi Rum Desert Retreat',
      source: 'wadi-rum-registration',
      image: '/media/wadi-rum/cover.jpg',
      dates: '22–26 Oct 2026',
      location: 'Jordan',
      formPath: '/register/wadi-rum',
      startDate: '2026-10-22',
      endDate: '2026-10-26',
      schedule: 'past',
    },
    {
      id: 'zanzibar',
      name: 'Zanzibar Retreat',
      source: 'zanzibar-retreat-reserve',
      image: '/media/zanzibar/NUR-Beach-Hotel---Jambiani.jpg',
      dates: 'Ended',
      location: 'Zanzibar',
      startDate: '2026-07-07',
      endDate: '2026-07-14',
      schedule: 'past',
    },
    {
      id: 'dahab',
      name: 'Dahab Retreat',
      source: 'dahab-retreat-reserve',
      image: '/media/dahab/cover.jpeg',
      dates: '19–23 Aug 2026',
      location: 'Egypt',
      startDate: '2026-08-19',
      endDate: '2026-08-23',
      schedule: 'open',
    },
  ];

  var EVENT_CATALOG = [
    {
      id: 'ice-bath',
      name: 'Day Retreat | Ice Bath',
      source: 'ice-bath-registration',
      image: '/media/events/ice-bath/hero.jpg',
      dates: '29 Aug 2026',
      location: 'Hofit',
      startDate: '2026-08-29',
      endDate: '2026-08-29',
    },
    {
      id: 'sound-healing',
      name: 'Sound Healing',
      source: 'sound-healing-registration',
      image: '/media/events/sound-healing-01.jpg',
      dates: '4 Sep 2026',
      location: 'Haifa, Atlit',
      startDate: '2026-09-04',
      endDate: '2026-09-04',
    },
    {
      id: 'nature-chocolate',
      name: 'Nature & Chocolate',
      source: 'nature-chocolate-registration',
      image: '/media/events/nature-chocolate-hero.jpg',
      dates: 'Completed',
      location: 'Al-Bqeia',
      startDate: '2025-05-10',
      endDate: '2025-05-10',
    },
    {
      id: 'haifa-yoga',
      name: 'Haifa Yoga Classes',
      source: 'yoga-class-registration',
      sources: ['yoga-class-request'],
      image: '/media/haifa/hero.jpg',
      dates: 'Weekly classes',
      location: 'Haifa',
      schedule: 'ongoing',
    },
  ];

  var MEDICAL_SOURCES = ['mountain-voice-registration', 'ice-bath-health', 'wadi-rum-health'];
  var MEDICAL_CATALOG = [
    {
      id: 'mountain-voice',
      name: "Nawal's Care",
      source: 'mountain-voice-registration',
      image: '/media/nawal.png',
      imagePosition: '50% 8%',
      dates: 'General health declaration',
      location: 'Nawal Yoga',
      formPath: '/register/mountain-voice',
      schedule: 'ongoing',
    },
    {
      id: 'ice-bath-health',
      name: 'Ice Bath Health Form',
      source: 'ice-bath-health',
      image: '/media/events/ice-bath/health-form.jpg',
      dates: 'Required before the day retreat',
      location: 'Hofit',
      formPath: '/register/ice-bath',
      schedule: 'ongoing',
    },
    {
      id: 'wadi-rum-health',
      name: 'Wadi Rum Health Form',
      source: 'wadi-rum-health',
      image: '/media/wadi-rum/desert.jpg',
      dates: 'Required after registration',
      location: 'Wadi Rum Retreat',
      formPath: '/register/wadi-rum-health',
      schedule: 'ongoing',
    },
  ];
  var LOCAL_RETREAT_SOURCES = [
    'space-to-return-registration',
    'new-year-features-registration',
  ];
  var LOCAL_RETREAT_IDS = ['space-to-return', 'new-year-features'];
  var RETREAT_SOURCES = [
    'wadi-rum-registration',
    'space-to-return-registration',
    'new-year-features-registration',
    'zanzibar-retreat-reserve',
    'dahab-retreat-reserve',
    'morocco-registration',
    'dubai-registration',
  ];
  var TRIPS_RETREAT_SOURCES = RETREAT_SOURCES.filter(function (source) {
    return LOCAL_RETREAT_SOURCES.indexOf(source) === -1;
  });

  function isLocalRetreatCatalogItem(item) {
    return !!(item && (item.hub === 'local-retreats' || LOCAL_RETREAT_SOURCES.indexOf(item.source) !== -1));
  }

  function localRetreatCatalog() {
    return RETREAT_CATALOG.filter(isLocalRetreatCatalogItem);
  }

  function tripsRetreatCatalog() {
    return RETREAT_CATALOG.filter(function (item) {
      return !isLocalRetreatCatalogItem(item);
    });
  }
  var EVENT_SOURCES = [
    'ice-bath-registration',
    'sound-healing-registration',
    'nature-chocolate-registration',
    'yoga-class-registration',
    'yoga-class-request',
  ];
  var FEEDBACK_SOURCES = [
    'feedback-dahab',
    'feedback-wadi-rum',
    'feedback-zanzibar',
    'feedback-sound-healing',
    'feedback-nature-chocolate',
    'feedback-ice',
  ];
  var FEEDBACK_CATALOG = [
    {
      id: 'dahab',
      name: 'Dahab Retreat',
      source: 'feedback-dahab',
      image: '/media/dahab/cover.jpeg',
      dates: 'Post-retreat evaluation',
      location: 'Retreat',
      formPath: '/feedback/dahab',
      schedule: 'open',
    },
    {
      id: 'wadi-rum',
      name: 'Wadi Rum Retreat',
      source: 'feedback-wadi-rum',
      image: '/media/wadi-rum/cover.jpg',
      dates: 'Post-retreat evaluation',
      location: 'Retreat',
      formPath: '/feedback/wadi-rum',
      schedule: 'open',
    },
    {
      id: 'zanzibar',
      name: 'Zanzibar Retreat',
      source: 'feedback-zanzibar',
      image: '/media/zanzibar/NUR-Beach-Hotel---Jambiani.jpg',
      dates: 'Post-retreat evaluation',
      location: 'Retreat',
      formPath: '/feedback/zanzibar',
      schedule: 'past',
    },
    {
      id: 'sound-healing',
      name: 'Sound Healing',
      source: 'feedback-sound-healing',
      image: '/media/events/sound-healing-01.jpg',
      dates: 'Post-session evaluation',
      location: 'Event',
      formPath: '/feedback/sound-healing',
      schedule: 'open',
    },
    {
      id: 'nature-chocolate',
      name: 'Nature & Chocolate',
      source: 'feedback-nature-chocolate',
      image: '/media/events/nature-chocolate-hero.jpg',
      dates: 'Post-event evaluation',
      location: 'Event',
      formPath: '/feedback/nature-chocolate',
      schedule: 'past',
    },
    {
      id: 'ice-bath',
      name: 'Ice Bath Experience',
      source: 'feedback-ice',
      image: '/media/events/ice-bath/hero.jpg',
      dates: 'Post-experience evaluation',
      location: 'Event',
      formPath: '/feedback/ice-bath',
      schedule: 'open',
    },
  ];
  var BOOKING_SOURCES = RETREAT_SOURCES.concat(EVENT_SOURCES).concat(MEDICAL_SOURCES).filter(function (source, index, list) {
    return list.indexOf(source) === index;
  });
  var CLASS_SOURCES = ['yoga-class-registration', 'yoga-class-request'];
  var SHOP_SOURCES = ['shop-order'];
  var OVERVIEW_SOURCES = BOOKING_SOURCES.concat(FEEDBACK_SOURCES).concat(SHOP_SOURCES).concat([PRIVATE_SESSION_SOURCE]);
  var SHOP_CATALOG = [
    {
      id: 'mat',
      name: 'Yoga Mat',
      source: 'shop-order',
      image: '/media/products/pink-matt.png',
      dates: 'From $128',
      location: 'Cork & rubber',
      schedule: 'open',
    },
    {
      id: 'block',
      name: 'Yoga Block',
      source: 'shop-order',
      image: '/media/products/black-blocks.png',
      dates: 'From $48',
      location: 'Solid cork',
      schedule: 'open',
    },
  ];
  var PAYMENT_LABELS = {
    whatsapp: 'WhatsApp',
    cash: 'Cash on delivery',
    stripe: 'Visa · Mastercard',
    paypal: 'PayPal',
  };

  var cache = { rows: null, loading: null };

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initials(name) {
    var clean = String(name || '').trim();
    if (!clean || clean === '-') return '—';
    var parts = clean.split(/\s+/).filter(Boolean);
    var first = parts[0] ? parts[0].charAt(0) : '';
    var second = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
    return (first + second).toUpperCase() || '—';
  }

  function getSession() {
    try {
      var raw = localStorage.getItem(AUTH_KEY) || sessionStorage.getItem(AUTH_KEY);
      var session = raw ? JSON.parse(raw) : null;
      if (!session || !session.isLoggedIn) return null;
      if (Number(session.authRevision) !== SESSION_REVISION) {
        clearSession();
        return null;
      }
      return session;
    } catch (_) {
      return null;
    }
  }

  function setSession(payload, remember) {
    var data = JSON.stringify(Object.assign({}, payload, {
      authRevision: SESSION_REVISION,
      savedAt: Date.now(),
      remember: remember !== false,
    }));
    clearSession();
    if (remember !== false) localStorage.setItem(AUTH_KEY, data);
    else sessionStorage.setItem(AUTH_KEY, data);
  }

  function clearSession() {
    localStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem(AUTH_KEY);
  }

  function normalizeSession(session) {
    if (!session || !session.isLoggedIn) return null;
    var username = String(session.username || '').trim();
    if (!username) return null;
    if (session.role === 'owner' || username.toLowerCase() === USERNAME) {
      return {
        isLoggedIn: true,
        username: USERNAME,
        name: OWNER_NAME,
        role: 'owner',
        permissions: STAFF_PERMISSIONS.map(function (item) { return item.id; }).concat(OWNER_ONLY_VIEWS),
      };
    }
    if (session.role === 'developer' || username.toLowerCase() === DEVELOPER_USERNAME) {
      return {
        isLoggedIn: true,
        username: DEVELOPER_USERNAME,
        name: DEVELOPER_NAME,
        role: 'developer',
        locked: true,
        permissions: STAFF_PERMISSIONS.map(function (item) { return item.id; }).concat(OWNER_ONLY_VIEWS),
      };
    }
    var builtin = findBuiltinStaff(username, session.staffId);
    if (builtin) {
      return {
        isLoggedIn: true,
        username: builtin.username,
        name: builtin.name,
        role: 'staff',
        staffId: builtin.id,
        locked: true,
        viewOnly: !!builtin.viewOnly,
        permissions: Array.isArray(builtin.permissions) ? builtin.permissions.slice() : [],
        sourceScope: builtin.sourceScope || session.sourceScope || '',
      };
    }
    return {
      isLoggedIn: true,
      username: username,
      name: session.name || username,
      role: 'staff',
      staffId: session.staffId || '',
      viewOnly: !!session.viewOnly,
      permissions: Array.isArray(session.permissions) ? session.permissions.slice() : [],
      sourceScope: session.sourceScope || '',
    };
  }

  function findBuiltinStaff(username, staffId) {
    var needle = String(username || '').trim().toLowerCase();
    return BUILTIN_STAFF.find(function (item) {
      if (staffId && item.id === staffId) return true;
      if (String(item.username || '').toLowerCase() === needle) return true;
      return (item.aliases || []).some(function (alias) {
        return String(alias).toLowerCase() === needle;
      });
    }) || null;
  }

  function currentSession() {
    var session = normalizeSession(getSession());
    if (!session || session.role !== 'staff') return session;
    var builtin = findBuiltinStaff(session.username, session.staffId);
    if (builtin) {
      session.username = builtin.username;
      session.name = builtin.name;
      session.staffId = builtin.id;
      session.locked = true;
      session.viewOnly = !!builtin.viewOnly;
      session.permissions = Array.isArray(builtin.permissions) ? builtin.permissions.slice() : [];
      session.sourceScope = builtin.sourceScope || session.sourceScope || '';
      return session;
    }
    if (!Array.isArray(session.permissions) || !session.permissions.length) {
      clearSession();
      return null;
    }
    return session;
  }

  function isOwner(session) {
    session = session || currentSession();
    return !!(session && (session.role === 'owner' || session.role === 'developer'));
  }

  function isViewOnly(session) {
    session = session || currentSession();
    return !!(session && session.viewOnly);
  }

  function staffSourceScopeKey(session) {
    session = session || currentSession();
    if (!session || isOwner(session)) return '';
    var key = String(session.sourceScope || '').trim();
    if (key) return key;
    var builtin = findBuiltinStaff(session.username, session.staffId);
    return builtin && builtin.sourceScope ? String(builtin.sourceScope) : '';
  }

  function rowMatchesStaffScope(row) {
    var key = staffSourceScopeKey();
    if (!key) return true;
    if (key === 'wadi-rum') {
      if (row.source === 'wadi-rum-registration' || row.source === 'wadi-rum-health' || row.source === 'feedback-wadi-rum') return true;
      var commerce = parseCommerceOrder(row);
      if (commerce && String(commerce.itemId || '') === 'wadi-rum') return true;
      return false;
    }
    return true;
  }

  function catalogForStaffScope(catalog) {
    var key = staffSourceScopeKey();
    if (!key) return catalog;
    if (key === 'wadi-rum') {
      return catalog.filter(function (item) {
        return item.id === 'wadi-rum' || item.id === 'wadi-rum-health' || item.source === 'wadi-rum-registration' || item.source === 'wadi-rum-health' || item.source === 'feedback-wadi-rum';
      });
    }
    return catalog;
  }

  function isReservedUsername(username) {
    var value = String(username || '').trim().toLowerCase();
    if (value === USERNAME || value === DEVELOPER_USERNAME) return true;
    return !!findBuiltinStaff(value);
  }

  function hasPermission(viewId, session) {
    session = session || currentSession();
    if (!session) return false;
    if (isOwner(session)) return true;
    if (OWNER_ONLY_VIEWS.indexOf(viewId) !== -1) return false;
    var perms = session.permissions || [];
    if (perms.indexOf(viewId) !== -1) return true;
    if (viewId === 'local-retreats' && perms.indexOf('retreats') !== -1) return true;
    if (viewId === 'retreats' && perms.indexOf('local-retreats') !== -1) return true;
    return false;
  }

  function allowedViews(session) {
    return VIEWS.filter(function (view) { return hasPermission(view.id, session); });
  }

  function firstAllowedPath(session) {
    var views = allowedViews(session);
    return views.length ? views[0].path : '/admin';
  }

  function applySidebarAvatar(container, imgEl, session, photoSrc, objectPosition) {
    if (!container || !imgEl) return;
    var isStaff = !!(session && session.role === 'staff');
    if (isStaff) {
      imgEl.hidden = true;
      container.classList.add('is-initials');
      container.setAttribute('data-initials', initials(session.name || session.username));
      return;
    }
    imgEl.hidden = false;
    container.classList.remove('is-initials');
    container.removeAttribute('data-initials');
    imgEl.src = photoSrc;
    imgEl.style.objectPosition = objectPosition || '50% 18%';
  }

  function applySessionChrome(session) {
    session = session || currentSession();
    var label = document.getElementById('adminSessionLabel');
    var role = document.getElementById('adminSidebarRole');
    var avatar = document.getElementById('adminSessionAvatar');
    var brandMark = document.querySelector('.admin-sidebar__mark');
    var brandImg = brandMark ? brandMark.querySelector('img') : null;
    var brandName = document.querySelector('.admin-sidebar__name');
    var isDeveloper = !!(session && session.role === 'developer');
    var isStaff = !!(session && session.role === 'staff');

    if (label) {
      label.textContent = session
        ? (isStaff ? session.name || session.username : session.username || USERNAME)
        : USERNAME;
    }
    if (role) {
      role.textContent = isDeveloper
        ? 'Web developer'
        : isStaff
          ? (session.viewOnly ? 'View only' : 'Team member')
          : 'Owner';
    }
    if (brandName) {
      brandName.textContent = isStaff
        ? (session.name || session.username)
        : isDeveloper
          ? DEVELOPER_NAME
          : OWNER_NAME;
    }
    if (avatar && avatar.parentElement) {
      applySidebarAvatar(
        avatar.parentElement,
        avatar,
        session,
        isDeveloper ? DEVELOPER_AVATAR : OWNER_AVATAR,
        isDeveloper ? '50% 28%' : '50% 18%',
      );
    }
    if (brandMark && brandImg) {
      applySidebarAvatar(
        brandMark,
        brandImg,
        session,
        isDeveloper ? DEVELOPER_AVATAR : OWNER_AVATAR,
        isDeveloper ? '50% 28%' : '50% 18%',
      );
    }
  }

  function loadCosts() {
    var defaults = { mat: 0, block: 0 };
    try {
      var stored = JSON.parse(localStorage.getItem(COSTS_KEY) || '{}');
      if (!stored || typeof stored !== 'object') return defaults;
      return {
        mat: Number(stored.mat) || 0,
        block: Number(stored.block) || 0,
      };
    } catch (_) {
      return defaults;
    }
  }

  function saveCosts(costs) {
    localStorage.setItem(COSTS_KEY, JSON.stringify({
      mat: Math.max(0, Number(costs.mat) || 0),
      block: Math.max(0, Number(costs.block) || 0),
    }));
  }

  function getPath() {
    return window.location.pathname.replace(/\/+$/, '') || '/';
  }

  function getView() {
    var path = getPath();
    var match = VIEWS.find(function (view) {
      return path === view.path;
    });
    return match ? match.id : 'overview';
  }

  function isLoginPage() {
    return getPath() === '/admin';
  }

  function isWorkspacePage() {
    return getPath().indexOf('/admin/') === 0 && !isLoginPage();
  }

  function readLegacyRequests() {
    try {
      return JSON.parse(localStorage.getItem(LEGACY_CLASS_KEY) || '[]');
    } catch (_) {
      return [];
    }
  }

  function normalizeArray(value) {
    if (Array.isArray(value)) return value;
    if (typeof value === 'string') {
      return value.split(',').map(function (item) { return item.trim(); }).filter(Boolean);
    }
    return [];
  }

  function normalizeRequest(item) {
    return {
      id: item.id || item['id'] || 'local-' + Math.random().toString(36).slice(2),
      source: String(item.source || item['source'] || ''),
      fullName: item.fullName || item['fullName'] || item['الاسم الكامل'] || '-',
      phone: item.phone || item['phone'] || item['رقم الهاتف'] || '-',
      age: item.age || item['العمر'] || '-',
      city: item.city || item['مكان السكن'] || '-',
      reason: item.reason || item['دافع الاهتمام بالريتريت'] || '-',
      expectation: item.expectation || item['التوقع من التجربة'] || '-',
      yogaExperience: item.yogaExperience || item['خبرة يوغا/تأمل'] || '-',
      healthStatus: item.healthStatus || item['حالة صحية حالية'] || '-',
      healthDetails: item.healthDetails || item['تفاصيل صحية'] || '-',
      activities: normalizeArray(item.activities || item['اهتمامات الأنشطة']),
      freeNote: item.freeNote || item['ملاحظات إضافية'] || '-',
      // Order note of the checkout mirror that the API collapsed into this request (if any).
      commerceNote: item.commerceNote || '',
      date: item.submittedAt || item.date || item['submittedAt'] || item['date'] || '-',
      status: item.status || item['status'] || 'pending',
      retreatType: item.retreatType || item['retreatType'] || '-',
      raw: item,
    };
  }

  function parseSubmittedAt(value) {
    if (!value || value === '-') return null;
    var d = new Date(value);
    return isNaN(d.getTime()) ? null : d;
  }

  function formatDisplayDate(value) {
    var d = parseSubmittedAt(value);
    if (!d) return '-';
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function relativeTime(value) {
    var d = parseSubmittedAt(value);
    if (!d) return '-';
    var diff = Date.now() - d.getTime();
    var mins = Math.floor(diff / 60000);
    if (mins < 60) return mins + 'm ago';
    var hours = Math.floor(mins / 60);
    if (hours < 48) return hours + 'h ago';
    var days = Math.floor(hours / 24);
    if (days < 14) return days + 'd ago';
    return formatDisplayDate(value);
  }

  function sourceLabel(source) {
    return SOURCE_LABELS[source] || source || 'Request';
  }

  function isPrivateSessionRow(row) {
    return String(row.source || '') === PRIVATE_SESSION_SOURCE;
  }

  function privateSessionType(row) {
    var key = String(row.yogaExperience || '').trim();
    if (PRIVATE_SESSION_LABELS[key]) return key;
    var label = String(row.retreatType || '').trim().toLowerCase();
    if (label.indexOf('bridal') !== -1 || label.indexOf('bride') !== -1) return 'bride';
    if (label.indexOf('yoga') !== -1) return 'yoga';
    if (label.indexOf('sound') !== -1) return 'sound';
    if (label.indexOf('ice') !== -1) return 'ice';
    return '';
  }

  function privateSessionLabel(row) {
    var key = privateSessionType(row);
    return PRIVATE_SESSION_LABELS[key] || row.retreatType || 'Private Session';
  }

  function parseBookingWorkflow(row) {
    var commerce = parseCommerceOrder(row);
    var bookingStatus = 'new_request';
    var paymentStatus = 'unpaid';
    var amountPaid = 0;
    var remaining = 0;
    var bookingReference = '';
    var source = 'manual';
    var roomLabel = '';
    var total = 0;
    if (commerce) {
      roomLabel = (commerce.metadata && commerce.metadata.roomLabel) || '';
      total = Number(commerce.total) || 0;
      bookingStatus = commerce.bookingStatus || bookingStatus;
      paymentStatus = commerce.paymentStatus || (commerce.paid ? 'paid' : paymentStatus);
      amountPaid = Number(commerce.amountPaid) || 0;
      remaining = Number(commerce.remainingBalance) || 0;
      bookingReference = commerce.bookingReference || '';
      source = commerce.bookingSource || 'online';
    }
    try {
      var note = row && (row.commerceNote || row.freeNote);
      if (note && note !== '-') {
        var parsed = JSON.parse(note);
        if (parsed && parsed.bookingStatus) bookingStatus = parsed.bookingStatus;
        if (parsed && parsed.paymentStatus) paymentStatus = parsed.paymentStatus;
        if (parsed && parsed.amountPaid != null) amountPaid = Number(parsed.amountPaid) || amountPaid;
        if (parsed && parsed.remainingBalance != null) remaining = Number(parsed.remainingBalance) || remaining;
        if (parsed && parsed.bookingReference) bookingReference = parsed.bookingReference;
        if (parsed && parsed.bookingSource) source = parsed.bookingSource;
      }
    } catch (err) {
      /* ignore */
    }
    if (row && row.yogaExperience === 'paid') paymentStatus = 'paid';
    if (row && row.yogaExperience === 'partial') paymentStatus = 'partially_paid';
    return {
      bookingStatus: bookingStatus,
      paymentStatus: paymentStatus,
      amountPaid: amountPaid,
      remaining: remaining,
      bookingReference: bookingReference,
      source: source,
      roomLabel: roomLabel,
      total: total,
      commerceOrderId: commerce ? commerce.commerceOrderId : '',
    };
  }

  function parseCommerceOrder(row) {
    var note = row && (row.commerceNote || row.freeNote);
    if (!note || note === '-') return null;
    try {
      var parsed = JSON.parse(note);
      if (!parsed || typeof parsed !== 'object' || !parsed.commerceOrderId) return null;
      var firstItem = parsed.items && parsed.items[0] ? parsed.items[0] : {};
      return {
        commerceOrderId: parsed.commerceOrderId,
        commerceType: parsed.commerceType || firstItem.commerceType || '',
        itemId: firstItem.itemId || '',
        title: firstItem.title || (row && row.retreatType) || 'Commerce order',
        quantity: firstItem.quantity || 1,
        unitPrice: firstItem.unitPrice || parsed.total || 0,
        currency: parsed.currency || firstItem.currency || '',
        total: parsed.total || 0,
        payment: parsed.paymentMethod || (row && row.healthStatus) || '',
        paid: parsed.paymentStatus === 'paid' || !!(row && row.yogaExperience === 'paid'),
        paymentStatus: parsed.paymentStatus || '',
        amountPaid: parsed.amountPaid,
        remainingBalance: parsed.remainingBalance,
        bookingStatus: parsed.bookingStatus || '',
        bookingReference: parsed.bookingReference || '',
        bookingSource: parsed.bookingSource || '',
        metadata: firstItem.metadata || {},
        items: parsed.items || [],
      };
    } catch (err) {
      return null;
    }
  }

  function parseShopOrder(row) {
    var commerce = parseCommerceOrder(row);
    if (commerce && commerce.commerceType === 'product') {
      var meta = commerce.metadata || {};
      return {
        commerceOrderId: commerce.commerceOrderId,
        productId: commerce.itemId || meta.productId || '',
        productName: commerce.title || (row && row.retreatType) || 'Shop order',
        color: meta.color || '',
        colorId: meta.colorId || '',
        qty: commerce.quantity || 1,
        priceUsd: commerce.unitPrice || 0,
        amountUsd: commerce.total || commerce.unitPrice || 0,
        payment: commerce.payment || (row && row.healthStatus) || '',
        paid: commerce.paid,
      };
    }

    var note = row && row.freeNote;
    if (note && note !== '-') {
      try {
        var parsed = JSON.parse(note);
        if (parsed && typeof parsed === 'object') return parsed;
      } catch (err) {
        /* ignore */
      }
    }
    return {
      productId: '',
      productName: (row && row.retreatType) || 'Shop order',
      color: '',
      qty: 1,
      priceUsd: 0,
      amountUsd: 0,
      payment: (row && row.healthStatus) || '',
      paid: !!(row && row.yogaExperience === 'paid'),
    };
  }

  function shopPayment(row) {
    return parseShopOrder(row).payment || row.healthStatus || '';
  }

  function shopMatchesProduct(row, item) {
    if (row.source !== 'shop-order') return false;
    var order = parseShopOrder(row);
    return !item || !item.id || order.productId === item.id;
  }

  function shopAmount(row) {
    var order = parseShopOrder(row);
    var qty = Number(order.qty) || 1;
    return Number(order.amountUsd) || (Number(order.priceUsd) * qty) || 0;
  }

  function shopQty(row) {
    return Number(parseShopOrder(row).qty) || 1;
  }

  function shopIsPaid(row) {
    var order = parseShopOrder(row);
    return !!(order.paid || (row && row.yogaExperience === 'paid'));
  }

  var GATEWAY_PAY_METHODS = {
    hyp: 'Gateway',
    grow: 'Gateway',
    stripe: 'Visa',
    visa: 'Visa',
    mastercard: 'Visa',
    card: 'Visa',
  };

  function rowPaymentMethod(row) {
    var commerce = parseCommerceOrder(row);
    var fromNote = commerce && commerce.payment ? String(commerce.payment).toLowerCase() : '';
    if (GATEWAY_PAY_METHODS[fromNote]) return fromNote;
    var fromHealth = String((row && row.healthStatus) || '').toLowerCase();
    if (GATEWAY_PAY_METHODS[fromHealth]) return fromHealth;
    var fromShop = String(shopPayment(row) || '').toLowerCase();
    return fromShop;
  }

  function rowWasPaid(row) {
    var workflow = parseBookingWorkflow(row);
    if (workflow.paymentStatus === 'paid' || workflow.paymentStatus === 'partially_paid') return true;
    if (row && (row.yogaExperience === 'paid' || row.yogaExperience === 'partial')) return true;
    return shopIsPaid(row);
  }

  function gatewayPayMark(row) {
    if (!rowWasPaid(row)) return '';
    var label = GATEWAY_PAY_METHODS[rowPaymentMethod(row)];
    if (!label) return '';
    return '<span class="admin-pay-mark" title="Paid via Visa or the payment gateway">' + label + '</span>';
  }

  function shopCost(row, costs) {
    var order = parseShopOrder(row);
    var unit = Number(costs[order.productId]) || 0;
    return unit * shopQty(row);
  }

  function money(value) {
    var amount = Number(value) || 0;
    return '$' + amount.toLocaleString(undefined, {
      minimumFractionDigits: amount % 1 ? 2 : 0,
      maximumFractionDigits: 2,
    });
  }

  function computeShopFinance(rows, costs) {
    costs = costs || loadCosts();
    var shopRows = rows.filter(function (row) { return SHOP_SOURCES.indexOf(row.source) !== -1; });
    var finance = {
      orders: shopRows.length,
      units: 0,
      revenue: 0,
      paidRevenue: 0,
      outstanding: 0,
      cost: 0,
      profit: 0,
      paidOrders: 0,
      byProduct: {},
      byPayment: {},
    };

    SHOP_CATALOG.forEach(function (item) {
      finance.byProduct[item.id] = {
        id: item.id,
        name: item.name,
        orders: 0,
        units: 0,
        revenue: 0,
        paid: 0,
        cost: 0,
        profit: 0,
      };
    });

    Object.keys(PAYMENT_LABELS).forEach(function (key) {
      finance.byPayment[key] = { id: key, label: PAYMENT_LABELS[key], orders: 0, revenue: 0, paid: 0 };
    });

    shopRows.forEach(function (row) {
      var order = parseShopOrder(row);
      var amount = shopAmount(row);
      var qty = shopQty(row);
      var paid = shopIsPaid(row);
      var cost = shopCost(row, costs);
      var productId = order.productId || 'other';
      var payment = order.payment || 'whatsapp';

      finance.units += qty;
      finance.revenue += amount;
      if (paid) {
        finance.paidOrders += 1;
        finance.paidRevenue += amount;
        finance.cost += cost;
      } else {
        finance.outstanding += amount;
      }

      if (!finance.byProduct[productId]) {
        finance.byProduct[productId] = {
          id: productId,
          name: order.productName || 'Other',
          orders: 0,
          units: 0,
          revenue: 0,
          paid: 0,
          cost: 0,
          profit: 0,
        };
      }
      finance.byProduct[productId].orders += 1;
      finance.byProduct[productId].units += qty;
      finance.byProduct[productId].revenue += amount;
      if (paid) {
        finance.byProduct[productId].paid += amount;
        finance.byProduct[productId].cost += cost;
      }

      if (!finance.byPayment[payment]) {
        finance.byPayment[payment] = { id: payment, label: PAYMENT_LABELS[payment] || payment, orders: 0, revenue: 0, paid: 0 };
      }
      finance.byPayment[payment].orders += 1;
      finance.byPayment[payment].revenue += amount;
      if (paid) finance.byPayment[payment].paid += amount;
    });

    finance.profit = finance.paidRevenue - finance.cost;
    Object.keys(finance.byProduct).forEach(function (id) {
      finance.byProduct[id].profit = finance.byProduct[id].paid - finance.byProduct[id].cost;
    });
    return finance;
  }

  function catalogSources(item) {
    return [item.source].concat(item.sources || []);
  }

  function matchesCatalog(row, item) {
    return catalogSources(item).indexOf(row.source) !== -1;
  }

  function placeIdForSource(source) {
    return PLACE_BY_SOURCE[source] || null;
  }

  function placeMeta(placeId) {
    return PLACE_CATALOG[placeId] || { id: placeId, name: placeId, image: '/media/home/hero.jpg' };
  }

  function normalizePhone(phone) {
    var digits = String(phone || '').replace(/\D/g, '');
    if (!digits || digits.length < 8) return '';
    if (digits.length > 9) digits = digits.slice(-9);
    return digits;
  }

  function personKey(row) {
    var phone = normalizePhone(row.phone);
    if (phone) return 'p:' + phone;
    var name = String(row.fullName || '').trim().toLowerCase();
    if (name && name !== '-') return 'n:' + name;
    return 'id:' + String(row.id);
  }

  function buildReturningPeople(rows) {
    var groups = {};
    rows.forEach(function (row) {
      var key = personKey(row);
      if (!groups[key]) {
        groups[key] = { key: key, rows: [], places: {} };
      }
      groups[key].rows.push(row);
      var place = placeIdForSource(row.source);
      if (place) groups[key].places[place] = true;
    });

    return Object.keys(groups).map(function (key) {
      var group = groups[key];
      var sorted = group.rows.slice().sort(function (a, b) {
        var da = parseSubmittedAt(a.date);
        var db = parseSubmittedAt(b.date);
        return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
      });
      var latest = sorted[0] || {};
      var placeIds = Object.keys(group.places);
      return {
        key: key,
        fullName: latest.fullName || '-',
        phone: latest.phone || '-',
        city: latest.city || '-',
        date: latest.date,
        placeIds: placeIds,
        rows: sorted,
        pending: sorted.filter(function (row) { return row.status !== 'completed'; }).length,
      };
    }).filter(function (person) {
      return person.placeIds.length >= 2;
    }).sort(function (a, b) {
      return b.placeIds.length - a.placeIds.length || b.rows.length - a.rows.length;
    });
  }

  function getFilters() {
    var params = new URLSearchParams(window.location.search);
    return {
      status: params.get('status') || 'all',
      source: params.get('source') || 'all',
      range: params.get('range') || 'all',
      tab: params.get('tab') || 'all',
      q: params.get('q') || '',
      sort: params.get('sort') || 'newest',
    };
  }

  function setFilters(next) {
    var current = getFilters();
    var merged = Object.assign({}, current, next);
    var params = new URLSearchParams();
    Object.keys(merged).forEach(function (key) {
      var val = merged[key];
      if (!val || val === 'all' || val === 'newest') return;
      params.set(key, val);
    });
    var query = params.toString();
    var url = window.location.pathname + (query ? '?' + query : '');
    window.history.replaceState({}, '', url);
  }

  function startOfDay(date) {
    var d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  var EXPERIENCE_STATUS_LABELS = {
    upcoming: 'Upcoming',
    active: 'Active',
    past: 'Past',
    'coming-soon': 'Coming soon',
    ongoing: 'Ongoing',
    open: 'Open',
  };

  function parseCatalogDate(value) {
    if (!value) return null;
    var parts = String(value).trim().split('-');
    if (parts.length !== 3) return null;
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10) - 1;
    var d = parseInt(parts[2], 10);
    if (!y || m < 0 || m > 11 || d < 1 || d > 31) return null;
    return startOfDay(new Date(y, m, d));
  }

  function getExperienceStatus(item, now) {
    now = startOfDay(now || new Date());

    if (item.schedule === 'coming-soon') {
      return { key: 'coming-soon', label: EXPERIENCE_STATUS_LABELS['coming-soon'] };
    }

    if (item.schedule === 'past') {
      return { key: 'past', label: EXPERIENCE_STATUS_LABELS.past };
    }

    if (item.schedule === 'ongoing') {
      return { key: 'ongoing', label: EXPERIENCE_STATUS_LABELS.ongoing };
    }

    var start = parseCatalogDate(item.startDate);
    var end = parseCatalogDate(item.endDate || item.startDate);

    if (item.schedule === 'open') {
      if (end && now > end) return { key: 'past', label: EXPERIENCE_STATUS_LABELS.past };
      if (start && now < start) return { key: 'upcoming', label: EXPERIENCE_STATUS_LABELS.upcoming };
      return { key: 'open', label: EXPERIENCE_STATUS_LABELS.open };
    }

    if (!start && !end) {
      var manual = String(item.status || 'draft');
      return { key: manual, label: EXPERIENCE_STATUS_LABELS[manual] || manual };
    }

    if (!start) start = end;
    if (!end) end = start;

    if (now < start) return { key: 'upcoming', label: EXPERIENCE_STATUS_LABELS.upcoming };
    if (now > end) return { key: 'past', label: EXPERIENCE_STATUS_LABELS.past };
    return { key: 'active', label: EXPERIENCE_STATUS_LABELS.active };
  }

  function withExperienceStatus(item) {
    var status = getExperienceStatus(item);
    return Object.assign({}, item, {
      liveStatus: status.key,
      liveStatusLabel: status.label,
    });
  }

  function experienceStatusClass(key) {
    if (key === 'active' || key === 'open' || key === 'ongoing') return 'active';
    if (key === 'past') return 'past';
    if (key === 'upcoming') return 'upcoming';
    return 'draft';
  }

  function renderExperienceStatusPill(statusKey, label) {
    return '<span class="status-pill status-' + experienceStatusClass(statusKey) + '">' + escapeHtml(label) + '</span>';
  }

  function renderExperienceCardStatus(statusKey, label) {
    return '<span class="admin-retreat-card__status admin-retreat-card__status--' + escapeHtml(statusKey) + '">' + escapeHtml(label) + '</span>';
  }

  function catalogCardImage(item) {
    var attrs = ' src="' + item.image + '" alt="' + escapeHtml(item.name) + '"';
    if (item.imagePosition) attrs += ' style="object-position:' + item.imagePosition + ';"';
    if (item.imageClass) attrs += ' class="' + escapeHtml(item.imageClass) + '"';
    return '<img' + attrs + '>';
  }

  function renderCatalogCard(item, count, pending, countLabel) {
    countLabel = countLabel || 'bookings';
    var enriched = withExperienceStatus(item);
    var formLink = item.formPath
      ? '<p class="admin-retreat-card__meta"><a href="' + escapeHtml(item.formPath) + '" target="_blank" rel="noopener">Open form</a></p>'
      : '';
    return '<article class="admin-retreat-card' + (item.cardClass ? ' ' + escapeHtml(item.cardClass) : '') + '"><div class="admin-retreat-card__media">' + catalogCardImage(item) + renderExperienceCardStatus(enriched.liveStatus, enriched.liveStatusLabel) + '</div><div class="admin-retreat-card__body"><h3>' + escapeHtml(item.name) + '</h3><p>' + escapeHtml(item.dates) + ' · ' + escapeHtml(item.location) + '</p><div class="admin-retreat-card__stats"><span>' + count + ' ' + countLabel + '</span><span>' + pending + ' pending</span></div>' + formLink + '</div></article>';
  }

  function findCatalogItemBySource(source) {
    var catalogs = RETREAT_CATALOG.concat(EVENT_CATALOG).concat(MEDICAL_CATALOG).concat(FEEDBACK_CATALOG);
    for (var i = 0; i < catalogs.length; i += 1) {
      var item = catalogs[i];
      if (item.source === source) return item;
      if (item.sources && item.sources.indexOf(source) !== -1) return item;
    }
    return null;
  }

  function getSourceExperienceStatus(source) {
    var item = findCatalogItemBySource(source);
    if (!item) return null;
    return getExperienceStatus(item);
  }

  function isLiveExperienceSource(source) {
    var status = getSourceExperienceStatus(source);
    if (!status) return true;
    return status.key === 'upcoming' || status.key === 'active' || status.key === 'open' || status.key === 'ongoing';
  }

  var EXPERIENCE_STATUS_ORDER = {
    upcoming: 0,
    active: 1,
    open: 2,
    ongoing: 3,
    'coming-soon': 4,
    past: 5,
    draft: 6,
  };

  function experienceSortWeight(item) {
    var status = getExperienceStatus(item);
    var rank = EXPERIENCE_STATUS_ORDER[status.key];
    if (rank === undefined) rank = 6;
    var start = parseCatalogDate(item.startDate);
    var end = parseCatalogDate(item.endDate || item.startDate);
    var dateSort;
    if (status.key === 'past' && end) {
      dateSort = -end.getTime();
    } else if (start) {
      dateSort = start.getTime();
    } else if (end) {
      dateSort = end.getTime();
    } else {
      dateSort = Number.MAX_SAFE_INTEGER;
    }
    return { rank: rank, dateSort: dateSort, name: String(item.name || '').toLowerCase() };
  }

  function sortExperienceCatalog(catalog) {
    return catalog.slice().sort(function (a, b) {
      var wa = experienceSortWeight(a);
      var wb = experienceSortWeight(b);
      if (wa.rank !== wb.rank) return wa.rank - wb.rank;
      if (wa.dateSort !== wb.dateSort) return wa.dateSort - wb.dateSort;
      return wa.name.localeCompare(wb.name);
    });
  }

  function sortedExperienceCatalog(catalog) {
    return sortExperienceCatalog(catalog).map(withExperienceStatus);
  }

  function compareRows(a, b, sortOrder) {
    var da = parseSubmittedAt(a.date);
    var db = parseSubmittedAt(b.date);
    var ta = da ? da.getTime() : 0;
    var tb = db ? db.getTime() : 0;
    if (ta !== tb) return sortOrder === 'oldest' ? ta - tb : tb - ta;
    var sa = sourceLabel(a.source).toLowerCase();
    var sb = sourceLabel(b.source).toLowerCase();
    if (sa !== sb) return sa.localeCompare(sb);
    return String(a.fullName || '').localeCompare(String(b.fullName || ''));
  }

  function dayKey(date) {
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
  }

  function inRange(dateValue, range) {
    if (range === 'all') return true;
    var d = parseSubmittedAt(dateValue);
    if (!d) return false;
    var now = startOfDay(new Date());
    var days = range === '7d' ? 7 : range === '30d' ? 30 : 0;
    if (!days) return true;
    var start = new Date(now);
    start.setDate(now.getDate() - (days - 1));
    return startOfDay(d) >= start;
  }

  function filterRows(rows, filters, view) {
    var q = String(filters.q || '').trim().toLowerCase();
    return rows.filter(function (row) {
      if (!rowMatchesStaffScope(row)) return false;
      if (view === 'medical' && MEDICAL_SOURCES.indexOf(row.source) === -1) return false;
      if (view === 'feedback' && FEEDBACK_SOURCES.indexOf(row.source) === -1) return false;
      if (view === 'local-retreats' && LOCAL_RETREAT_SOURCES.indexOf(row.source) === -1) return false;
      if (view === 'retreats' && TRIPS_RETREAT_SOURCES.indexOf(row.source) === -1) return false;
      if (view === 'events' && EVENT_SOURCES.indexOf(row.source) === -1) return false;
      if (view === 'private-sessions' && !isPrivateSessionRow(row)) return false;
      if ((view === 'shop' || view === 'orders' || view === 'sales') && SHOP_SOURCES.indexOf(row.source) === -1) return false;

      if (view === 'private-sessions') {
        if (filters.tab === 'yoga' && privateSessionType(row) !== 'yoga') return false;
        if (filters.tab === 'sound' && privateSessionType(row) !== 'sound') return false;
        if (filters.tab === 'ice' && privateSessionType(row) !== 'ice') return false;
      }

      if (filters.status !== 'all' && row.status !== filters.status) return false;
      if (filters.source !== 'all' && row.source !== filters.source) return false;
      if (!inRange(row.date, filters.range)) return false;

      if (filters.tab === 'pending' && row.status !== 'pending') return false;
      if (filters.tab === 'completed' && row.status !== 'completed') return false;
      if ((filters.tab === 'whatsapp' || filters.tab === 'cash' || filters.tab === 'stripe' || filters.tab === 'paypal') && shopPayment(row) !== filters.tab) return false;
      if (filters.tab === 'upcoming' && !isLiveExperienceSource(row.source)) return false;
      if (filters.tab === 'archive' && row.status !== 'completed' && isLiveExperienceSource(row.source)) return false;

      if (q) {
        var hay = [row.fullName, row.phone, row.city, row.reason, row.freeNote, sourceLabel(row.source), row.retreatType]
          .join(' ')
          .toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    }).sort(function (a, b) {
      return compareRows(a, b, filters.sort);
    });
  }

  async function fetchAllRequestsFromSupabase() {
    var res = await adminFetch('/api/admin/registrations', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (res.status === 401) throw new Error('Admin session expired. Sign in again.');
    if (!res.ok) throw new Error('Failed loading registration data');
    var payload = await res.json();
    var list = payload && payload.rows ? payload.rows : [];
    return (Array.isArray(list) ? list : []).map(normalizeRequest);
  }

  async function getCachedRequests(forceRefresh) {
    if (!forceRefresh && cache.rows) return cache.rows;
    if (!forceRefresh && cache.loading) return cache.loading;

    cache.loading = fetchAllRequestsFromSupabase()
      .then(function (rows) {
        var yogaInSupabase = rows.filter(function (row) {
          return CLASS_SOURCES.indexOf(String(row.source || '')) !== -1;
        });
        if (!yogaInSupabase.length) {
          cache.rows = rows.concat(readLegacyRequests().map(normalizeRequest));
        } else {
          cache.rows = rows;
        }
        cache.loading = null;
        return cache.rows;
      })
      .catch(function (err) {
        cache.loading = null;
        throw err;
      });

    return cache.loading;
  }

  function invalidateCache() {
    cache.rows = null;
    cache.loading = null;
  }

  async function updateStatusInSupabase(item, nextStatus) {
    var res = await adminFetch('/api/admin/registrations/' + encodeURIComponent(item.id), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    });
    return res.ok;
  }

  async function deleteInSupabase(item) {
    var res = await adminFetch('/api/admin/registrations/' + encodeURIComponent(item.id), {
      method: 'DELETE',
      headers: { Accept: 'application/json' },
    });
    return res.ok;
  }

  function computeStats(rows) {
    var pending = rows.filter(function (r) { return r.status !== 'completed'; }).length;
    var completed = rows.filter(function (r) { return r.status === 'completed'; }).length;
    var weekRows = rows.filter(function (r) { return inRange(r.date, '7d'); });
    var medical = rows.filter(function (r) { return MEDICAL_SOURCES.indexOf(r.source) !== -1; });
    var localRetreats = rows.filter(function (r) { return LOCAL_RETREAT_SOURCES.indexOf(r.source) !== -1; });
    var retreats = rows.filter(function (r) { return TRIPS_RETREAT_SOURCES.indexOf(r.source) !== -1; });
    var events = rows.filter(function (r) { return EVENT_SOURCES.indexOf(r.source) !== -1; });
    var privateSessions = rows.filter(function (r) { return isPrivateSessionRow(r); });
    var shop = rows.filter(function (r) { return SHOP_SOURCES.indexOf(r.source) !== -1; });
    var feedback = rows.filter(function (r) { return FEEDBACK_SOURCES.indexOf(r.source) !== -1; });
    var returning = buildReturningPeople(rows);

    var byType = {};
    rows.forEach(function (row) {
      var key = sourceLabel(row.source);
      byType[key] = (byType[key] || 0) + 1;
    });

    var activity = [];
    var today = startOfDay(new Date());
    for (var i = 6; i >= 0; i -= 1) {
      var day = new Date(today);
      day.setDate(today.getDate() - i);
      var count = rows.filter(function (row) {
        var d = parseSubmittedAt(row.date);
        return d && dayKey(startOfDay(d)) === dayKey(day);
      }).length;
      activity.push({
        label: day.toLocaleDateString(undefined, { weekday: 'short' }),
        count: count,
      });
    }

    return {
      total: rows.length,
      pending: pending,
      completed: completed,
      week: weekRows.length,
      medical: medical.length,
      medicalPending: medical.filter(function (r) { return r.status !== 'completed'; }).length,
      localRetreats: localRetreats.length,
      localRetreatsPending: localRetreats.filter(function (r) { return r.status !== 'completed'; }).length,
      retreats: retreats.length,
      retreatsPending: retreats.filter(function (r) { return r.status !== 'completed'; }).length,
      events: events.length,
      eventsPending: events.filter(function (r) { return r.status !== 'completed'; }).length,
      privateSessions: privateSessions.length,
      privateSessionsPending: privateSessions.filter(function (r) { return r.status !== 'completed'; }).length,
      shop: shop.length,
      shopPending: shop.filter(function (r) { return r.status !== 'completed'; }).length,
      shopPaid: shop.filter(function (r) { return parseShopOrder(r).paid || r.yogaExperience === 'paid'; }).length,
      feedback: feedback.length,
      feedbackPending: feedback.filter(function (r) { return r.status !== 'completed'; }).length,
      feedbackWeek: feedback.filter(function (r) { return inRange(r.date, '7d'); }).length,
      feedbackAvg: feedbackAverageRating(feedback),
      community: returning.length,
      communityPending: returning.filter(function (p) { return p.pending > 0; }).length,
      byType: byType,
      activity: activity,
    };
  }

  function greeting() {
    var hour = new Date().getHours();
    var session = currentSession();
    var first = session && session.role !== 'owner' ? String(session.name || '').trim().split(/\s+/)[0] : '';
    var base = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    return first ? base + ', ' + first : base;
  }

  function exportCsv(rows) {
    var isShop = rows.some(function (row) { return row.source === 'shop-order'; });
    var headers = isShop
      ? ['Date', 'Status', 'Product', 'Colour', 'Qty', 'Amount', 'Payment', 'Paid', 'Name', 'Phone', 'City']
      : ['Date', 'Status', 'Type', 'Name', 'Phone', 'City', 'Source'];
    var lines = [headers.join(',')];
    rows.forEach(function (row) {
      if (isShop) {
        var order = parseShopOrder(row);
        lines.push([
          formatDisplayDate(row.date),
          row.status,
          '"' + String(order.productName || row.retreatType || '').replace(/"/g, '""') + '"',
          order.color || '',
          order.qty || 1,
          order.amountUsd || order.priceUsd || '',
          PAYMENT_LABELS[order.payment] || order.payment || row.healthStatus,
          order.paid || row.yogaExperience === 'paid' ? 'yes' : 'no',
          '"' + String(row.fullName).replace(/"/g, '""') + '"',
          row.phone,
          row.city,
        ].join(','));
        return;
      }
      lines.push([
        formatDisplayDate(row.date),
        row.status,
        row.retreatType,
        '"' + String(row.fullName).replace(/"/g, '""') + '"',
        row.phone,
        row.city,
        sourceLabel(row.source),
      ].join(','));
    });
    var blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'nawal-admin-export.csv';
    link.click();
    URL.revokeObjectURL(link.href);
  }

  function statusPill(status) {
    var key = String(status || 'pending').toLowerCase();
    var cls = key === 'completed' ? 'status-completed' : 'status-pending';
    return '<span class="status-pill ' + cls + '">' + escapeHtml(status || 'pending') + '</span>';
  }

  function isMeaningful(value) {
    var text = String(value == null ? '' : value).trim();
    return text && text !== '-';
  }

  function isMedicalRow(row) {
    return MEDICAL_SOURCES.indexOf(String((row && row.source) || '')) !== -1;
  }

  function isFeedbackRow(row) {
    return FEEDBACK_SOURCES.indexOf(String((row && row.source) || '')) !== -1;
  }

  function parseFeedbackNote(note) {
    var fields = [];
    String(note || '')
      .split(/\r?\n/)
      .forEach(function (raw) {
        var line = String(raw || '').trim();
        if (!line) return;
        var idx = line.indexOf(':');
        if (idx > 0) {
          fields.push({ label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() });
          return;
        }
        fields.push({ label: '', value: line });
      });
    return fields.filter(function (item) { return isMeaningful(item.value); });
  }

  function parseOverallRatingFromNote(note) {
    var text = String(note || '');
    var match = text.match(/التقييم الإجمالي:\s*(\d)\/5/) || text.match(/Overall:\s*(\d)\/5/i);
    return match ? parseInt(match[1], 10) : null;
  }

  function feedbackAverageRating(rows) {
    var ratings = [];
    rows.forEach(function (row) {
      var value = parseOverallRatingFromNote(row.freeNote);
      if (value) ratings.push(value);
    });
    if (!ratings.length) return null;
    var sum = ratings.reduce(function (acc, n) { return acc + n; }, 0);
    return Math.round((sum / ratings.length) * 10) / 10;
  }

  function renderFeedbackAnswers(item) {
    var parsed = parseFeedbackNote(item.freeNote);
    if (!parsed.length) {
      return (
        '<div class="admin-modal-section"><p class="admin-modal-section__title">Feedback responses</p><div class="admin-modal-grid">' +
        modalField('Responses', item.freeNote && item.freeNote !== '-' ? item.freeNote : '-', true) +
        '</div></div>'
      );
    }
    var html = '<div class="admin-modal-section"><p class="admin-modal-section__title">Feedback responses</p><div class="admin-form-qa-list">';
    parsed.forEach(function (field) {
      html += '<article class="admin-form-qa">';
      if (field.label) html += '<p class="admin-form-qa__q">' + escapeHtml(field.label) + '</p>';
      html += '<p class="admin-form-qa__a">' + escapeHtml(field.value) + '</p>';
      html += '</article>';
    });
    html += '</div></div>';
    return html;
  }

  function modalField(label, value, wide, htmlValue) {
    return (
      '<div class="admin-modal-item' + (wide ? ' is-wide' : '') + '">' +
      '<strong>' + escapeHtml(label) + '</strong>' +
      '<span>' + (htmlValue || escapeHtml(value || '-')) + '</span>' +
      '</div>'
    );
  }

  function answerPill(value) {
    var text = String(value || '').trim();
    var key = text.toLowerCase();
    if (key === 'yes' || key === 'no') {
      return '<span class="admin-answer-pill admin-answer-pill--' + key + '">' + escapeHtml(text) + '</span>';
    }
    return escapeHtml(text || '-');
  }

  function parseHealthNote(note) {
    var fields = [];
    var questionMap = {};
    String(note || '')
      .split(/\r?\n/)
      .forEach(function (raw) {
        var line = String(raw || '').trim();
        if (!line) return;
        var qMatch = line.match(/^Q(\d+)\s*\((.+)\):\s*(.*)$/i);
        if (qMatch) {
          var n = qMatch[1];
          questionMap[n] = questionMap[n] || { n: n, question: '', answer: '', details: '' };
          questionMap[n].question = qMatch[2].trim();
          questionMap[n].answer = String(qMatch[3] || '').trim();
          return;
        }
        var dMatch = line.match(/^Q(\d+)\s*Details:\s*(.*)$/i);
        if (dMatch) {
          var n2 = dMatch[1];
          questionMap[n2] = questionMap[n2] || { n: n2, question: 'Question ' + n2, answer: '', details: '' };
          questionMap[n2].details = String(dMatch[2] || '').trim();
          return;
        }
        var idx = line.indexOf(':');
        if (idx > 0 && idx < 56) {
          fields.push({ label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() });
          return;
        }
        fields.push({ label: '', value: line });
      });
    var questions = Object.keys(questionMap)
      .sort(function (a, b) { return Number(a) - Number(b); })
      .map(function (key) { return questionMap[key]; });
    return { fields: fields, questions: questions };
  }

  var HEALTH_PERSONAL_LABELS = {
    ID: 1,
    'Birth Date': 1,
    Emergency: 1,
    'Emergency Contact': 1,
    'Form Date': 1,
    'Declaration Confirmed': 1,
    'Signature Mode': 1,
    'Typed Signature': 1,
  };

  function renderHealthFormAnswers(item) {
    var parsed = parseHealthNote(item.freeNote);
    var html = '';
    var personal = parsed.fields.filter(function (field) {
      return field.label && HEALTH_PERSONAL_LABELS[field.label];
    });
    var other = parsed.fields.filter(function (field) {
      return !field.label || !HEALTH_PERSONAL_LABELS[field.label];
    });

    if (personal.length) {
      html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Form details</p><div class="admin-modal-grid">';
      personal.forEach(function (field) {
        if (!isMeaningful(field.value) && field.label !== 'Declaration Confirmed') return;
        html += modalField(field.label, field.value);
      });
      html += '</div></div>';
    }

    if (parsed.questions.length) {
      html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Screening answers</p><div class="admin-form-answers">';
      parsed.questions.forEach(function (q) {
        html += '<article class="admin-form-qa">';
        html += '<p class="admin-form-qa__q">' + escapeHtml(q.n + '. ' + q.question) + '</p>';
        html += '<p class="admin-form-qa__a">' + answerPill(q.answer) + '</p>';
        if (isMeaningful(q.details)) {
          html += '<p class="admin-form-qa__details">' + escapeHtml(q.details) + '</p>';
        }
        html += '</article>';
      });
      html += '</div></div>';
    }

    if (other.length) {
      html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Health answers</p><div class="admin-form-answers">';
      other.forEach(function (field) {
        if (field.label && !isMeaningful(field.value)) return;
        html += '<article class="admin-form-qa">';
        if (field.label) html += '<p class="admin-form-qa__q">' + escapeHtml(field.label) + '</p>';
        html += '<p class="admin-form-qa__a">' + escapeHtml(field.value || '-') + '</p>';
        html += '</article>';
      });
      html += '</div></div>';
    }

    return html;
  }

  function openModal(item) {
    var modal = document.getElementById('adminModal');
    var body = document.getElementById('adminModalBody');
    var title = document.getElementById('adminModalTitle');
    if (!modal || !body) return;
    if (title) {
      title.textContent = isFeedbackRow(item)
        ? ('Feedback · ' + (item.fullName !== '-' ? item.fullName : sourceLabel(item.source)))
        : (item.fullName !== '-' ? item.fullName : 'Registration details');
    }

    var medical = isMedicalRow(item);
    var html = '';
    html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Submission</p><div class="admin-modal-grid">';
    html += modalField('Type', item.retreatType && item.retreatType !== '-' ? item.retreatType : sourceLabel(item.source));
    html += modalField('Source', sourceLabel(item.source));
    html += modalField('Submitted', formatDisplayDate(item.date));
    html += modalField('Status', item.status, false, statusPill(item.status));
    html += '</div></div>';

    var booking = parseBookingWorkflow(item);
    if (booking.commerceOrderId && item.source !== 'shop-order') {
      html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Booking &amp; payment</p><div class="admin-modal-grid">';
      html += modalField('Booking ref.', booking.bookingReference || booking.commerceOrderId);
      html += modalField('Booking status', booking.bookingStatus);
      html += modalField('Payment status', booking.paymentStatus);
      if (booking.roomLabel) html += modalField('Room', booking.roomLabel);
      if (booking.total) html += modalField('Total price', '₪' + booking.total);
      html += modalField('Amount paid', booking.amountPaid ? '₪' + booking.amountPaid : '-');
      html += modalField('Remaining', booking.remaining ? '₪' + booking.remaining : '-');
      html += modalField('Source', booking.source === 'online' ? 'Online' : 'Manual');
      html += '</div>';
      html +=
        '<div data-commerce-payment-slot="' +
        escapeHtml(booking.commerceOrderId) +
        '"><p class="admin-muted">Loading gateway payment details…</p></div>';
      if (!isViewOnly()) {
        html +=
          '<div class="admin-modal-actions" data-booking-admin="' +
          escapeHtml(booking.commerceOrderId) +
          '">' +
          '<button type="button" class="admin-btn" data-booking-action="confirm">Confirm booking</button>' +
          '<button type="button" class="admin-btn" data-booking-action="awaiting_payment">Awaiting payment</button>' +
          '<button type="button" class="admin-btn" data-booking-action="decline">Decline</button>' +
          '<button type="button" class="admin-btn admin-btn--primary" data-booking-action="offline_payment">Record offline payment</button>' +
          '</div>';
      }
    }

    if (item.source === 'shop-order') {
      var order = parseShopOrder(item);
      html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Shop order</p><div class="admin-modal-grid">';
      html += modalField('Product', order.productName || item.retreatType);
      html += modalField('Colour', order.color);
      html += modalField('Quantity', order.qty || 1);
      html += modalField('Amount', order.amountUsd ? '$' + order.amountUsd : (order.priceUsd ? '$' + order.priceUsd : '-'));
      html += modalField('Payment', PAYMENT_LABELS[order.payment] || order.payment || item.healthStatus);
      html += modalField('Paid', order.paid || item.yogaExperience === 'paid' ? 'Yes' : 'No');
      html += '</div></div>';
    }

    if (isPrivateSessionRow(item)) {
      html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Private session</p><div class="admin-modal-grid">';
      html += modalField('Experience', privateSessionLabel(item));
      html += modalField('Participants', item.age && item.age !== '-' ? item.age : '-');
      html += modalField('Message', item.freeNote && item.freeNote !== '-' ? item.freeNote : '-', true);
      html += '</div></div>';
    }

    html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Contact</p><div class="admin-modal-grid">';
    html += modalField('Full name', item.fullName);
    html += modalField('Phone', item.phone);
    if (isMeaningful(item.city)) html += modalField('City', item.city);
    if (isMeaningful(item.age)) html += modalField('Age', item.age);
    html += '</div></div>';

    if (medical) {
      if (isMeaningful(item.healthStatus) || isMeaningful(item.healthDetails)) {
        html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Summary</p><div class="admin-modal-grid">';
        if (isMeaningful(item.healthStatus)) html += modalField('Health flags', item.healthStatus);
        if (isMeaningful(item.healthDetails)) html += modalField('Health details', item.healthDetails, true);
        html += '</div></div>';
      }
      html += renderHealthFormAnswers(item);
    } else if (isFeedbackRow(item)) {
      html += renderFeedbackAnswers(item);
    } else if ((item.reason && item.reason !== '-') || (item.freeNote && item.freeNote !== '-')) {
      html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Notes</p><div class="admin-modal-grid">';
      html += modalField('Reason / notes', item.reason !== '-' ? item.reason : item.freeNote, true);
      html += '</div></div>';
    }

    if (
      !medical &&
      !isPrivateSessionRow(item) &&
      ((item.healthStatus && item.healthStatus !== '-') ||
        (item.healthDetails && item.healthDetails !== '-') ||
        (item.yogaExperience && item.yogaExperience !== '-'))
    ) {
      html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Health &amp; experience</p><div class="admin-modal-grid">';
      html += modalField('Health status', item.healthStatus);
      html += modalField('Yoga experience', item.yogaExperience);
      html += modalField('Health details', item.healthDetails, true);
      html += '</div></div>';
    }

    if (item.activities && item.activities.length) {
      html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Activities</p><div class="admin-modal-grid">';
      html += modalField('Interested in', item.activities.join(', '), true);
      html += '</div></div>';
    }

    if (medical && !isViewOnly()) {
      html += '<div class="admin-modal-actions">';
      html += '<button type="button" class="admin-btn admin-btn--primary" data-modal-toggle>' + (item.status === 'completed' ? 'Mark pending' : 'Complete') + '</button>';
      html += '</div>';
    }

    body.innerHTML = html;
    modal.hidden = false;

    if (booking.commerceOrderId) {
      loadCommercePaymentDetail(booking.commerceOrderId, body);
    }

    var bookingAdmin = body.querySelector('[data-booking-admin]');
    if (bookingAdmin) {
      var orderId = bookingAdmin.getAttribute('data-booking-admin');
      bookingAdmin.querySelectorAll('[data-booking-action]').forEach(function (btn) {
        btn.addEventListener('click', async function () {
          var action = btn.getAttribute('data-booking-action');
          var payload = { actor: sessionStorage.getItem('nawalAdminStaffName') || 'staff' };
          if (action === 'offline_payment') {
            var amount = window.prompt('Payment amount (ILS):');
            if (!amount) return;
            var method = window.prompt('Method: cash, bank_transfer, bit, manual, other', 'cash') || 'cash';
            payload = {
              action: 'record_offline_payment',
              orderId: orderId,
              amount: Number(amount),
              method: method,
              reference: window.prompt('Reference (optional):') || '',
              note: window.prompt('Internal note (optional):') || '',
              actor: payload.actor,
            };
          } else {
            var statusMap = {
              confirm: 'confirmed',
              awaiting_payment: 'awaiting_payment',
              decline: 'declined',
            };
            payload = {
              action: 'set_booking_status',
              orderId: orderId,
              bookingStatus: statusMap[action] || 'confirmed',
              actor: payload.actor,
            };
          }
          try {
            var res = await adminFetch('/api/admin/bookings', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload),
            });
            var data = await res.json().catch(function () { return {}; });
            if (!res.ok) {
              window.alert(data.error || 'Action failed');
              return;
            }
            invalidateCache();
            closeModal();
            window.alert('Saved.');
            renderCurrentView(true);
          } catch (err) {
            window.alert('Network error');
          }
        });
      });
    }

    var toggle = body.querySelector('[data-modal-toggle]');
    if (toggle) {
      toggle.addEventListener('click', async function () {
        var next = item.status === 'completed' ? 'pending' : 'completed';
        toggle.disabled = true;
        if (await updateStatusInSupabase(item, next)) {
          closeModal();
          invalidateCache();
          renderWorkspace(true);
        } else {
          toggle.disabled = false;
        }
      });
    }
  }

  function closeModal() {
    var modal = document.getElementById('adminModal');
    if (modal) modal.hidden = true;
  }

  function renderSidebar(stats) {
    var nav = document.getElementById('adminSidebarNav');
    if (!nav) return;
    var view = getView();

    var groups = [{ label: null, items: [] }];
    var groupIndex = { null: 0 };
    allowedViews().forEach(function (item) {
      var key = item.group || 'null';
      if (!(key in groupIndex)) {
        groupIndex[key] = groups.length;
        groups.push({ label: item.group, items: [] });
      }
      groups[groupIndex[key]].items.push(item);
    });

    nav.innerHTML = groups.filter(function (group) { return group.items.length; }).map(function (group) {
      var itemsHtml = group.items.map(function (item) {
        var badge = '';
        if (item.id === 'medical' && stats.medicalPending > 0) {
          badge = '<span class="admin-nav-badge">' + stats.medicalPending + '</span>';
        } else if (item.id === 'feedback' && stats.feedbackPending > 0) {
          badge = '<span class="admin-nav-badge">' + stats.feedbackPending + '</span>';
        } else if (item.id === 'local-retreats' && stats.localRetreatsPending > 0) {
          badge = '<span class="admin-nav-badge">' + stats.localRetreatsPending + '</span>';
        } else if (item.id === 'retreats' && stats.retreatsPending > 0) {
          badge = '<span class="admin-nav-badge">' + stats.retreatsPending + '</span>';
        } else if (item.id === 'events' && stats.eventsPending > 0) {
          badge = '<span class="admin-nav-badge">' + stats.eventsPending + '</span>';
        } else if (item.id === 'private-sessions' && stats.privateSessionsPending > 0) {
          badge = '<span class="admin-nav-badge">' + stats.privateSessionsPending + '</span>';
        } else if (item.id === 'community' && stats.community > 0) {
          badge = '<span class="admin-nav-badge">' + stats.community + '</span>';
        } else if ((item.id === 'orders' || item.id === 'shop' || item.id === 'sales') && stats.shopPending > 0) {
          badge = '<span class="admin-nav-badge">' + stats.shopPending + '</span>';
        }
        return (
          '<a href="' + item.path + '" class="admin-nav-link' + (view === item.id ? ' is-active' : '') + '">' +
          '<span class="admin-nav-link__icon">' + (ICONS[item.id] || '') + '</span>' +
          '<span class="admin-nav-link__label">' + escapeHtml(item.label) + '</span>' + badge + '</a>'
        );
      }).join('');
      var labelHtml = group.label ? '<p class="admin-nav-group__label">' + escapeHtml(group.label) + '</p>' : '';
      return '<div class="admin-nav-group">' + labelHtml + '<div class="admin-nav-group__items">' + itemsHtml + '</div></div>';
    }).join('');
  }

  function renderFilterBar(filters, options) {
    var html = '<div class="admin-filters" data-admin-filters>';
    var statusOptions = options.status;
    if (statusOptions !== false && (!statusOptions || statusOptions.length > 1)) {
      html += '<div class="admin-filter-group">';
      (statusOptions || ['all', 'pending', 'completed']).forEach(function (value) {
        html += '<button type="button" class="admin-filter-chip' + (filters.status === value ? ' is-active' : '') + '" data-filter="status" data-value="' + value + '">' + value + '</button>';
      });
      html += '</div>';
    }
    if (options.tabs) {
      html += '<div class="admin-filter-group">';
      options.tabs.forEach(function (tab) {
        html += '<button type="button" class="admin-filter-chip' + (filters.tab === tab.value ? ' is-active' : '') + '" data-filter="tab" data-value="' + tab.value + '">' + tab.label + '</button>';
      });
      html += '</div>';
    }
    html += '<select class="admin-select" data-filter="range">';
    ['all', '7d', '30d'].forEach(function (value) {
      html += '<option value="' + value + '"' + (filters.range === value ? ' selected' : '') + '>' + (value === 'all' ? 'All time' : 'Last ' + value.replace('d', ' days')) + '</option>';
    });
    html += '</select>';
    if (options.sources) {
      html += '<select class="admin-select" data-filter="source"><option value="all">All types</option>';
      options.sources.forEach(function (source) {
        html += '<option value="' + source + '"' + (filters.source === source ? ' selected' : '') + '>' + escapeHtml(sourceLabel(source)) + '</option>';
      });
      html += '</select>';
    }
    html += '<select class="admin-select" data-filter="sort">';
    html += '<option value="newest"' + (filters.sort === 'newest' ? ' selected' : '') + '>Newest first</option>';
    html += '<option value="oldest"' + (filters.sort === 'oldest' ? ' selected' : '') + '>Oldest first</option>';
    html += '</select>';
    html += '<input class="admin-search" type="search" placeholder="Search name, phone, notes..." value="' + escapeHtml(filters.q) + '" data-filter="q">';
    if (!options.hideExport) {
      html += '<button type="button" class="admin-btn admin-btn--ghost" data-action="export">Export CSV</button>';
    }
    html += '</div>';
    return html;
  }

  function renderEmptyState(message) {
    return (
      '<div class="admin-empty">' +
      '<div class="admin-empty__icon">' + ICONS.empty + '</div>' +
      '<p class="admin-empty__title">Nothing here yet</p>' +
      '<p class="admin-empty__hint">' + escapeHtml(message || 'No records match these filters.') + '</p>' +
      '</div>'
    );
  }

  function renderTable(rows, emptyMessage) {
    if (!rows.length) {
      return renderEmptyState(emptyMessage);
    }
    var html = '<div class="admin-table-wrap"><table class="admin-table"><thead><tr>';
    html += '<th>When</th><th>Status</th><th>Type</th><th>Person</th><th></th></tr></thead><tbody>';
    rows.forEach(function (row) {
      html += '<tr data-id="' + escapeHtml(row.id) + '">';
      html += '<td><div class="admin-table__primary">' + escapeHtml(relativeTime(row.date)) + '</div><div class="admin-table__sub">' + escapeHtml(formatDisplayDate(row.date)) + '</div></td>';
      html += '<td><span class="admin-status-cell">' + statusPill(row.status) + gatewayPayMark(row) + '</span></td>';
      html += '<td><div class="admin-table__type">';
      var placeId = placeIdForSource(row.source);
      var privateType = privateSessionType(row);
      var privateCatalog = PRIVATE_SESSION_CATALOG.find(function (item) { return item.id === privateType; });
      if (privateCatalog) {
        html += '<img class="admin-table__thumb" src="' + privateCatalog.image + '" alt="">';
      } else if (placeId) {
        html += '<img class="admin-table__thumb" src="' + placeMeta(placeId).image + '" alt="">';
      }
      var typePrimary = isPrivateSessionRow(row) ? privateSessionLabel(row) : sourceLabel(row.source);
      var typeSub = isPrivateSessionRow(row)
        ? ('Participants: ' + (row.age && row.age !== '-' ? row.age : '—'))
        : isFeedbackRow(row)
          ? (function () {
            var rating = parseOverallRatingFromNote(row.freeNote);
            return rating ? ('Overall rating: ' + rating + '/5') : (row.retreatType || '-');
          })()
          : (row.retreatType || '-');
      html += '<div><div class="admin-table__primary">' + escapeHtml(typePrimary) + '</div><div class="admin-table__sub">' + escapeHtml(typeSub) + '</div></div></div></td>';
      html += '<td><div class="admin-table__person"><span class="admin-table__avatar">' + escapeHtml(initials(row.fullName)) + '</span><div><div class="admin-table__primary">' + escapeHtml(row.fullName) + '</div><div class="admin-table__sub">' + escapeHtml(row.phone) + '</div></div></div></td>';
      html += '<td><div class="admin-row-actions">';
      html += '<button type="button" class="admin-row-btn" data-action="view">View</button>';
      if (!isViewOnly()) {
        html += '<button type="button" class="admin-row-btn" data-action="toggle">' + (row.status === 'completed' ? 'Mark pending' : 'Complete') + '</button>';
        html += '<button type="button" class="admin-row-btn admin-row-btn--danger" data-action="delete">Delete</button>';
      }
      html += '</div></td></tr>';
    });
    html += '</tbody></table></div>';
    return html;
  }

  function bindTableActions(root, allRows) {
    if (!root) return;
    var viewOnly = isViewOnly();
    root.querySelectorAll('tr[data-id]').forEach(function (tr) {
      var id = tr.getAttribute('data-id');
      var row = allRows.find(function (item) { return item.id === id; });
      if (!row) return;
      var viewBtn = tr.querySelector('[data-action="view"]');
      if (viewBtn) viewBtn.addEventListener('click', function () { openModal(row); });
      if (viewOnly) return;
      var toggleBtn = tr.querySelector('[data-action="toggle"]');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', async function () {
          var next = row.status === 'completed' ? 'pending' : 'completed';
          if (await updateStatusInSupabase(row, next)) {
            invalidateCache();
            renderWorkspace(true);
          }
        });
      }
      var deleteBtn = tr.querySelector('[data-action="delete"]');
      if (deleteBtn) {
        deleteBtn.addEventListener('click', async function () {
          if (!window.confirm('Delete this request?')) return;
          if (await deleteInSupabase(row)) {
            invalidateCache();
            renderWorkspace(true);
          }
        });
      }
    });
  }

  function bindFilters(root, rows) {
    if (!root) return;
    var container = root.querySelector('[data-admin-filters]');
    if (!container) return;

    container.querySelectorAll('[data-filter]').forEach(function (el) {
      var key = el.getAttribute('data-filter');
      var eventName = el.tagName === 'INPUT' ? 'input' : 'change';
      if (el.classList.contains('admin-filter-chip')) {
        eventName = 'click';
      }
      el.addEventListener(eventName, function () {
        var value = el.classList.contains('admin-filter-chip') ? el.getAttribute('data-value') : el.value;
        var patch = {};
        patch[key] = value;
        setFilters(patch);
        renderWorkspace(false);
      });
    });

    var exportBtn = container.querySelector('[data-action="export"]');
    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        exportCsv(filterRows(rows, getFilters(), getView()));
      });
    }
  }

  function renderOverview(root, rows, stats, filters) {
    var filteredRecent = filterRows(rows, Object.assign({}, filters, { range: '30d' }), 'overview').slice(0, 12);
    var maxType = Math.max.apply(null, Object.values(stats.byType).concat([1]));
    var maxActivity = Math.max.apply(null, stats.activity.map(function (d) { return d.count; }).concat([1]));

    var html = '<div class="admin-page-head"><div><h1>' + greeting() + '</h1><p>Statistics and what needs your attention — across retreats, classes, the shop, and medical forms.</p></div></div>';

    html += '<div class="admin-stats">';
    [
      ['Total submissions', stats.total, 'Lifetime', ICONS.overview, ''],
      ['Reviewed', stats.completed, 'Marked complete', ICONS.medical, ''],
      ['Pending review', stats.pending, 'Needs action', ICONS.events, 'is-sand'],
      ['New this week', stats.week, 'Last 7 days', ICONS.community, ''],
    ].forEach(function (item) {
      html += '<article class="admin-stat"><div class="admin-stat__top"><p class="admin-stat__label">' + item[0] + '</p><span class="admin-stat__icon ' + item[4] + '">' + item[3] + '</span></div><strong class="admin-stat__value">' + item[1] + '</strong><p class="admin-stat__meta">' + item[2] + '</p></article>';
    });
    html += '</div><div class="admin-stats">';
    [
      ['Community', stats.community, 'Returning guests across places', ICONS.community, ''],
      ['Medical forms', stats.medical, 'Health questionnaires', ICONS.medical, 'is-rust'],
      ['Events & classes', stats.events, 'Events and Haifa yoga', ICONS.events, 'is-sand'],
      ['Local retreats', stats.localRetreats, 'Programs close to home', ICONS['local-retreats'], ''],
      ['Trips', stats.retreats, 'International retreat reservations', ICONS.retreats, ''],
    ].forEach(function (item) {
      html += '<article class="admin-stat"><div class="admin-stat__top"><p class="admin-stat__label">' + item[0] + '</p><span class="admin-stat__icon ' + item[4] + '">' + item[3] + '</span></div><strong class="admin-stat__value">' + item[1] + '</strong><p class="admin-stat__meta">' + item[2] + '</p></article>';
    });
    html += '</div>';

    html += '<div class="admin-grid-2">';
    html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>By type</h2><p>Share of all submissions</p></div></div><div class="admin-bars">';
    Object.keys(stats.byType).sort(function (a, b) { return stats.byType[b] - stats.byType[a]; }).slice(0, 6).forEach(function (key) {
      var count = stats.byType[key];
      html += '<div class="admin-bar-row"><span>' + escapeHtml(key) + '</span><div class="admin-bar-track"><div class="admin-bar-fill" style="width:' + Math.round((count / maxType) * 100) + '%"></div></div><span class="admin-bar-count">' + count + '</span></div>';
    });
    html += '</div></section>';

    html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>Activity · last 7 days</h2><p>New registrations per day</p></div></div><div class="admin-chart">';
    stats.activity.forEach(function (point) {
      var height = Math.max(6, Math.round((point.count / maxActivity) * 100));
      html += '<div class="admin-chart-col"><div class="admin-chart-bar" style="height:' + height + '%"></div><span class="admin-chart-label">' + escapeHtml(point.label) + '</span></div>';
    });
    html += '</div></section></div>';

    html += '<div class="admin-grid-2">';
    html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>Experiences</h2><p>Upcoming and active first · past at the bottom</p></div></div><div class="admin-experience-list">';
    sortedExperienceCatalog(RETREAT_CATALOG.concat(EVENT_CATALOG)).forEach(function (item) {
      html += '<article class="admin-experience"><img class="admin-experience__img" src="' + item.image + '" alt="' + escapeHtml(item.name) + '"><div><p class="admin-experience__title">' + escapeHtml(item.name) + '</p><p class="admin-experience__meta">' + escapeHtml(item.dates) + ' · ' + escapeHtml(item.location) + '</p></div>' + renderExperienceStatusPill(item.liveStatus, item.liveStatusLabel) + '</article>';
    });
    html += '</div></section>';

    html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>Needs attention</h2></div></div><div class="admin-attention">';
    html += '<div class="admin-attention-item"><span>Medical forms awaiting review</span><strong>' + stats.medicalPending + '</strong></div>';
    html += '<div class="admin-attention-item"><span>Local retreat bookings pending</span><strong>' + stats.localRetreatsPending + '</strong></div>';
    html += '<div class="admin-attention-item"><span>Trip reservations pending</span><strong>' + stats.retreatsPending + '</strong></div>';
    html += '<div class="admin-attention-item"><span>Events & Haifa yoga pending</span><strong>' + stats.eventsPending + '</strong></div>';
    html += '<div class="admin-attention-item"><span>Shop orders pending</span><strong>' + stats.shopPending + '</strong></div>';
    html += '<div class="admin-attention-item"><span>Feedback awaiting review</span><strong>' + stats.feedbackPending + '</strong></div>';
    html += '<div class="admin-attention-item"><span>Returning guests</span><strong>' + stats.community + '</strong></div>';
    html += '</div></section></div>';

    html += renderFilterBar(filters, { status: ['all', 'pending', 'completed'], sources: OVERVIEW_SOURCES });
    html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>Recent activity</h2><p>Latest submissions across all channels</p></div></div>';
    html += renderTable(filteredRecent, 'No recent activity yet.');
    html += '<div class="admin-link-row"><a href="/admin/community">View returning guests →</a></div></section>';

    root.innerHTML = html;
    bindFilters(root, rows);
    bindTableActions(root, rows);
  }

  function renderExperienceBookingsPage(root, rows, stats, filters, options) {
    var filtered = filterRows(rows, filters, options.view);
    var catalog = options.catalog || [];
    var total = options.totalStat || 0;
    var pendingStat = options.pendingStat || 0;
    var html =
      '<div class="admin-page-head"><div><h1>' +
      escapeHtml(options.title) +
      '</h1><p>' +
      options.description +
      '</p></div><div class="admin-page-actions">' +
      (options.extraActions || '') +
      '<button type="button" class="admin-btn admin-btn--primary" data-action="export-all">Export filtered</button></div></div>';

    html += '<div class="admin-retreat-cards">';
    sortedExperienceCatalog(catalogForStaffScope(catalog)).forEach(function (retreat) {
      var count = rows.filter(function (row) { return row.source === retreat.source; }).length;
      var pending = rows.filter(function (row) { return row.source === retreat.source && row.status !== 'completed'; }).length;
      html += '<article class="admin-retreat-card"><div class="admin-retreat-card__media"><img src="' + retreat.image + '" alt="' + escapeHtml(retreat.name) + '">' + renderExperienceCardStatus(retreat.liveStatus, retreat.liveStatusLabel) + '</div><div class="admin-retreat-card__body"><h3>' + escapeHtml(retreat.name) + '</h3><p>' + escapeHtml(retreat.dates) + ' · ' + escapeHtml(retreat.location) + '</p><div class="admin-retreat-card__stats"><span>' + count + ' bookings</span><span>' + pending + ' pending</span></div></div></article>';
    });
    html += '</div>';

    html += '<div class="admin-stats"><article class="admin-stat"><p class="admin-stat__label">Total bookings</p><strong class="admin-stat__value">' + total + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Pending review</p><strong class="admin-stat__value">' + pendingStat + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Reviewed</p><strong class="admin-stat__value">' + (total - pendingStat) + '</strong></article></div>';

    html += '<div class="admin-progress-list">';
    sortExperienceCatalog(catalogForStaffScope(catalog)).forEach(function (retreat) {
      var count = rows.filter(function (row) { return row.source === retreat.source; }).length;
      var pct = total ? Math.round((count / total) * 100) : 0;
      html += '<div class="admin-progress-row"><span>' + escapeHtml(retreat.name) + '</span><div class="admin-progress-track"><div class="admin-progress-fill" style="width:' + pct + '%"></div></div><span>' + count + '</span></div>';
    });
    html += '</div>';

    html += renderFilterBar(filters, {
      status: ['all', 'pending', 'completed'],
      sources: options.sources,
      tabs: options.tabs,
    });
    html += renderTable(filtered, options.emptyMessage);
    root.innerHTML = html;
    bindFilters(root, rows);
    bindTableActions(root, rows);
    var exportAll = root.querySelector('[data-action="export-all"]');
    if (exportAll) exportAll.addEventListener('click', function () { exportCsv(filtered); });
  }

  function renderLocalRetreats(root, rows, stats, filters) {
    renderExperienceBookingsPage(root, rows, stats, filters, {
      view: 'local-retreats',
      title: 'Local Retreats',
      description:
        'الخلوات المحلية — programs close to home. Manage registrations for local retreats separately from international trips.',
      catalog: localRetreatCatalog(),
      sources: LOCAL_RETREAT_SOURCES,
      totalStat: stats.localRetreats,
      pendingStat: stats.localRetreatsPending,
      extraActions:
        '<a href="/local-retreats" class="admin-btn admin-btn--ghost" target="_blank" rel="noopener">Public hub</a><a href="/admin/content" class="admin-btn admin-btn--ghost">Edit page copy</a>',
      tabs: [
        { value: 'all', label: 'All local programs' },
        { value: 'upcoming', label: 'Upcoming' },
        { value: 'pending', label: 'Pending' },
        { value: 'completed', label: 'Reviewed' },
        { value: 'archive', label: 'Archive' },
      ],
      emptyMessage: 'No local retreat registrations match these filters.',
    });
  }

  function renderRetreats(root, rows, stats, filters) {
    renderExperienceBookingsPage(root, rows, stats, filters, {
      view: 'retreats',
      title: 'Trips',
      description:
        'الرحلات — international journeys (Wadi Rum, Zanzibar, Dahab, and future trips). Local programs are under Local Retreats.',
      catalog: tripsRetreatCatalog(),
      sources: TRIPS_RETREAT_SOURCES,
      totalStat: stats.retreats,
      pendingStat: stats.retreatsPending,
      extraActions:
        '<a href="/retreats" class="admin-btn admin-btn--ghost" target="_blank" rel="noopener">Public hub</a><a href="/admin/local-retreats" class="admin-btn admin-btn--ghost">Local retreats</a>',
      tabs: [
        { value: 'all', label: 'All trips' },
        { value: 'upcoming', label: 'Upcoming' },
        { value: 'pending', label: 'Pending' },
        { value: 'completed', label: 'Reviewed' },
        { value: 'archive', label: 'Archive' },
      ],
      emptyMessage: 'No trip reservations match these filters.',
    });
  }

  function renderEvents(root, rows, stats, filters) {
    var filtered = filterRows(rows, filters, 'events');
    var html = '<div class="admin-page-head"><div><h1>Events</h1><p>Every gathering on the site — day retreats, sound healing, nature days, and Haifa yoga classes.</p></div><div class="admin-page-actions"><button type="button" class="admin-btn admin-btn--primary" data-action="export-all">Export filtered</button></div></div>';

    html += '<div class="admin-retreat-cards is-events">';
    sortedExperienceCatalog(EVENT_CATALOG).forEach(function (item) {
      var count = rows.filter(function (row) { return matchesCatalog(row, item); }).length;
      var pending = rows.filter(function (row) { return matchesCatalog(row, item) && row.status !== 'completed'; }).length;
      html += '<article class="admin-retreat-card"><div class="admin-retreat-card__media"><img src="' + item.image + '" alt="' + escapeHtml(item.name) + '">' + renderExperienceCardStatus(item.liveStatus, item.liveStatusLabel) + '</div><div class="admin-retreat-card__body"><h3>' + escapeHtml(item.name) + '</h3><p>' + escapeHtml(item.dates) + ' · ' + escapeHtml(item.location) + '</p><div class="admin-retreat-card__stats"><span>' + count + ' bookings</span><span>' + pending + ' pending</span></div></div></article>';
    });
    html += '</div>';

    html += '<div class="admin-stats"><article class="admin-stat"><p class="admin-stat__label">Total bookings</p><strong class="admin-stat__value">' + stats.events + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Pending review</p><strong class="admin-stat__value">' + stats.eventsPending + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Reviewed</p><strong class="admin-stat__value">' + (stats.events - stats.eventsPending) + '</strong></article></div>';

    html += renderFilterBar(filters, {
      status: ['all', 'pending', 'completed'],
      sources: EVENT_SOURCES,
      tabs: [
        { value: 'all', label: 'All events' },
        { value: 'upcoming', label: 'Upcoming' },
        { value: 'pending', label: 'Pending' },
        { value: 'completed', label: 'Reviewed' },
        { value: 'archive', label: 'Archive' },
      ],
    });
    html += renderTable(filtered, 'No event or Haifa yoga bookings match these filters.');
    root.innerHTML = html;
    bindFilters(root, rows);
    bindTableActions(root, rows);
    var exportAll = root.querySelector('[data-action="export-all"]');
    if (exportAll) exportAll.addEventListener('click', function () { exportCsv(filtered); });
  }

  function renderPrivateSessions(root, rows, stats, filters) {
    var privateRows = rows.filter(function (row) { return isPrivateSessionRow(row); });
    var filtered = filterRows(privateRows, filters, 'private-sessions');
    var html = '<div class="admin-page-head"><div><h1>Private Sessions</h1><p>Private yoga, sound healing, and ice bath requests from the website.</p></div><div class="admin-page-actions"><button type="button" class="admin-btn admin-btn--primary" data-action="export-all">Export filtered</button></div></div>';

    html += '<div class="admin-retreat-cards is-events">';
    PRIVATE_SESSION_CATALOG.forEach(function (item) {
      var count = privateRows.filter(function (row) { return privateSessionType(row) === item.id; }).length;
      var pending = privateRows.filter(function (row) {
        return privateSessionType(row) === item.id && row.status !== 'completed';
      }).length;
      html += '<article class="admin-retreat-card"><div class="admin-retreat-card__media"><img src="' + item.image + '" alt="' + escapeHtml(item.name) + '"></div><div class="admin-retreat-card__body"><h3>' + escapeHtml(item.name) + '</h3><p>Private session · up to 10 guests</p><div class="admin-retreat-card__stats"><span>' + count + ' requests</span><span>' + pending + ' pending</span></div></div></article>';
    });
    html += '</div>';

    html += '<div class="admin-stats">';
    html += '<article class="admin-stat"><p class="admin-stat__label">Total requests</p><strong class="admin-stat__value">' + stats.privateSessions + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Pending review</p><strong class="admin-stat__value">' + stats.privateSessionsPending + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Reviewed</p><strong class="admin-stat__value">' + (stats.privateSessions - stats.privateSessionsPending) + '</strong></article>';
    html += '</div>';

    html += renderFilterBar(filters, {
      status: ['all', 'pending', 'completed'],
      tabs: [
        { value: 'all', label: 'All sessions' },
        { value: 'yoga', label: 'Private Yoga' },
        { value: 'sound', label: 'Sound Healing' },
        { value: 'ice', label: 'Ice Bath' },
        { value: 'pending', label: 'Pending' },
        { value: 'completed', label: 'Reviewed' },
      ],
    });
    html += renderTable(filtered, 'No private session requests match these filters.');
    root.innerHTML = html;
    bindFilters(root, rows);
    bindTableActions(root, rows);
    var exportAll = root.querySelector('[data-action="export-all"]');
    if (exportAll) exportAll.addEventListener('click', function () { exportCsv(filtered); });
  }

  function renderCommunity(root, rows, stats, filters) {
    var people = buildReturningPeople(rows);
    var q = String(filters.q || '').trim().toLowerCase();
    if (q) {
      people = people.filter(function (person) {
        var hay = [person.fullName, person.phone, person.city].concat(person.placeIds.map(function (id) {
          return placeMeta(id).name;
        })).join(' ').toLowerCase();
        return hay.indexOf(q) !== -1;
      });
    }
    if (filters.source && filters.source !== 'all') {
      var wantedPlace = placeIdForSource(filters.source);
      people = people.filter(function (person) {
        return wantedPlace ? person.placeIds.indexOf(wantedPlace) !== -1 : true;
      });
    }

    var html = '<div class="admin-page-head"><div><h1>Community</h1><p>Returning guests — people who came back and registered for another retreat, event, or class.</p></div></div>';

    html += '<div class="admin-stats">';
    html += '<article class="admin-stat"><p class="admin-stat__label">Returning guests</p><strong class="admin-stat__value">' + stats.community + '</strong><p class="admin-stat__meta">Two or more places</p></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Need follow-up</p><strong class="admin-stat__value">' + stats.communityPending + '</strong><p class="admin-stat__meta">With a pending request</p></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Shown now</p><strong class="admin-stat__value">' + people.length + '</strong><p class="admin-stat__meta">After search and filters</p></article>';
    html += '</div>';

    html += renderFilterBar(filters, {
      status: false,
      sources: RETREAT_SOURCES.concat(EVENT_SOURCES),
      hideExport: true,
    });

    if (!people.length) {
      html += renderEmptyState('No returning guests yet. This list fills when someone registers for a second place.');
      root.innerHTML = html;
      bindFilters(root, rows);
      return;
    }

    html += '<div class="admin-people-grid">';
    people.forEach(function (person) {
      html += '<article class="admin-person-card">';
      html += '<div class="admin-person-card__head">';
      html += '<span class="admin-person-card__avatar">' + escapeHtml(initials(person.fullName)) + '</span>';
      html += '<div><p class="admin-person-card__name">' + escapeHtml(person.fullName) + '</p><p class="admin-person-card__meta">' + escapeHtml(person.phone) + (person.city && person.city !== '-' ? ' · ' + escapeHtml(person.city) : '') + '</p></div>';
      html += '<span class="admin-person-card__count">' + person.placeIds.length + ' places</span>';
      html += '</div>';
      html += '<div class="admin-place-chips">';
      person.placeIds.forEach(function (placeId) {
        var place = placeMeta(placeId);
        html += '<span class="admin-place-chip"><img src="' + place.image + '" alt="">' + escapeHtml(place.name) + '</span>';
      });
      html += '</div>';
      html += '<div class="admin-person-card__visits">';
      person.rows.slice(0, 4).forEach(function (row) {
        html += '<div class="admin-person-visit"><strong>' + escapeHtml(sourceLabel(row.source)) + '</strong><span>' + escapeHtml(relativeTime(row.date)) + '</span></div>';
      });
      html += '</div></article>';
    });
    html += '</div>';

    var allReturningRows = [];
    people.forEach(function (person) {
      person.rows.forEach(function (row) { allReturningRows.push(row); });
    });
    allReturningRows.sort(function (a, b) { return compareRows(a, b, 'newest'); });
    html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>Their submissions</h2><p>Every request from returning guests</p></div></div>';
    html += renderTable(allReturningRows, 'No matching submissions.');
    html += '</section>';

    root.innerHTML = html;
    bindFilters(root, rows);
    bindTableActions(root, allReturningRows);
  }

  function renderMedical(root, rows, filters) {
    var filtered = filterRows(rows, filters, 'medical');
    var viewOnly = isViewOnly();
    var html = '<div class="admin-page-head"><div><h1>Medical forms</h1><p>' + (viewOnly
      ? 'View-only access — you can open medical forms, but not change or delete them.'
      : 'Health intake forms — review status, complete them, and open each answer in order.') + '</p></div></div>';
    html += '<div class="admin-retreat-cards is-medical">';
    catalogForStaffScope(MEDICAL_CATALOG).forEach(function (item) {
      var count = rows.filter(function (row) { return matchesCatalog(row, item); }).length;
      var pending = rows.filter(function (row) { return matchesCatalog(row, item) && row.status !== 'completed'; }).length;
      html += renderCatalogCard(item, count, pending, 'forms');
    });
    html += '</div>';
    html += renderFilterBar(filters, {
      status: ['all', 'pending', 'completed'],
      sources: MEDICAL_SOURCES,
      hideExport: viewOnly,
    });
    html += renderTable(filtered, 'No medical forms match these filters.');
    root.innerHTML = html;
    bindFilters(root, rows);
    bindTableActions(root, rows);
  }

  function renderFeedback(root, rows, stats, filters) {
    var filtered = filterRows(rows, filters, 'feedback');
    var feedbackRows = rows.filter(function (row) { return FEEDBACK_SOURCES.indexOf(row.source) !== -1; });
    var avgLabel = stats.feedbackAvg ? stats.feedbackAvg + '/5' : '—';
    var html = '<div class="admin-page-head"><div><h1>Feedback</h1><p>Post-experience evaluations from retreats and events — ratings, feelings, and messages from participants.</p></div><div class="admin-page-actions"><a href="/feedback" class="admin-btn admin-btn--ghost" target="_blank" rel="noopener">Feedback hub</a><a href="/admin/content" class="admin-btn admin-btn--ghost">Share links</a></div></div>';
    html += '<div class="admin-stat-row">';
    html += '<article class="admin-stat"><p class="admin-stat__label">Total responses</p><strong class="admin-stat__value">' + stats.feedback + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Last 7 days</p><strong class="admin-stat__value">' + stats.feedbackWeek + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Awaiting review</p><strong class="admin-stat__value">' + stats.feedbackPending + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Avg. overall rating</p><strong class="admin-stat__value">' + avgLabel + '</strong></article>';
    html += '</div>';
    html += '<div class="admin-retreat-cards is-feedback">';
    catalogForStaffScope(FEEDBACK_CATALOG).forEach(function (item) {
      var count = feedbackRows.filter(function (row) { return row.source === item.source; }).length;
      var pending = feedbackRows.filter(function (row) { return row.source === item.source && row.status !== 'completed'; }).length;
      var avg = feedbackAverageRating(feedbackRows.filter(function (row) { return row.source === item.source; }));
      html += '<article class="admin-retreat-card"><div class="admin-retreat-card__media">' + catalogCardImage(item) + '</div><div class="admin-retreat-card__body"><h3>' + escapeHtml(item.name) + '</h3><p>' + escapeHtml(item.dates) + ' · ' + escapeHtml(item.location) + '</p><div class="admin-retreat-card__stats"><span>' + count + ' responses</span><span>' + (avg ? avg + '/5 avg' : '—') + '</span></div><p class="admin-retreat-card__meta"><span>' + pending + ' to review</span> · <a href="' + escapeHtml(item.formPath) + '" target="_blank" rel="noopener">Open form</a></p></div></article>';
    });
    html += '</div>';
    html += renderFilterBar(filters, {
      status: ['all', 'pending', 'completed'],
      sources: FEEDBACK_SOURCES,
    });
    html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>All responses</h2><p>Open a row to read ratings and written answers. Mark complete after you have reviewed.</p></div></div>';
    html += renderTable(filtered, 'No feedback responses match these filters.');
    html += '</section>';
    root.innerHTML = html;
    bindFilters(root, rows);
    bindTableActions(root, rows);
  }

  function renderSimpleListPage(root, rows, filters, view, title, subtitle, sources, catalog) {
    var filtered = filterRows(rows, filters, view);
    var html = '<div class="admin-page-head"><div><h1>' + escapeHtml(title) + '</h1><p>' + escapeHtml(subtitle) + '</p></div></div>';
    if (catalog && catalog.length) {
      html += '<div class="admin-retreat-cards">';
      sortedExperienceCatalog(catalog).forEach(function (item) {
        var count = rows.filter(function (row) { return matchesCatalog(row, item); }).length;
        var pending = rows.filter(function (row) { return matchesCatalog(row, item) && row.status !== 'completed'; }).length;
        html += '<article class="admin-retreat-card"><div class="admin-retreat-card__media"><img src="' + item.image + '" alt="' + escapeHtml(item.name) + '">' + renderExperienceCardStatus(item.liveStatus, item.liveStatusLabel) + '</div><div class="admin-retreat-card__body"><h3>' + escapeHtml(item.name) + '</h3><p>' + escapeHtml(item.dates) + ' · ' + escapeHtml(item.location) + '</p><div class="admin-retreat-card__stats"><span>' + count + ' forms</span><span>' + pending + ' pending</span></div></div></article>';
      });
      html += '</div>';
    }
    html += renderFilterBar(filters, { status: ['all', 'pending', 'completed'], sources: sources });
    html += renderTable(filtered, 'No records match these filters.');
    root.innerHTML = html;
    bindFilters(root, rows);
    bindTableActions(root, rows);
  }

  function renderOrdersTable(rows, emptyMessage) {
    if (!rows.length) return renderEmptyState(emptyMessage);
    var html = '<div class="admin-table-wrap"><table class="admin-table"><thead><tr>';
    html += '<th>When</th><th>Fulfillment</th><th>Product</th><th>Payment</th><th>Person</th><th></th></tr></thead><tbody>';
    rows.forEach(function (row) {
      var order = parseShopOrder(row);
      var paid = order.paid || row.yogaExperience === 'paid';
      html += '<tr data-id="' + escapeHtml(row.id) + '">';
      html += '<td><div class="admin-table__primary">' + escapeHtml(relativeTime(row.date)) + '</div><div class="admin-table__sub">' + escapeHtml(formatDisplayDate(row.date)) + '</div></td>';
      html += '<td><span class="status-pill ' + (row.status === 'completed' ? 'status-completed' : 'status-pending') + '">' + escapeHtml(row.status === 'completed' ? 'fulfilled' : 'open') + '</span></td>';
      html += '<td><div class="admin-table__type">';
      html += '<img class="admin-table__thumb" src="' + placeMeta('shop').image + '" alt="">';
      html += '<div><div class="admin-table__primary">' + escapeHtml(order.productName || row.retreatType) + '</div><div class="admin-table__sub">' + escapeHtml([order.color, order.qty ? '×' + order.qty : '', order.amountUsd ? '$' + order.amountUsd : ''].filter(Boolean).join(' · ')) + '</div></div></div></td>';
      html += '<td><div class="admin-table__primary">' + escapeHtml(PAYMENT_LABELS[order.payment] || order.payment || '—') + '</div><div class="admin-table__sub admin-status-cell">' + (paid ? 'Paid' : 'Unpaid') + gatewayPayMark(row) + '</div></td>';
      html += '<td><div class="admin-table__person"><span class="admin-table__avatar">' + escapeHtml(initials(row.fullName)) + '</span><div><div class="admin-table__primary">' + escapeHtml(row.fullName) + '</div><div class="admin-table__sub">' + escapeHtml(row.phone) + '</div></div></div></td>';
      html += '<td><div class="admin-row-actions">';
      html += '<button type="button" class="admin-row-btn" data-action="view">View</button>';
      html += '<button type="button" class="admin-row-btn" data-action="toggle">' + (row.status === 'completed' ? 'Mark open' : 'Fulfill') + '</button>';
      html += '<button type="button" class="admin-row-btn admin-row-btn--danger" data-action="delete">Delete</button>';
      html += '</div></td></tr>';
    });
    html += '</tbody></table></div>';
    return html;
  }

  function renderShop(root, rows, stats, filters) {
    var filtered = filterRows(rows, filters, 'shop');
    var html = '<div class="admin-page-head"><div><h1>Shop</h1><p>The Nawal edit — mats, blocks, and every order coming in from the store.</p></div><div class="admin-page-actions">';
    if (hasPermission('sales')) html += '<a href="/admin/sales" class="admin-btn admin-btn--ghost">Sales &amp; profit</a>';
    html += '<a href="/shop" class="admin-btn admin-btn--ghost" target="_blank" rel="noopener">Open shop</a><button type="button" class="admin-btn admin-btn--primary" data-action="export-all">Export orders</button></div></div>';

    html += '<div class="admin-retreat-cards">';
    SHOP_CATALOG.forEach(function (item) {
      var count = rows.filter(function (row) { return shopMatchesProduct(row, item); }).length;
      var pending = rows.filter(function (row) { return shopMatchesProduct(row, item) && row.status !== 'completed'; }).length;
      html += renderCatalogCard(item, count, pending, 'orders');
    });
    html += '</div>';

    var finance = computeShopFinance(rows);
    html += '<div class="admin-stats"><article class="admin-stat"><p class="admin-stat__label">Total orders</p><strong class="admin-stat__value">' + stats.shop + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Open</p><strong class="admin-stat__value">' + stats.shopPending + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Paid</p><strong class="admin-stat__value">' + stats.shopPaid + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Paid income</p><strong class="admin-stat__value">' + money(finance.paidRevenue) + '</strong></article></div>';

    html += renderFilterBar(filters, {
      status: ['all', 'pending', 'completed'],
      tabs: [
        { value: 'all', label: 'All orders' },
        { value: 'pending', label: 'Open' },
        { value: 'whatsapp', label: 'WhatsApp' },
        { value: 'cash', label: 'Cash' },
        { value: 'stripe', label: 'Visa · Mastercard' },
        { value: 'paypal', label: 'PayPal' },
      ],
    });
    html += renderOrdersTable(filtered, 'No shop orders yet.');
    root.innerHTML = html;
    bindFilters(root, rows);
    bindTableActions(root, rows);
    var exportAll = root.querySelector('[data-action="export-all"]');
    if (exportAll) exportAll.addEventListener('click', function () { exportCsv(filtered); });
  }

  function renderOrders(root, rows, stats, filters) {
    var filtered = filterRows(rows, filters, 'orders');
    var html = '<div class="admin-page-head"><div><h1>Orders</h1><p>WhatsApp, cash on delivery, and Stripe card payments from the shop.</p></div><div class="admin-page-actions"><button type="button" class="admin-btn admin-btn--primary" data-action="export-all">Export filtered</button></div></div>';

    html += '<div class="admin-stats"><article class="admin-stat"><p class="admin-stat__label">All orders</p><strong class="admin-stat__value">' + stats.shop + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Open</p><strong class="admin-stat__value">' + stats.shopPending + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Paid</p><strong class="admin-stat__value">' + stats.shopPaid + '</strong></article>';
    html += '<article class="admin-stat"><p class="admin-stat__label">Fulfilled</p><strong class="admin-stat__value">' + (stats.shop - stats.shopPending) + '</strong></article></div>';

    html += renderFilterBar(filters, {
      status: ['all', 'pending', 'completed'],
      tabs: [
        { value: 'all', label: 'All' },
        { value: 'pending', label: 'Open' },
        { value: 'completed', label: 'Fulfilled' },
        { value: 'whatsapp', label: 'WhatsApp' },
        { value: 'cash', label: 'Cash on delivery' },
        { value: 'stripe', label: 'Visa · Mastercard' },
        { value: 'paypal', label: 'PayPal' },
      ],
    });
    html += renderOrdersTable(filtered, 'No orders match these filters.');
    root.innerHTML = html;
    bindFilters(root, rows);
    bindTableActions(root, rows);
    var exportAll = root.querySelector('[data-action="export-all"]');
    if (exportAll) exportAll.addEventListener('click', function () { exportCsv(filtered); });
  }

  function renderContent(root) {
    var session = currentSession();
    var canWrite = isOwner(session) && !isViewOnly(session);
    root.innerHTML =
      '<div class="admin-page-head"><div><h1>Content</h1><p>Program inventory, booking visibility, and editable retreat copy.</p></div><div class="admin-page-actions"><a href="/local-retreats" class="admin-btn admin-btn--ghost" target="_blank" rel="noopener">Local retreats</a><a href="/retreats" class="admin-btn admin-btn--ghost" target="_blank" rel="noopener">Trips hub</a><a href="/feedback" class="admin-btn admin-btn--primary" target="_blank" rel="noopener">Feedback hub</a></div></div>' +
      '<p class="admin-muted" id="contentLoadStatus">Loading program registry…</p>' +
      '<section class="admin-panel" id="contentProgramsPanel" hidden><div class="admin-panel__head"><h2>Public programs</h2></div><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Section</th><th>Program</th><th>Public</th><th>Bookings</th><th>Status</th></tr></thead><tbody id="contentProgramsBody"></tbody></table></div></section>' +
      '<section class="admin-panel" id="contentCatalogPanel" hidden><div class="admin-panel__head"><h2>Registration open / closed</h2><p class="admin-muted">Overrides save to <code>content/admin/catalog-overrides.json</code>. Code defaults stay in the commerce catalog.</p></div><div id="contentCatalogRows"></div></section>' +
      '<section class="admin-panel" id="contentStrPanel" hidden><div class="admin-panel__head"><h2>A Space to Return — page copy</h2><p class="admin-muted">Bilingual JSON served from <code>content/local-retreats/space-to-return/</code>. Prices and deposit flow remain in the commerce catalog.</p></div>' +
      (canWrite
        ? '<div class="admin-page-actions" style="margin-bottom:12px"><button type="button" class="admin-btn admin-btn--primary" id="contentStrSave">Save copy</button><span class="admin-muted" id="contentStrSaveStatus"></span></div>'
        : '<p class="admin-muted">View only — owner or developer account required to save.</p>') +
      '<div class="admin-settings-grid"><div><label class="admin-label" for="contentStrEn">English (content.en.json)</label><textarea id="contentStrEn" class="admin-textarea" rows="14" spellcheck="false"' +
      (canWrite ? '' : ' readonly') +
      '></textarea></div><div><label class="admin-label" for="contentStrAr">Arabic (content.ar.json)</label><textarea id="contentStrAr" class="admin-textarea" rows="14" spellcheck="false" dir="rtl"' +
      (canWrite ? '' : ' readonly') +
      '></textarea></div></div></section>' +
      '<section class="admin-panel" id="contentNyfPanel" hidden><div class="admin-panel__head"><h2>Features of a New Year — page copy</h2><p class="admin-muted">Bilingual JSON served from <code>content/local-retreats/new-year-features/</code>. Full-day price (595 ₪) and Hyp checkout remain in the commerce catalog.</p></div>' +
      (canWrite
        ? '<div class="admin-page-actions" style="margin-bottom:12px"><button type="button" class="admin-btn admin-btn--primary" id="contentNyfSave">Save copy</button><span class="admin-muted" id="contentNyfSaveStatus"></span></div>'
        : '<p class="admin-muted">View only — owner or developer account required to save.</p>') +
      '<div class="admin-settings-grid"><div><label class="admin-label" for="contentNyfEn">English (content.en.json)</label><textarea id="contentNyfEn" class="admin-textarea" rows="14" spellcheck="false"' +
      (canWrite ? '' : ' readonly') +
      '></textarea></div><div><label class="admin-label" for="contentNyfAr">Arabic (content.ar.json)</label><textarea id="contentNyfAr" class="admin-textarea" rows="14" spellcheck="false" dir="rtl"' +
      (canWrite ? '' : ' readonly') +
      '></textarea></div></div></section>' +
      '<div class="admin-settings-grid" style="margin-top:16px"><article class="admin-settings-card"><h3>' +
      ICONS.content +
      ' Feedback pages</h3><p>Post-experience links — responses in <a href="/admin/feedback">Feedback</a>.</p><p style="margin-top:10px"><a href="/feedback">/feedback</a></p></article><article class="admin-settings-card"><h3>Still code-managed</h3><p>Retreats hub teasers (2027), yoga pages, private session cards, homepage, and media paths are edited in the repo — not in this UI yet.</p></article></div>';

    var statusEl = root.querySelector('#contentLoadStatus');
    var programsPanel = root.querySelector('#contentProgramsPanel');
    var programsBody = root.querySelector('#contentProgramsBody');
    var catalogPanel = root.querySelector('#contentCatalogPanel');
    var catalogRows = root.querySelector('#contentCatalogRows');
    var strPanel = root.querySelector('#contentStrPanel');
    var nyfPanel = root.querySelector('#contentNyfPanel');

    function integrationLabel(integration) {
      if (integration === 'full') return 'Fully integrated';
      if (integration === 'partial') return 'Partially integrated';
      if (integration === 'broken') return 'Broken / not functional';
      return integration || '—';
    }

    adminFetch('/api/admin/content/programs')
      .then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok, data: data };
        });
      })
      .then(function (result) {
        if (!result.ok || !result.data || !result.data.programs) {
          if (statusEl) statusEl.textContent = 'Could not load program registry.';
          return;
        }
        if (statusEl) statusEl.textContent = '';
        if (programsPanel) programsPanel.hidden = false;
        result.data.programs.forEach(function (program) {
          var tr = document.createElement('tr');
          var section = program.sectionLabel ? program.sectionLabel.en : program.section;
          var title = program.title ? program.title.en : program.id;
          var bookings = program.capabilities && program.capabilities.bookings
            ? program.admin && program.admin.bookingsView
              ? '<a href="' + program.admin.bookingsView + '">' + program.admin.bookingsView + '</a>'
              : 'Yes'
            : '—';
          tr.innerHTML =
            '<td>' +
            escapeHtml(section) +
            '</td><td><strong>' +
            escapeHtml(title) +
            '</strong><br><span class="admin-muted">' +
            escapeHtml(program.id) +
            '</span></td><td><a href="' +
            escapeHtml(program.publicPath) +
            '" target="_blank" rel="noopener">' +
            escapeHtml(program.publicPath) +
            '</a></td><td>' +
            bookings +
            '</td><td>' +
            escapeHtml(integrationLabel(program.integration)) +
            (program.bookingStatus ? ' · booking: ' + escapeHtml(program.bookingStatus) : '') +
            '</td>';
          programsBody.appendChild(tr);
        });
      })
      .catch(function () {
        if (statusEl) statusEl.textContent = 'Could not load program registry.';
      });

    adminFetch('/api/admin/content/catalog-overrides')
      .then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok, data: data };
        });
      })
      .then(function (result) {
        if (!result.ok || !result.data) return;
        if (catalogPanel) catalogPanel.hidden = false;
        var allowed = result.data.allowedBookingStatuses || ['open', 'closed', 'sold_out'];
        function renderGroup(label, type, items) {
          if (!items || !items.length) return;
          var block = document.createElement('div');
          block.innerHTML = '<h3 style="margin:12px 0 8px">' + escapeHtml(label) + '</h3>';
          items.forEach(function (item) {
            var row = document.createElement('div');
            row.className = 'admin-progress-row';
            row.style.marginBottom = '8px';
            var title = item.title && item.title.en ? item.title.en : item.id;
            var select = document.createElement('select');
            select.className = 'admin-select';
            select.dataset.commerceType = type;
            select.dataset.catalogId = item.id;
            allowed.forEach(function (status) {
              var opt = document.createElement('option');
              opt.value = status;
              opt.textContent = status + (item.codeDefault === status && !item.override ? ' (code default)' : '');
              if (item.bookingStatus === status) opt.selected = true;
              select.appendChild(opt);
            });
            if (!canWrite) select.disabled = true;
            row.innerHTML = '<span style="min-width:220px">' + escapeHtml(title) + '</span>';
            row.appendChild(select);
            if (item.override) {
              var note = document.createElement('span');
              note.className = 'admin-muted';
              note.textContent = ' override active';
              row.appendChild(note);
            }
            block.appendChild(row);
          });
          catalogRows.appendChild(block);
        }
        var tripRetreats = (result.data.retreats || []).filter(function (item) {
          return LOCAL_RETREAT_IDS.indexOf(item.id) === -1;
        });
        var localRetreatItems = (result.data.retreats || []).filter(function (item) {
          return LOCAL_RETREAT_IDS.indexOf(item.id) !== -1;
        });
        renderGroup('Local retreats', 'retreat', localRetreatItems);
        renderGroup('Trips (international)', 'retreat', tripRetreats);
        renderGroup('Events (legacy)', 'event', result.data.events);

        catalogRows.querySelectorAll('select[data-catalog-id]').forEach(function (select) {
          select.addEventListener('change', function () {
            if (!canWrite) return;
            adminFetch('/api/admin/content/catalog-overrides', {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                commerceType: select.dataset.commerceType,
                id: select.dataset.catalogId,
                bookingStatus: select.value,
              }),
            })
              .then(function (res) {
                return res.json();
              })
              .then(function (data) {
                if (!data.ok) alert(data.error || 'Could not update booking status.');
              })
              .catch(function () {
                alert('Could not update booking status.');
              });
          });
        });
      })
      .catch(function () {});

    adminFetch('/api/admin/content/local-retreats/space-to-return')
      .then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok, data: data };
        });
      })
      .then(function (result) {
        if (!result.ok || !result.data || !result.data.content) return;
        if (strPanel) strPanel.hidden = false;
        var enEl = root.querySelector('#contentStrEn');
        var arEl = root.querySelector('#contentStrAr');
        if (enEl) enEl.value = JSON.stringify(result.data.content.en, null, 2);
        if (arEl) arEl.value = JSON.stringify(result.data.content.ar, null, 2);
        var saveBtn = root.querySelector('#contentStrSave');
        if (saveBtn) {
          saveBtn.addEventListener('click', function () {
            var saveStatus = root.querySelector('#contentStrSaveStatus');
            var enJson;
            var arJson;
            try {
              enJson = JSON.parse(enEl.value);
              arJson = JSON.parse(arEl.value);
            } catch (e) {
              alert('Invalid JSON: ' + (e.message || e));
              return;
            }
            saveBtn.disabled = true;
            if (saveStatus) saveStatus.textContent = 'Saving…';
            adminFetch('/api/admin/content/local-retreats/space-to-return', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ en: enJson, ar: arJson }),
            })
              .then(function (res) {
                return res.json().then(function (data) {
                  return { ok: res.ok, data: data };
                });
              })
              .then(function (payload) {
                saveBtn.disabled = false;
                if (!payload.ok) {
                  if (saveStatus) saveStatus.textContent = '';
                  alert((payload.data && payload.data.error) || 'Save failed.');
                  return;
                }
                if (saveStatus) saveStatus.textContent = payload.data.ready ? 'Saved — page ready.' : 'Saved — validation warning.';
              })
              .catch(function () {
                saveBtn.disabled = false;
                if (saveStatus) saveStatus.textContent = '';
                alert('Save failed.');
              });
          });
        }
      })
      .catch(function () {});

    adminFetch('/api/admin/content/local-retreats/new-year-features')
      .then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok, data: data };
        });
      })
      .then(function (result) {
        if (!result.ok || !result.data || !result.data.content) return;
        if (nyfPanel) nyfPanel.hidden = false;
        var enEl = root.querySelector('#contentNyfEn');
        var arEl = root.querySelector('#contentNyfAr');
        if (enEl) enEl.value = JSON.stringify(result.data.content.en, null, 2);
        if (arEl) arEl.value = JSON.stringify(result.data.content.ar, null, 2);
        var saveBtn = root.querySelector('#contentNyfSave');
        if (saveBtn) {
          saveBtn.addEventListener('click', function () {
            var saveStatus = root.querySelector('#contentNyfSaveStatus');
            var enJson;
            var arJson;
            try {
              enJson = JSON.parse(enEl.value);
              arJson = JSON.parse(arEl.value);
            } catch (e) {
              alert('Invalid JSON: ' + (e.message || e));
              return;
            }
            saveBtn.disabled = true;
            if (saveStatus) saveStatus.textContent = 'Saving…';
            adminFetch('/api/admin/content/local-retreats/new-year-features', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ en: enJson, ar: arJson }),
            })
              .then(function (res) {
                return res.json().then(function (data) {
                  return { ok: res.ok, data: data };
                });
              })
              .then(function (payload) {
                saveBtn.disabled = false;
                if (!payload.ok) {
                  if (saveStatus) saveStatus.textContent = '';
                  alert((payload.data && payload.data.error) || 'Save failed.');
                  return;
                }
                if (saveStatus) {
                  saveStatus.textContent = payload.data.ready
                    ? 'Saved — page ready.'
                    : 'Saved — validation warning.';
                }
              })
              .catch(function () {
                saveBtn.disabled = false;
                if (saveStatus) saveStatus.textContent = '';
                alert('Save failed.');
              });
          });
        }
      })
      .catch(function () {});
  }

  function permissionLabel(id) {
    var found = STAFF_PERMISSIONS.find(function (item) { return item.id === id; });
    return found ? found.label : id;
  }

  function renderStaff(root) {
    var session = currentSession();
    if (!isOwner(session)) {
      root.innerHTML = renderEmptyState('Only the owner or web developer can view team access settings.');
      return;
    }

    var html = '<div class="admin-page-head"><div><h1>Team</h1><p>Sign-in accounts are configured on the server — not in this browser.</p></div></div>';
    html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>Server configuration</h2></div></div>';
    html += '<p class="admin-muted">Set <code>ADMIN_OWNER_PASSWORD</code>, optional <code>ADMIN_DEVELOPER_PASSWORD</code>, and team members in <code>ADMIN_TEAM_ACCOUNTS</code> (JSON: <code>username</code>, <code>password</code>, <code>name</code>, <code>permissions</code> as workspace view ids, optional <code>sourceScope</code> e.g. <code>wadi-rum</code>).</p>';
    html += '<p class="admin-muted">Built-in staff (e.g. Shatha / <code>shada</code>, Salma / <code>salma</code> for Wadi Rum) still need a password entry in <code>ADMIN_TEAM_ACCOUNTS</code>. Rotate any credentials that were ever shipped in client JavaScript, then bump <code>ADMIN_AUTH_EPOCH</code> to sign everyone out.</p>';
    html += '<p class="admin-muted" dir="rtl">حسابات الفريق تُضبط في متغيرات البيئة على السيرفر فقط.</p></section>';
    html += '<div class="admin-staff-layout"><section class="admin-staff-list">';
    html += '<article class="admin-staff-card is-owner">';
    html += '<div class="admin-staff-card__head"><span class="admin-staff-card__avatar admin-staff-card__avatar--photo admin-staff-card__avatar--owner"><img src="' + OWNER_AVATAR + '" alt="" width="40" height="40"></span><div><p class="admin-staff-card__name">' + escapeHtml(OWNER_NAME) + '</p><p class="admin-staff-card__meta">nawal · owner</p></div><span class="admin-staff-card__badge">Full access</span></div></article>';
    html += '<article class="admin-staff-card is-owner is-locked">';
    html += '<div class="admin-staff-card__head"><span class="admin-staff-card__avatar admin-staff-card__avatar--photo"><img src="' + DEVELOPER_AVATAR + '" alt="" width="40" height="40"></span><div><p class="admin-staff-card__name">' + escapeHtml(DEVELOPER_NAME) + '</p><p class="admin-staff-card__meta">mohammad · developer</p></div><span class="admin-staff-card__badge">Full access</span></div></article>';
    BUILTIN_STAFF.forEach(function (member) {
      var perms = Array.isArray(member.permissions) ? member.permissions : [];
      html += '<article class="admin-staff-card is-locked">';
      html += '<div class="admin-staff-card__head"><span class="admin-staff-card__avatar">' + escapeHtml(initials(member.name)) + '</span><div><p class="admin-staff-card__name">' + escapeHtml(member.name) + '</p><p class="admin-staff-card__meta">' + escapeHtml(member.username) + '</p></div></div>';
      html += '<div class="admin-staff-card__perms">';
      perms.forEach(function (perm) {
        html += '<span class="admin-place-chip">' + escapeHtml(permissionLabel(perm)) + '</span>';
      });
      html += '</div></article>';
    });
    html += '</section></div>';
    root.innerHTML = html;
  }

  function renderSales(root, rows, filters) {
    var costs = loadCosts();
    var filtered = filterRows(rows, filters, 'sales');
    var finance = computeShopFinance(filtered, costs);
    var products = Object.keys(finance.byProduct).map(function (id) { return finance.byProduct[id]; });
    var payments = Object.keys(finance.byPayment).map(function (id) { return finance.byPayment[id]; });
    var maxProduct = Math.max.apply(null, products.map(function (item) { return item.paid; }).concat([1]));
    var maxPayment = Math.max.apply(null, payments.map(function (item) { return item.paid; }).concat([1]));

    var activity = [];
    var today = startOfDay(new Date());
    var maxActivity = 1;
    for (var i = 6; i >= 0; i -= 1) {
      var day = new Date(today);
      day.setDate(today.getDate() - i);
      var dayRows = filtered.filter(function (row) {
        var d = parseSubmittedAt(row.date);
        return d && dayKey(startOfDay(d)) === dayKey(day);
      });
      var amount = dayRows.reduce(function (sum, row) { return sum + shopAmount(row); }, 0);
      if (amount > maxActivity) maxActivity = amount;
      activity.push({
        label: day.toLocaleDateString(undefined, { weekday: 'short' }),
        amount: amount,
      });
    }

    var html = '<div class="admin-page-head"><div><h1>Sales &amp; profit</h1><p>Shop revenue, paid income, outstanding orders, and profit after the unit cost you set for each product.</p></div><div class="admin-page-actions"><button type="button" class="admin-btn admin-btn--primary" data-action="export-sales">Export sales</button></div></div>';

    html += renderFilterBar(filters, {
      status: false,
      hideExport: true,
      tabs: [
        { value: 'all', label: 'All orders' },
        { value: 'whatsapp', label: 'WhatsApp' },
        { value: 'cash', label: 'Cash' },
        { value: 'stripe', label: 'Visa · Mastercard' },
        { value: 'paypal', label: 'PayPal' },
      ],
    });

    html += '<div class="admin-stats">';
    [
      ['Sales', money(finance.revenue), finance.orders + ' orders · ' + finance.units + ' items', ICONS.shop, ''],
      ['Paid income', money(finance.paidRevenue), finance.paidOrders + ' paid', ICONS.sales, ''],
      ['Outstanding', money(finance.outstanding), (finance.orders - finance.paidOrders) + ' unpaid', ICONS.orders, 'is-sand'],
      ['Profit', money(finance.profit), finance.cost ? 'After $' + finance.cost + ' cost' : 'Set unit cost below', ICONS.staff, finance.profit < 0 ? 'is-rust' : ''],
    ].forEach(function (item) {
      html += '<article class="admin-stat"><div class="admin-stat__top"><p class="admin-stat__label">' + item[0] + '</p><span class="admin-stat__icon ' + item[4] + '">' + item[3] + '</span></div><strong class="admin-stat__value">' + item[1] + '</strong><p class="admin-stat__meta">' + item[2] + '</p></article>';
    });
    html += '</div>';

    html += '<div class="admin-grid-2">';
    html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>By product</h2><p>Paid income from mats and blocks</p></div></div><div class="admin-bars">';
    products.forEach(function (item) {
      html += '<div class="admin-bar-row"><span>' + escapeHtml(item.name) + '</span><div class="admin-bar-track"><div class="admin-bar-fill" style="width:' + Math.round((item.paid / maxProduct) * 100) + '%"></div></div><span class="admin-bar-count">' + money(item.paid) + '</span></div>';
    });
    html += '</div></section>';

    html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>By payment</h2><p>Paid income by method</p></div></div><div class="admin-bars">';
    payments.forEach(function (item) {
      html += '<div class="admin-bar-row"><span>' + escapeHtml(item.label) + '</span><div class="admin-bar-track"><div class="admin-bar-fill" style="width:' + Math.round((item.paid / maxPayment) * 100) + '%"></div></div><span class="admin-bar-count">' + money(item.paid) + '</span></div>';
    });
    html += '</div></section></div>';

    html += '<div class="admin-grid-2">';
    html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>Sales · last 7 days</h2><p>Order value placed each day</p></div></div><div class="admin-chart">';
    activity.forEach(function (point) {
      var height = Math.max(6, Math.round((point.amount / maxActivity) * 100));
      html += '<div class="admin-chart-col"><div class="admin-chart-bar" style="height:' + height + '%"></div><span class="admin-chart-label">' + escapeHtml(point.label) + '</span><span class="admin-chart-value">' + (point.amount ? money(point.amount) : '–') + '</span></div>';
    });
    html += '</div></section>';

    html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>Unit cost</h2><p>Used only to calculate profit. Sales stay the same.</p></div></div>';
    if (isOwner()) {
      html += '<form id="shopCostForm" class="admin-cost-form">';
      html += '<label>Yoga Mat cost ($)<input name="mat" type="number" min="0" step="0.01" value="' + escapeHtml(costs.mat) + '"></label>';
      html += '<label>Yoga Block cost ($)<input name="block" type="number" min="0" step="0.01" value="' + escapeHtml(costs.block) + '"></label>';
      html += '<button type="submit" class="admin-btn admin-btn--primary">Update costs</button>';
      html += '</form>';
    }
    html += '<div class="admin-cost-breakdown">';
    products.forEach(function (item) {
      html += '<div class="admin-attention-item"><span>' + escapeHtml(item.name) + ' · ' + item.units + ' sold</span><strong>' + money(item.profit) + '</strong></div>';
    });
    html += '</div></section></div>';

    html += renderOrdersTable(filtered, 'No shop sales in this period.');
    root.innerHTML = html;
    bindFilters(root, rows);
    bindTableActions(root, rows);

    var exportBtn = root.querySelector('[data-action="export-sales"]');
    if (exportBtn) exportBtn.addEventListener('click', function () { exportCsv(filtered); });

    var costForm = document.getElementById('shopCostForm');
    if (costForm) {
      costForm.addEventListener('submit', function (event) {
        event.preventDefault();
        saveCosts({ mat: costForm.mat.value, block: costForm.block.value });
        renderSales(root, rows, getFilters());
      });
    }
  }

  var FORM_ANALYTICS_LABELS = {
    'wadi-rum-registration': 'Wadi Rum registration',
    'wadi-rum-health': 'Wadi Rum health form',
    'sound-healing-registration': 'Sound Healing booking',
    'ice-bath-registration': 'Ice Bath day retreat booking',
    'ice-bath-health': 'Ice Bath health form',
    'dahab-retreat-reserve': 'Dahab retreat booking',
    'morocco-registration': 'Morocco 2027 registration',
    'dubai-registration': 'SHE AWAKENS · Dubai registration',
    'zanzibar-retreat-reserve': 'Zanzibar retreat booking',
    'mountain-voice-registration': "Nawal's Care form",
    'yoga-class-registration': 'Haifa Yoga booking',
    'yoga-class-request': 'Haifa Yoga request',
    'nature-chocolate-registration': 'Nature & Chocolate booking',
    'private-sessions-page': 'Private sessions request',
    'private-sessions': 'Private sessions request',
    'feedback-dahab': 'Feedback · Dahab',
    'feedback-wadi-rum': 'Feedback · Wadi Rum',
    'feedback-zanzibar': 'Feedback · Zanzibar',
    'feedback-sound-healing': 'Feedback · Sound Healing',
    'feedback-nature-chocolate': 'Feedback · Nature & Chocolate',
    'feedback-ice': 'Feedback · Ice Bath',
    feedback: 'Feedback form',
  };

  function loadCommercePaymentDetail(orderId, body) {
    var slot = body.querySelector('[data-commerce-payment-slot="' + orderId + '"]');
    if (!slot) return;
    adminFetch('/api/admin/commerce-orders?orderId=' + encodeURIComponent(orderId), {
      headers: { Accept: 'application/json' },
    })
      .then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok, data: data };
        });
      })
      .then(function (result) {
        if (result.ok === false && result.data && result.data.error === 'Unauthorized') {
          slot.innerHTML = '<p class="admin-muted">Sign in again to view commerce payment details.</p>';
          return;
        }
        if (!result.ok || !result.data || !result.data.order) {
          slot.innerHTML = '<p class="admin-muted">Commerce order not found or unavailable.</p>';
          return;
        }
        var o = result.data.order;
        var att = result.data.attempt;
        var html = '<p class="admin-modal-section__title">Commerce order (Hyp)</p><div class="admin-modal-grid">';
        html += modalField('Order ID', o.id);
        html += modalField('Order status', o.status);
        html += modalField('Payment status', o.payment_status);
        html += modalField('Total price', o.total ? '₪' + o.total : '—');
        html += modalField('Amount paid', o.amount_paid ? '₪' + o.amount_paid : '—');
        html += modalField('Remaining', o.remaining != null ? '₪' + o.remaining : '—');
        html += modalField('Charge amount', o.metadata && o.metadata.chargeAmount != null ? '₪' + o.metadata.chargeAmount : o.total ? '₪' + o.total : '—');
        html += modalField('Currency', o.currency || '—');
        html += modalField('Checkout created', formatDisplayDate(o.created_at));
        html += modalField('Last payment update', o.metadata && o.metadata.lastPaymentUpdateAt ? formatDisplayDate(o.metadata.lastPaymentUpdateAt) : o.metadata && o.metadata.paymentAttemptUpdatedAt ? formatDisplayDate(o.metadata.paymentAttemptUpdatedAt) : '—');
        if (att) {
          html += modalField('Attempt status', att.status);
          html += modalField('Correlation ID', att.correlation_id);
          html += modalField('SIGN result', att.sign_result || '—');
          html += modalField('Last event', att.last_event || '—');
          html += modalField('Hyp transaction ID', att.hyp_transaction_id || '—');
          html += modalField('Failure code', att.failure_code || o.metadata.paymentFailureCode || '—');
          html += modalField('Failure reason', att.failure_reason || o.metadata.paymentFailureReason || '—', true);
          html += modalField('Attempt updated', formatDisplayDate(att.updated_at));
        } else {
          html += modalField('Attempt status', o.metadata && o.metadata.paymentAttemptStatus ? o.metadata.paymentAttemptStatus : '— (no attempt row — run migration 006)');
        }
        html += '</div>';
        if (att && att.status === 'awaiting_customer') {
          html += '<p class="admin-muted">Customer may still be on Hyp or declined on-page without a return URL — not marked failed automatically.</p>';
        }
        slot.innerHTML = html;
      })
      .catch(function () {
        slot.innerHTML = '<p class="admin-muted">Could not load commerce payment details.</p>';
      });
  }

  function renderInvoicesSetup(root) {
    root.innerHTML =
      '<div class="admin-page-head"><div><h1>Invoices</h1><p>Payment receipts require an authenticated admin session.</p></div></div>' +
      '<section class="admin-panel"><div class="admin-panel__head"><div><h2>Sign in required</h2></div></div>' +
      '<p class="admin-muted">Sign out and sign in again at <a href="/admin">/admin</a>. The server must have <code>ADMIN_SESSION_SECRET</code> configured.</p>' +
      '<p class="admin-muted" dir="rtl">سجّلي الخروج ثم الدخول من <a href="/admin">/admin</a>. يجب ضبط <code>ADMIN_SESSION_SECRET</code> على السيرفر.</p>' +
      '</section>';
  }

  function getInvoiceFilters() {
    var params = new URLSearchParams(window.location.search);
    return {
      q: params.get('q') || '',
      method: params.get('method') || 'all',
      status: params.get('status') || 'all',
      source: params.get('source') || 'all',
      range: params.get('range') || '30d',
      sort: params.get('sort') === 'oldest' ? 'asc' : 'desc',
      page: Math.max(1, Number(params.get('page')) || 1),
    };
  }

  function invoiceDateRange(range) {
    if (!range || range === 'all') return { dateFrom: '', dateTo: '' };
    var days = range === '7d' ? 7 : range === '90d' ? 90 : 30;
    var end = new Date();
    var start = new Date();
    start.setDate(end.getDate() - (days - 1));
    return {
      dateFrom: start.toISOString(),
      dateTo: end.toISOString(),
    };
  }

  function formatInvoiceMoney(amount, currency) {
    var value = Number(amount) || 0;
    if (currency === 'USD') {
      return '$' + value.toLocaleString(undefined, { maximumFractionDigits: 2 });
    }
    return '₪' + value.toLocaleString(undefined, { maximumFractionDigits: 2 });
  }

  function renderInvoiceSummaryCards(summary, rangeLabel) {
    if (!summary) return '';
    var html = '<div class="admin-stats">';
    html +=
      '<article class="admin-stat"><p class="admin-stat__label">Transactions</p><strong class="admin-stat__value">' +
      (summary.transactionCount || 0) +
      '</strong><p class="admin-stat__meta">' +
      escapeHtml(rangeLabel) +
      '</p></article>';
    Object.keys(summary.totalsByCurrency || {}).forEach(function (currency) {
      html +=
        '<article class="admin-stat"><p class="admin-stat__label">Collected · ' +
        currency +
        '</p><strong class="admin-stat__value">' +
        formatInvoiceMoney(summary.totalsByCurrency[currency], currency) +
        '</strong><p class="admin-stat__meta">Amount received (not booking value)</p></article>';
    });
    Object.keys(summary.onlineByCurrency || {}).forEach(function (currency) {
      if (!summary.onlineByCurrency[currency]) return;
      html +=
        '<article class="admin-stat"><p class="admin-stat__label">Online · ' +
        currency +
        '</p><strong class="admin-stat__value">' +
        formatInvoiceMoney(summary.onlineByCurrency[currency], currency) +
        '</strong></article>';
    });
    Object.keys(summary.offlineByCurrency || {}).forEach(function (currency) {
      if (!summary.offlineByCurrency[currency]) return;
      html +=
        '<article class="admin-stat"><p class="admin-stat__label">Offline · ' +
        currency +
        '</p><strong class="admin-stat__value">' +
        formatInvoiceMoney(summary.offlineByCurrency[currency], currency) +
        '</strong></article>';
    });
    html += '</div>';
    if (summary.capped) {
      html += '<p class="admin-muted">Summary uses the latest 500 receipts in range. Use filters for precise totals on large datasets.</p>';
    }
    return html;
  }

  function openInvoiceModal(invoiceId) {
    var modal = document.getElementById('adminModal');
    var body = document.getElementById('adminModalBody');
    var title = document.getElementById('adminModalTitle');
    if (!modal || !body) return;
    if (title) title.textContent = 'Invoice details';
    body.innerHTML = '<p class="admin-muted">Loading…</p>';
    modal.hidden = false;

    adminFetch('/api/admin/invoices/' + encodeURIComponent(invoiceId), {
      headers: { Accept: 'application/json' },
    })
      .then(function (res) {
        return res.json().then(function (data) {
          if (!res.ok) throw new Error(data.error || 'Failed');
          return data;
        });
      })
      .then(function (data) {
        var inv = data.invoice || {};
        var html = '';
        html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Payment</p><div class="admin-modal-grid">';
        html += modalField('Invoice', inv.documentNumber);
        html += modalField('Status', inv.documentStatus || 'paid', false, statusPill('completed'));
        html += modalField('Payment date', formatDisplayDate(inv.paymentDate || inv.createdAt));
        html += modalField('Method', inv.methodLabel || inv.method);
        html += modalField('Reference', inv.paymentReference || '—');
        html += modalField('Source', inv.source === 'online' ? 'Online' : 'Manual');
        if (inv.recordedBy) html += modalField('Recorded by', inv.recordedBy);
        html += '</div></div>';

        html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Amounts</p><div class="admin-modal-grid">';
        html += modalField('Booking total', formatInvoiceMoney(inv.totalBooking, inv.currency));
        html += modalField('This transaction', formatInvoiceMoney(inv.transactionAmount, inv.currency));
        html += modalField('Total paid to date', formatInvoiceMoney(inv.cumulativePaid, inv.currency));
        html += modalField('Remaining balance', formatInvoiceMoney(inv.remainingAfter, inv.currency));
        html += '</div></div>';

        html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Customer &amp; booking</p><div class="admin-modal-grid">';
        html += modalField('Customer', inv.customerName);
        html += modalField('Phone', inv.customerPhone);
        html += modalField('Booking ref.', inv.bookingReference);
        html += modalField('Experience', inv.experienceName);
        if (inv.orderId) {
          html += modalField('Order', inv.orderId);
        }
        html += '</div></div>';

        if (data.paymentHistory && data.paymentHistory.length > 1) {
          html += '<div class="admin-modal-section"><p class="admin-modal-section__title">Payment history</p><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Invoice</th><th>Date</th><th>Amount</th><th>Method</th></tr></thead><tbody>';
          data.paymentHistory.forEach(function (row) {
            html +=
              '<tr><td>' +
              escapeHtml(row.documentNumber) +
              '</td><td>' +
              escapeHtml(formatDisplayDate(row.paymentDate || row.createdAt)) +
              '</td><td>' +
              escapeHtml(formatInvoiceMoney(row.transactionAmount, row.currency)) +
              '</td><td>' +
              escapeHtml(row.methodLabel || row.method) +
              '</td></tr>';
          });
          html += '</tbody></table></div></div>';
        }

        html += '<div class="admin-modal-actions">';
        html +=
          '<a class="admin-btn admin-btn--primary" href="/api/admin/invoices/' +
          encodeURIComponent(invoiceId) +
          '/pdf" data-invoice-pdf="' +
          escapeHtml(invoiceId) +
          '">Download PDF</a>';
        html += '</div>';
        body.innerHTML = html;
        var pdf = body.querySelector('[data-invoice-pdf]');
        if (pdf) {
          pdf.addEventListener('click', function (e) {
            e.preventDefault();
            adminFetch('/api/admin/invoices/' + encodeURIComponent(invoiceId) + '/pdf', {})
              .then(function (res) {
                if (!res.ok) throw new Error('Download failed');
                return res.blob();
              })
              .then(function (blob) {
                var url = URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = url;
                a.download = (inv.documentNumber || 'receipt') + '.pdf';
                a.click();
                URL.revokeObjectURL(url);
              })
              .catch(function () {
                window.alert('Could not download PDF. Sign in again if needed.');
              });
          });
        }
      })
      .catch(function (err) {
        body.innerHTML = '<p class="admin-muted">' + escapeHtml(err.message || 'Could not load invoice') + '</p>';
      });
  }

  function renderInvoices(root) {
    var filters = getInvoiceFilters();
    var range = invoiceDateRange(filters.range);
    var rangeLabel =
      filters.range === 'all' ? 'All time' : filters.range === '7d' ? 'Last 7 days' : filters.range === '90d' ? 'Last 90 days' : 'Last 30 days';
    root.innerHTML =
      '<div class="admin-page-head"><div><h1>Invoices</h1><p>Verified payment receipts — online and offline. Booking value is shown separately from money received.</p></div><button type="button" class="admin-btn" id="invRefresh">' +
      ICONS.refresh +
      ' Refresh</button></div><div class="admin-skeleton"><div class="admin-skeleton-block is-row"></div></div>';

    var qs =
      '?page=' +
      filters.page +
      '&limit=25&q=' +
      encodeURIComponent(filters.q) +
      '&method=' +
      encodeURIComponent(filters.method) +
      '&status=' +
      encodeURIComponent(filters.status) +
      '&source=' +
      encodeURIComponent(filters.source) +
      '&sort=' +
      encodeURIComponent(filters.sort) +
      '&dateFrom=' +
      encodeURIComponent(range.dateFrom) +
      '&dateTo=' +
      encodeURIComponent(range.dateTo);

    adminFetch('/api/admin/invoices' + qs, {
      headers: { Accept: 'application/json' },
    })
      .then(function (res) {
        return res.json().then(function (data) {
          if (res.status === 401) {
            renderInvoicesSetup(root);
            return null;
          }
          if (!res.ok) throw new Error(data.error || 'Failed to load invoices');
          return data;
        });
      })
      .then(function (data) {
        if (!data) return;
        if (data.code === 'TABLE_MISSING') {
          root.innerHTML =
            '<div class="admin-page-head"><div><h1>Invoices</h1></div></div>' +
            '<section class="admin-panel"><h2>Database setup needed</h2>' +
            '<p class="admin-muted">The <code>payment_receipts</code> table is not in Supabase yet.</p>' +
            '<p class="admin-muted">Run <code>supabase/migrations/004_booking_payments.sql</code> in the Supabase SQL editor, then refresh.</p>' +
            '<p class="admin-muted" dir="rtl">نفّذي ملف migration 004 في Supabase ثم حدّثي الصفحة.</p></section>';
          return;
        }
        var html = '<div class="admin-page-head"><div><h1>Invoices</h1><p>Payment receipts for successful transactions only.</p></div><button type="button" class="admin-btn" id="invRefresh">' + ICONS.refresh + ' Refresh</button></div>';
        html += renderInvoiceSummaryCards(data.summary, rangeLabel);

        html += '<div class="admin-filters admin-filters--invoices">';
        html += '<input type="search" class="admin-input" id="invSearch" placeholder="Invoice, customer, booking ref." value="' + escapeHtml(filters.q) + '">';
        html += '<select class="admin-input" id="invMethod"><option value="all">All methods</option>';
        ['hyp', 'stripe', 'cash', 'bank_transfer', 'bit', 'manual', 'other'].forEach(function (m) {
          html += '<option value="' + m + '"' + (filters.method === m ? ' selected' : '') + '>' + m + '</option>';
        });
        html += '</select>';
        html += '<select class="admin-input" id="invSource"><option value="all">All sources</option><option value="online"' + (filters.source === 'online' ? ' selected' : '') + '>Online</option><option value="manual"' + (filters.source === 'manual' ? ' selected' : '') + '>Manual</option></select>';
        html += '<select class="admin-input" id="invRange"><option value="7d"' + (filters.range === '7d' ? ' selected' : '') + '>7 days</option><option value="30d"' + (filters.range === '30d' ? ' selected' : '') + '>30 days</option><option value="90d"' + (filters.range === '90d' ? ' selected' : '') + '>90 days</option><option value="all"' + (filters.range === 'all' ? ' selected' : '') + '>All time</option></select>';
        html += '<select class="admin-input" id="invSort"><option value="newest"' + (filters.sort === 'desc' ? ' selected' : '') + '>Newest</option><option value="oldest"' + (filters.sort === 'asc' ? ' selected' : '') + '>Oldest</option></select>';
        html += '<button type="button" class="admin-btn admin-btn--primary" id="invApply">Apply</button>';
        html += '</div>';

        html += '<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Invoice</th><th>Customer</th><th>Booking</th><th>Experience</th><th>Date</th><th>Amount</th><th>Method</th><th>Status</th><th>Actions</th></tr></thead><tbody>';
        if (!data.invoices || !data.invoices.length) {
          html += '<tr><td colspan="9"><p class="admin-muted">No payment receipts match these filters.</p></td></tr>';
        } else {
          data.invoices.forEach(function (inv) {
            html += '<tr>';
            html += '<td><button type="button" class="admin-link-btn" data-invoice-open="' + escapeHtml(inv.id) + '">' + escapeHtml(inv.documentNumber) + '</button></td>';
            html += '<td>' + escapeHtml(inv.customerName || '—') + '</td>';
            html += '<td>' + escapeHtml(inv.bookingReference || '—') + '</td>';
            html += '<td>' + escapeHtml(inv.experienceName || '—') + '</td>';
            html += '<td>' + escapeHtml(formatDisplayDate(inv.paymentDate || inv.createdAt)) + '</td>';
            html += '<td>' + escapeHtml(formatInvoiceMoney(inv.transactionAmount, inv.currency)) + '</td>';
            var invMethod = String(inv.method || '').toLowerCase();
            var invGateway = invMethod === 'hyp' || invMethod === 'grow' ? 'Gateway' : (invMethod === 'stripe' || invMethod === 'visa' || invMethod === 'card' ? 'Visa' : '');
            html += '<td><span class="admin-status-cell">' + escapeHtml(inv.methodLabel || inv.method || '—') + (invGateway ? '<span class="admin-pay-mark" title="Paid via Visa or the payment gateway">' + invGateway + '</span>' : '') + '</span></td>';
            html += '<td>' + escapeHtml(inv.documentStatus || 'paid') + '</td>';
            html += '<td><button type="button" class="admin-btn" data-invoice-open="' + escapeHtml(inv.id) + '">View</button></td>';
            html += '</tr>';
          });
        }
        html += '</tbody></table></div>';

        var totalPages = Math.max(1, Math.ceil((data.total || 0) / (data.limit || 25)));
        html += '<div class="admin-pagination"><span>Page ' + data.page + ' of ' + totalPages + ' · ' + (data.total || 0) + ' receipts</span>';
        if (data.page > 1) {
          html += '<button type="button" class="admin-btn" data-inv-page="' + (data.page - 1) + '">Previous</button>';
        }
        if (data.hasMore) {
          html += '<button type="button" class="admin-btn" data-inv-page="' + (data.page + 1) + '">Next</button>';
        }
        html += '</div>';

        root.innerHTML = html;

        function applyInvoiceFilters(nextPage) {
          var params = new URLSearchParams();
          var q = (document.getElementById('invSearch') || {}).value || '';
          var method = (document.getElementById('invMethod') || {}).value || 'all';
          var source = (document.getElementById('invSource') || {}).value || 'all';
          var rangeVal = (document.getElementById('invRange') || {}).value || '30d';
          var sortVal = (document.getElementById('invSort') || {}).value || 'newest';
          if (q) params.set('q', q);
          if (method !== 'all') params.set('method', method);
          if (source !== 'all') params.set('source', source);
          if (rangeVal !== '30d') params.set('range', rangeVal);
          if (sortVal !== 'newest') params.set('sort', sortVal);
          if (nextPage && nextPage > 1) params.set('page', String(nextPage));
          window.location.search = params.toString();
        }

        var applyBtn = document.getElementById('invApply');
        if (applyBtn) applyBtn.addEventListener('click', function () { applyInvoiceFilters(1); });
        var refresh = document.getElementById('invRefresh');
        if (refresh) refresh.addEventListener('click', function () { renderInvoices(root); });
        root.querySelectorAll('[data-inv-page]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            applyInvoiceFilters(Number(btn.getAttribute('data-inv-page')) || 1);
          });
        });
        root.querySelectorAll('[data-invoice-open]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            openInvoiceModal(btn.getAttribute('data-invoice-open'));
          });
        });
      })
      .catch(function (err) {
        root.innerHTML =
          '<div class="admin-page-head"><div><h1>Invoices</h1></div></div><p class="admin-muted">' +
          escapeHtml(err.message || 'Could not load invoices') +
          '</p>';
      });
  }

  function analyticsFormLabel(formId) {
    return FORM_ANALYTICS_LABELS[formId] || formId || 'Form';
  }

  function analyticsRange() {
    try {
      return localStorage.getItem('nawal-admin-an-range') || '7d';
    } catch (_e) {
      return '7d';
    }
  }

  function setAnalyticsRange(range) {
    try {
      localStorage.setItem('nawal-admin-an-range', range);
    } catch (_e) {}
  }

  async function fetchAnalyticsSummary(range) {
    var res = await adminFetch('/api/analytics?range=' + encodeURIComponent(range || '7d'), {
      headers: { Accept: 'application/json' },
    });
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok && !data.totals) throw new Error(data.error || 'Failed to load analytics');
    return data;
  }

  function renderAnalytics(root) {
    var range = analyticsRange();
    root.innerHTML = '<div class="admin-page-head"><div><h1>Analytics</h1><p>Page views and who opened a form then left without finishing.</p></div></div><div class="admin-skeleton"><div class="admin-skeleton-block is-row" style="height:48px;max-width:280px"></div><div class="admin-skeleton__stats"><div class="admin-skeleton-block is-stat"></div><div class="admin-skeleton-block is-stat"></div><div class="admin-skeleton-block is-stat"></div><div class="admin-skeleton-block is-stat"></div></div></div>';

    fetchAnalyticsSummary(range)
      .then(function (data) {
        var totals = data.totals || {};
        var pages = data.pages || [];
        var forms = data.forms || [];
        var maxViews = Math.max.apply(null, pages.map(function (p) { return p.views; }).concat([1]));
        var html = '';

        html += '<div class="admin-page-head"><div><h1>Analytics</h1><p>First-party tracking — no Google Analytics. Counts unique page views per browser session.</p></div>';
        html += '<div class="admin-page-actions"><div class="admin-seg" role="group" aria-label="Date range">';
        [['7d', '7 days'], ['30d', '30 days'], ['90d', '90 days']].forEach(function (item) {
          html += '<button type="button" class="admin-seg__btn' + (range === item[0] ? ' is-active' : '') + '" data-an-range="' + item[0] + '">' + item[1] + '</button>';
        });
        html += '</div><button type="button" class="admin-btn" data-an-refresh>' + ICONS.refresh + ' Refresh</button></div></div>';

        if (data.code === 'TABLE_MISSING' || data.error) {
          html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>Setup needed</h2><p>Run the SQL migration once in Supabase, then refresh this page.</p></div></div>';
          html += '<p class="admin-muted">File: <code>supabase/migrations/002_site_analytics.sql</code></p>';
          if (data.error) html += '<p class="admin-muted">' + escapeHtml(data.error) + '</p>';
          html += '</section>';
        }

        html += '<div class="admin-stats">';
        [
          ['Page views', totals.pageViews || 0, 'Across all public pages', ICONS.analytics, ''],
          ['Forms opened', totals.formViews || 0, 'Form page shown', ICONS.content, ''],
          ['Started filling', totals.formStarts || 0, 'Typed or chose an answer', ICONS.events, 'is-sand'],
          ['Left unfinished', totals.leftWithoutSubmit || 0, 'Started but did not submit', ICONS.medical, 'is-rust'],
        ].forEach(function (item) {
          html += '<article class="admin-stat"><div class="admin-stat__top"><p class="admin-stat__label">' + item[0] + '</p><span class="admin-stat__icon ' + item[4] + '">' + item[3] + '</span></div><strong class="admin-stat__value">' + item[1] + '</strong><p class="admin-stat__meta">' + item[2] + '</p></article>';
        });
        html += '</div>';

        html += '<div class="admin-grid-2">';
        html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>Visits by page</h2><p>Most viewed paths in this range</p></div></div><div class="admin-bars">';
        if (!pages.length) {
          html += '<p class="admin-muted">No page views yet. Open the public site once, then refresh.</p>';
        }
        pages.slice(0, 20).forEach(function (row) {
          html += '<div class="admin-bar-row"><span title="' + escapeHtml(row.path) + '">' + escapeHtml(row.path) + '</span><div class="admin-bar-track"><div class="admin-bar-fill" style="width:' + Math.round((row.views / maxViews) * 100) + '%"></div></div><span class="admin-bar-count">' + row.views + '</span></div>';
        });
        html += '</div></section>';

        html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>Forms · started then left</h2><p>Opened → started → submitted / left</p></div></div>';
        if (!forms.length) {
          html += '<p class="admin-muted">No form activity yet.</p>';
        } else {
          html += '<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Form</th><th>Opened</th><th>Started</th><th>Submitted</th><th>Left</th><th>Drop %</th></tr></thead><tbody>';
          forms.forEach(function (row) {
            html += '<tr><td><strong>' + escapeHtml(analyticsFormLabel(row.formId)) + '</strong><div class="admin-muted">' + escapeHtml(row.path || '') + '</div></td>';
            html += '<td>' + row.views + '</td><td>' + row.starts + '</td><td>' + row.completes + '</td>';
            html += '<td><strong>' + row.leftWithoutSubmit + '</strong></td><td>' + row.dropRate + '%</td></tr>';
          });
          html += '</tbody></table></div>';
        }
        html += '</section></div>';

        html += '<section class="admin-panel"><div class="admin-panel__head"><div><h2>How to read this</h2></div></div>';
        html += '<div class="admin-attention">';
        html += '<div class="admin-attention-item"><span>Opened</span><strong>Saw the form</strong></div>';
        html += '<div class="admin-attention-item"><span>Started</span><strong>Began typing / selecting</strong></div>';
        html += '<div class="admin-attention-item"><span>Submitted</span><strong>Finished successfully</strong></div>';
        html += '<div class="admin-attention-item"><span>Left</span><strong>Started − submitted</strong></div>';
        html += '</div></section>';

        root.innerHTML = html;
        root.querySelectorAll('[data-an-range]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            setAnalyticsRange(btn.getAttribute('data-an-range'));
            renderAnalytics(root);
          });
        });
        var refresh = root.querySelector('[data-an-refresh]');
        if (refresh) refresh.addEventListener('click', function () { renderAnalytics(root); });
      })
      .catch(function (err) {
        root.innerHTML = renderEmptyState(err.message || 'Could not load analytics.');
      });
  }

  function renderSettings(root) {
    var connected = !!SUPABASE_URL;
    var session = currentSession();
    var sessionLine = session
      ? ('Signed in as ' + (session.username || USERNAME) + (session.role === 'owner' ? ' · owner' : session.role === 'developer' ? ' · web developer' : ' · team member') + '.')
      : 'Not signed in.';
    root.innerHTML = '<div class="admin-page-head"><div><h1>Settings</h1><p>Workspace preferences and integrations.</p></div></div><div class="admin-settings-grid"><article class="admin-settings-card"><h3>' + ICONS.settings + ' Supabase connection</h3><p><span class="admin-status-dot' + (connected ? '' : ' is-off') + '">' + (connected ? 'Connected to retreat_requests table' : 'Supabase is not configured') + '</span></p></article><article class="admin-settings-card"><h3>' + ICONS.shop + ' Shop payments</h3><p>Orders save to the same table with source <code>shop-order</code>. WhatsApp and cash on delivery work now. Card payments need <code>STRIPE_SECRET_KEY</code> on the server, plus <code>NEXT_PUBLIC_SITE_URL</code>. Optional: <code>STRIPE_WEBHOOK_SECRET</code> for <code>/api/shop/webhook</code>.</p></article><article class="admin-settings-card"><h3>' + ICONS.staff + ' Team access</h3><p>Nawal’s account can add staff logins and edit permissions from <a href="/admin/staff">Team</a>. Staff only see the pages they are given.</p></article><article class="admin-settings-card"><h3>Session</h3><p>' + escapeHtml(sessionLine) + ' Stored locally in this browser.</p></article></div>';
  }

  function renderSkeleton(root) {
    var html = '<div class="admin-skeleton">';
    html += '<div class="admin-skeleton-block is-row" style="height:64px;max-width:420px"></div>';
    html += '<div class="admin-skeleton__stats">';
    for (var i = 0; i < 4; i += 1) html += '<div class="admin-skeleton-block is-stat"></div>';
    html += '</div>';
    html += '<div class="admin-grid-2">';
    html += '<div class="admin-skeleton-block is-panel"></div>';
    html += '<div class="admin-skeleton-block is-panel"></div>';
    html += '</div>';
    html += '<div class="admin-skeleton" style="gap:8px">';
    for (var j = 0; j < 5; j += 1) html += '<div class="admin-skeleton-block is-row"></div>';
    html += '</div></div>';
    root.innerHTML = html;
  }

  async function renderWorkspace(forceRefresh) {
    var root = document.getElementById('adminRoot');
    if (!root) return;

    var session = currentSession();
    var view = getView();
    if (!hasPermission(view, session)) {
      window.location.replace(firstAllowedPath(session));
      return;
    }

    var topbarSection = document.getElementById('adminTopbarSection');
    var currentView = VIEWS.find(function (item) { return item.id === view; }) || VIEWS[0];
    if (topbarSection) topbarSection.textContent = currentView.label;
    applySessionChrome(session);

    renderSkeleton(root);

    try {
      if (view === 'invoices') {
        var sidebarRows = await getCachedRequests(false).catch(function () { return []; });
        renderSidebar(computeStats(sidebarRows || []));
        renderInvoices(root);
        return;
      }

      var rows = await getCachedRequests(!!forceRefresh);
      var stats = computeStats(rows);
      var filters = getFilters();
      renderSidebar(stats);

      if (view === 'overview') renderOverview(root, rows, stats, filters);
      else if (view === 'local-retreats') renderLocalRetreats(root, rows, stats, filters);
      else if (view === 'retreats') renderRetreats(root, rows, stats, filters);
      else if (view === 'events') renderEvents(root, rows, stats, filters);
      else if (view === 'private-sessions') renderPrivateSessions(root, rows, stats, filters);
      else if (view === 'community') renderCommunity(root, rows, stats, filters);
      else if (view === 'medical') renderMedical(root, rows, filters);
      else if (view === 'feedback') renderFeedback(root, rows, stats, filters);
      else if (view === 'analytics') renderAnalytics(root);
      else if (view === 'shop') renderShop(root, rows, stats, filters);
      else if (view === 'orders') renderOrders(root, rows, stats, filters);
      else if (view === 'sales') renderSales(root, rows, filters);
      else if (view === 'staff') renderStaff(root);
      else if (view === 'content') renderContent(root);
      else if (view === 'settings') renderSettings(root);
      else renderOverview(root, rows, stats, filters);
    } catch (_) {
      root.innerHTML = renderEmptyState('Could not load data. Check the Supabase connection and try refresh.');
    }
  }

  function initLogin() {
    var session = currentSession();
    if (session && allowedViews(session).length) {
      window.location.href = firstAllowedPath(session);
      return;
    }
    if (session) clearSession();
    var form = document.getElementById('loginForm');
    if (!form || form.dataset.adminBound === '1') return;
    form.dataset.adminBound = '1';
    var passwordInput = document.getElementById('password');
    var togglePassword = document.getElementById('togglePassword');
    if (passwordInput && togglePassword) {
      togglePassword.addEventListener('click', function () {
        var show = passwordInput.type === 'password';
        passwordInput.type = show ? 'text' : 'password';
        togglePassword.textContent = show ? 'Hide' : 'Show';
        togglePassword.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        togglePassword.setAttribute('aria-pressed', show ? 'true' : 'false');
      });
    }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var error = document.getElementById('loginError');
      var username = String(form.username.value || '').trim();
      var password = String(form.password.value || '').trim();
      var remember = !(form.rememberMe && !form.rememberMe.checked);
      if (error) error.textContent = '';
      adminFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username, password: password, remember: remember }),
      })
        .then(function (res) {
          return res.json().then(function (data) {
            return { ok: res.ok, status: res.status, data: data };
          });
        })
        .then(function (result) {
          if (result.ok && result.data && result.data.user) {
            var user = result.data.user;
            setSession(
              {
                isLoggedIn: true,
                username: user.username,
                name: user.name,
                role: user.role,
                staffId: user.staffId || '',
                viewOnly: !!user.viewOnly,
                permissions: user.permissions || [],
                sourceScope: user.sourceScope || '',
              },
              remember,
            );
            window.location.href =
              user.role === 'owner' || user.role === 'developer'
                ? '/admin/overview'
                : firstAllowedPath(currentSession());
            return;
          }
          if (result.status === 503) {
            if (error) {
              error.textContent =
                'Sign-in is not configured on the server (ADMIN_SESSION_SECRET). Contact your developer.';
            }
            return;
          }
          if (error) error.textContent = 'Invalid username or password.';
        })
        .catch(function () {
          if (error) error.textContent = 'Could not reach the server. Try again.';
        });
    });
  }

  var shellEventsBound = false;
  var adminScrollLockY = 0;

  function closeAdminMenu() {
    var sidebar = document.getElementById('adminSidebar');
    var overlay = document.getElementById('adminOverlay');
    var menuToggle = document.getElementById('adminMenuToggle');
    var app = document.querySelector('.admin-app');
    if (sidebar) sidebar.classList.remove('is-open');
    if (overlay) overlay.hidden = true;
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('admin-nav-open');
    document.body.style.top = '';
    if (app) app.classList.remove('admin-nav-open');
    window.scrollTo(0, adminScrollLockY);
  }

  function openAdminMenu() {
    var sidebar = document.getElementById('adminSidebar');
    var overlay = document.getElementById('adminOverlay');
    var menuToggle = document.getElementById('adminMenuToggle');
    var app = document.querySelector('.admin-app');
    adminScrollLockY = window.scrollY || window.pageYOffset || 0;
    document.body.classList.add('admin-nav-open');
    document.body.style.top = '-' + adminScrollLockY + 'px';
    if (app) app.classList.add('admin-nav-open');
    if (sidebar) sidebar.classList.add('is-open');
    if (overlay) overlay.hidden = false;
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
  }

  function bindAdminShellEvents() {
    if (shellEventsBound) return;
    shellEventsBound = true;

    document.addEventListener('click', function (event) {
      if (event.target.closest('#adminMenuToggle')) {
        event.preventDefault();
        var sidebar = document.getElementById('adminSidebar');
        if (sidebar && sidebar.classList.contains('is-open')) closeAdminMenu();
        else openAdminMenu();
        return;
      }
      if (event.target.closest('#adminOverlay')) {
        closeAdminMenu();
        return;
      }
      if (event.target.closest('#adminSidebarClose')) {
        event.preventDefault();
        closeAdminMenu();
        return;
      }
      if (event.target.closest('.admin-nav-link')) {
        closeAdminMenu();
        return;
      }
      if (event.target.closest('#adminLogoutBtn')) {
        adminFetch('/api/admin/logout', { method: 'POST' }).finally(function () {
          clearSession();
          window.location.href = '/admin';
        });
        return;
      }
      if (event.target.closest('#adminModalClose')) {
        closeModal();
        return;
      }
      var modal = document.getElementById('adminModal');
      if (modal && event.target === modal) {
        closeModal();
      }
      var refreshBtn = event.target.closest('#adminRefreshBtn');
      if (refreshBtn) {
        event.preventDefault();
        if (refreshBtn.classList.contains('is-busy')) return;
        refreshBtn.classList.add('is-busy');
        renderWorkspace(true).finally(function () {
          refreshBtn.classList.remove('is-busy');
        });
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeModal();
        closeAdminMenu();
      }
    });

    document.addEventListener('touchmove', function (event) {
      if (!document.body.classList.contains('admin-nav-open')) return;
      if (event.target.closest('.admin-sidebar')) return;
      event.preventDefault();
    }, { passive: false });
  }

  function initWorkspace() {
    bindAdminShellEvents();
    closeAdminMenu();

    var session = currentSession();
    if (!session) {
      window.location.href = '/admin';
      return;
    }

    adminFetch('/api/admin/session', { method: 'GET', headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) {
          clearSession();
          window.location.href = '/admin';
        }
      })
      .catch(function () {});
    if (!allowedViews(session).length) {
      clearSession();
      window.location.href = '/admin';
      return;
    }
    if (!hasPermission(getView(), session)) {
      window.location.replace(firstAllowedPath(session));
      return;
    }
    applySessionChrome(session);

    var refreshBtn = document.getElementById('adminRefreshBtn');
    var menuToggle = document.getElementById('adminMenuToggle');

    if (refreshBtn) refreshBtn.innerHTML = ICONS.refresh;
    if (menuToggle) menuToggle.innerHTML = ICONS.menu;

    renderWorkspace(true);
  }

  function boot() {
    if (isLoginPage()) initLogin();
    else if (isWorkspacePage()) initWorkspace();
  }

  window.nawalAdminBoot = boot;
  document.addEventListener('nawal:admin-mount', boot);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
