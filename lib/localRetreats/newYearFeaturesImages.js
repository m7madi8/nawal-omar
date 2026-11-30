import { STR_IMAGES } from './spaceToReturnImages.js';

const B = '/media/local-retreats/new-year-features';
const S = '/media/local-retreats/space-to-return';

export const NYF_TITLE = {
  en: 'Features of a New Year',
  ar: 'خلوة ملامح عامٍ جديد',
};

/** 2026 photography on hero/intro/program; legacy + Slowness in destination gallery. */
export const NYF_IMAGES = {
  cardCover: `${B}/nyf-2026-meditation.jpg`,
  hero: `${B}/nyf-2026-slowness-garden.jpg`,
  story: `${B}/nyf-2026-yoga-stretch.jpg`,
  destinationHero: `${B}/nyf-2026-cafe-dining.jpg`,
  /** Shown under المكان — deduped vs hero, intro, duo, journey, register (see render). */
  destinationGallery: [
    `${B}/nyf-cover-lunch.jpg`,
    `${B}/vision-board.jpg`,
    `${B}/vision-table.jpg`,
    `${B}/studio-sound.jpg`,
    `${B}/retreat-yoga-pavilion.jpg`,
    STR_IMAGES.destinationGallery[0],
    STR_IMAGES.destinationGallery[2],
    STR_IMAGES.destinationGallery[4],
    STR_IMAGES.soundHealing,
    STR_IMAGES.nature,
    `${S}/RoniCPor4001136-R1-23-13.jpg`,
  ],
  nature: `${B}/nyf-2026-circle-rest.jpg`,
  hotel: `${B}/nyf-2026-table-feast.jpg`,
  yoga: '',
  soundHealing: `${B}/nyf-2026-meditation.jpg`,
  iceFire: `${B}/nyf-2026-vision-cards.jpg`,
  closing: `${B}/nyf-2026-cafe-dining.jpg`,
  interlude: '',
};