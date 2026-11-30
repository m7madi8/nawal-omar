import { STR_IMAGES } from './spaceToReturnImages.js';

const B = '/media/local-retreats/new-year-features';
const S = '/media/local-retreats/space-to-return';

export const NYF_TITLE = {
  en: 'Features of a New Year',
  ar: 'خلوة ملامح عامٍ جديد',
};

/** Retreat photos + Slowness venue (destination block). No villa / bedroom imagery. */
export const NYF_IMAGES = {
  cardCover: `${B}/nyf-workshop-vision.jpg`,
  hero: STR_IMAGES.hero,
  story: `${B}/nyf-yoga-touch.jpg`,
  destinationHero: STR_IMAGES.destinationHero,
  destinationGallery: [
    `${B}/nyf-cover-lunch.jpg`,
    `${B}/nyf-workshop-vision.jpg`,
    `${B}/circle-yoga.jpg`,
    `${B}/retreat-yoga-pavilion.jpg`,
    `${B}/vision-board.jpg`,
    `${S}/_MG_1087.jpg`,
    `${S}/_MG_0807.jpg`,
    `${S}/DSC07952.jpg`,
    `${S}/RoniCPor4001136-R1-23-13.jpg`,
  ],
  nature: `${S}/RoniCGC4001140-R1-35-36.jpg`,
  hotel: `${S}/IMG_7119.JPG`,
  yoga: '',
  soundHealing: STR_IMAGES.soundHealing,
  iceFire: `${B}/vision-table.jpg`,
  closing: STR_IMAGES.closing,
  interlude: '',
};