import { STR_IMAGES } from './spaceToReturnImages.js';

const B = '/media/local-retreats/new-year-features';

export const NYF_TITLE = {
  en: 'Features of a New Year',
  ar: 'خلوة ملامح عامٍ جديد',
};

/** Retreat photos + Slowness venue (destination block). */
export const NYF_IMAGES = {
  cardCover: `${B}/nyf-workshop-vision.jpg`,
  hero: `${B}/nyf-workshop-vision.jpg`,
  story: `${B}/nyf-yoga-touch.jpg`,
  destinationHero: STR_IMAGES.destinationHero,
  destinationGallery: [
    `${B}/nyf-cover-lunch.jpg`,
    `${B}/nyf-workshop-vision.jpg`,
    `${B}/nyf-yoga-touch.jpg`,
    STR_IMAGES.destinationHero,
    ...(STR_IMAGES.destinationGallery || []).slice(0, 2),
  ],
  nature: STR_IMAGES.nature,
  hotel: STR_IMAGES.hotel,
  yoga: '',
  soundHealing: STR_IMAGES.soundHealing,
  iceFire: `${B}/vision-table.jpg`,
  closing: STR_IMAGES.closing,
  interlude: '',
};