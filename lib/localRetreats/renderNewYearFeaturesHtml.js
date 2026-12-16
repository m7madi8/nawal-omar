import { BOOKING_STATUS } from '../commerce/constants.js';
import { getRetreat } from '../commerce/catalog/retreats.js';
import { NYF_PRICE_ILS, NYF_RETREAT_ITEM_ID } from './newYearFeaturesCommerce.js';
import { NYF_IMAGES, NYF_TITLE } from './newYearFeaturesImages.js';

const NYF_SOLD_COPY = {
  badge: { en: 'Fully booked', ar: 'العدد اكتمل' },
  heroNote: {
    en: 'Registration is closed — this date is fully booked.',
    ar: 'التسجيل مغلق — اكتمل العدد لهذا الموعد.',
  },
  registerBody: {
    en: 'Thank you for your interest. Places for Saturday 26 December 2026 are fully booked. For questions, message Nawal on WhatsApp.',
    ar: 'شكراً لاهتمامك. اكتمل العدد لموعد السبت 26 ديسمبر 2026. لأي استفسار، تواصلي مع نوال على واتساب.',
  },
  pricingNote: {
    en: 'Fully booked — no new registrations.',
    ar: 'العدد اكتمل — لا تسجيلات جديدة.',
  },
};

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function bi(en, ar) {
  return ` data-en="${esc(en)}" data-ar="${esc(ar)}"`;
}

function pBlock(en, ar) {
  return `<p${bi(en, ar)}>${esc(en)}</p>`;
}

function liBlock(en, ar) {
  return `<li${bi(en, ar)}>${esc(en)}</li>`;
}

function imgFigure(src, className, attrs = '', imgClass = '') {
  if (!src) return '';
  const ic = imgClass ? ` class="${imgClass}"` : '';
  return `<figure class="${className}"><img src="${src}" alt=""${ic} ${attrs}></figure>`;
}

export function isNewYearFeaturesRegistrationOpen() {
  const retreat = getRetreat(NYF_RETREAT_ITEM_ID);
  const status = retreat?.bookingStatus;
  return status !== BOOKING_STATUS.CLOSED && status !== BOOKING_STATUS.SOLD_OUT;
}

export function renderNewYearFeaturesHtml(content, options = {}) {
  const { ar, en } = content;
  const soldOut = options.soldOut === true || !isNewYearFeaturesRegistrationOpen();
  const submitEn = soldOut
    ? NYF_SOLD_COPY.badge.en
    : en.registration?.submitLabel?.en || `Book your spot — ${NYF_PRICE_ILS} ₪`;
  const submitAr = soldOut
    ? NYF_SOLD_COPY.badge.ar
    : ar.registration?.submitLabel?.ar || en.registration?.submitLabel?.ar || `احجزي مكانك — ${NYF_PRICE_ILS} ₪`;
  const dateNoteEn = en.hero?.dateNote || '';
  const dateNoteAr = ar.hero?.dateNote || '';

  const introPs = en.intro.paragraphs
    .map((p, i) => pBlock(p, ar.intro.paragraphs[i] || ''))
    .join('\n');

  const destPs = en.destination.paragraphs
    .map((p, i) => pBlock(p, ar.destination.paragraphs[i] || ''))
    .join('\n');

  const usedElsewhere = new Set(
    [
      NYF_IMAGES.hero,
      NYF_IMAGES.story,
      NYF_IMAGES.destinationHero,
      NYF_IMAGES.nature,
      NYF_IMAGES.hotel,
      NYF_IMAGES.yoga,
      NYF_IMAGES.soundHealing,
      NYF_IMAGES.iceFire,
      NYF_IMAGES.closing,
      NYF_IMAGES.interlude,
      NYF_IMAGES.cardCover,
    ].filter(Boolean),
  );
  const destGallery = (NYF_IMAGES.destinationGallery || [])
    .filter((src) => src && !usedElsewhere.has(src))
    .filter((src, i, arr) => arr.indexOf(src) === i)
    .map(
      (src, i) =>
        `<figure class="str-gallery__item str-gallery__item--${i + 1}"><img src="${src}" alt="" width="1200" height="900" loading="lazy" decoding="async" data-en-alt="Features of a New Year retreat, Slowness — Kibbutz Moran — ${i + 1}" data-ar-alt="خلوة ملامح عامٍ جديد، Slowness — Kibbutz Moran — ${i + 1}"></figure>`,
    )
    .join('\n');

  const journeyDays = en.journey.days
    .map((dayEn, di) => {
      const dayAr = ar.journey.days[di] || { dayLabel: '', dateLabel: '', items: [] };
      const items = dayEn.items
        .map((itemEn, ii) => {
          const itemAr = dayAr.items[ii] || { time: '', title: '', description: '' };
          return `<li class="str-schedule__item">
            <time class="str-schedule__time"${bi(itemEn.time, itemAr.time)}>${esc(itemEn.time)}</time>
            <div class="str-schedule__body">
              <h4 class="str-schedule__title"${bi(itemEn.title, itemAr.title)}>${esc(itemEn.title)}</h4>
              <p class="str-schedule__desc"${bi(itemEn.description, itemAr.description)}>${esc(itemEn.description)}</p>
            </div>
          </li>`;
        })
        .join('');
      return `<article class="str-day reveal">
        <header class="str-day__head">
          <h3 class="str-day__label"${bi(dayEn.dayLabel, dayAr.dayLabel)}>${esc(dayEn.dayLabel)}</h3>
          <p class="str-day__date"${bi(dayEn.dateLabel, dayAr.dateLabel)}>${esc(dayEn.dateLabel)}</p>
        </header>
        <ol class="str-schedule">${items}</ol>
      </article>`;
    })
    .join('\n');

  const includedItems = en.included.items
    .map((item, i) => liBlock(item, ar.included.items[i] || ''))
    .join('\n');

  const roomEn = en.pricing.rooms[0] || { name: '', originalPrice: `₪${NYF_PRICE_ILS}` };
  const roomAr = ar.pricing.rooms[0] || roomEn;
  const pricingBadge = soldOut
    ? `<span class="str-sold-badge"${bi(NYF_SOLD_COPY.badge.en, NYF_SOLD_COPY.badge.ar)}>${esc(NYF_SOLD_COPY.badge.en)}</span>`
    : '';
  const pricingCard = `<article class="str-price-card str-price-card--solo${soldOut ? ' str-price-card--sold-out' : ''}">
        ${pricingBadge}
        <h3 class="str-price-card__name"${bi(roomEn.name, roomAr.name)}>${esc(roomEn.name)}</h3>
        <p class="str-price-card__now"><span class="str-price-card__amount"${bi(roomEn.originalPrice, roomAr.originalPrice)}>${esc(roomEn.originalPrice)}</span></p>
      </article>`;
  const pricingNoteEn = soldOut ? NYF_SOLD_COPY.pricingNote.en : en.pricing.discountNote;
  const pricingNoteAr = soldOut ? NYF_SOLD_COPY.pricingNote.ar : ar.pricing.discountNote;

  const regPs = en.registration.paragraphs
    .map((p, i) => pBlock(p, ar.registration.paragraphs[i] || ''))
    .join('\n');

  const dateSelection = en.registration?.dateSelection?.options || [];
  const dateSelectionHeadingEn = en.registration?.dateSelection?.heading || 'Choose your retreat date';
  const dateSelectionHeadingAr = ar.registration?.dateSelection?.heading || 'اختاري موعد خلوتك';
  const dateCards = dateSelection
    .map((opt, i) => {
      const optAr = ar.registration?.dateSelection?.options?.[i] || opt;
      return `<label class="str-date-card">
        <input type="radio" name="retreatDate" value="${esc(opt.id)}" required>
        <div class="str-date-card__inner">
          <span class="str-date-card__day"${bi(opt.day, optAr.day)}>${esc(opt.day)}</span>
          <span class="str-date-card__date"${bi(opt.date, optAr.date)}>${esc(opt.date)}</span>
          <span class="str-date-card__time"${bi(opt.time, optAr.time)}>${esc(opt.time)}</span>
        </div>
      </label>`;
    })
    .join('\n');

  const heroHasMedia = Boolean(NYF_IMAGES.hero);
  const introVisual = imgFigure(
    NYF_IMAGES.story,
    'str-intro__visual editorial-image reveal reveal-delay-1',
    'width="900" height="1200" loading="lazy" decoding="async" data-en-alt="Yoga session — Features of a New Year" data-ar-alt="جلسة يوغا — خلوة ملامح عامٍ جديد"',
    'str-img--story str-img--nyf-intro',
  );
  const destHeroFig = imgFigure(
    NYF_IMAGES.destinationHero,
    'str-destination__hero editorial-image',
    'width="1400" height="900" loading="lazy" decoding="async" data-en-alt="Slowness — Kibbutz Moran" data-ar-alt="Slowness — Kibbutz Moran"',
    'str-img--suite',
  );
  const natureFig = imgFigure(
    NYF_IMAGES.nature,
    'editorial-image str-destination__duo-item',
    'width="800" height="1000" loading="lazy" decoding="async" data-en-alt="Slowness — Kibbutz Moran" data-ar-alt="Slowness — Kibbutz Moran"',
    'str-img--swing',
  );
  const hotelFig = imgFigure(
    NYF_IMAGES.hotel,
    'editorial-image str-destination__duo-item',
    'width="800" height="1000" loading="lazy" decoding="async" data-en-alt="Retreat lunch" data-ar-alt="غداء الخلوة"',
    'str-img--garden',
  );
  const destDuoHtml =
    natureFig || hotelFig
      ? `<div class="str-destination__duo reveal">${natureFig}${hotelFig}</div>`
      : '';
  const journeySlots = [
    {
      src: NYF_IMAGES.yoga,
      alt: ['Yoga guidance', 'توجيه يوغا'],
      imgClass: 'str-img--yoga-hall',
    },
    {
      src: NYF_IMAGES.soundHealing,
      alt: ['Sound Healing', 'ساوند هيلينغ'],
      imgClass: 'str-img--water',
    },
    {
      src: NYF_IMAGES.iceFire,
      alt: ['Vision board workshop', 'ورشة لوحة الرؤية'],
      imgClass: 'str-img--ice',
    },
  ];
  const journeyMedia = journeySlots
    .filter((slot) => slot.src)
    .map((slot) =>
      imgFigure(
        slot.src,
        'editorial-image str-journey__figure',
        `width="900" height="1100" loading="lazy" decoding="async" data-en-alt="${slot.alt[0]}" data-ar-alt="${slot.alt[1]}"`,
        slot.imgClass,
      ),
    )
    .join('\n');
  const closingFig = imgFigure(
    NYF_IMAGES.closing,
    'str-register__visual editorial-image',
    'width="1200" height="900" loading="lazy" decoding="async"',
    'str-img--yoga-studio',
  );
  const interludeHtml = NYF_IMAGES.interlude
    ? `<section class="str-interlude reveal" aria-hidden="true">
    <figure class="str-interlude__frame editorial-image">
      <img class="str-img--water-wide" src="${NYF_IMAGES.interlude}" alt="" width="1600" height="900" loading="lazy" decoding="async">
    </figure>
  </section>`
    : '';

  const registerIntroEn = soldOut
    ? NYF_SOLD_COPY.registerBody.en
    : `Enter your details and pay ${NYF_PRICE_ILS} ₪ securely (Hyp — card, Apple Pay, Google Pay, bit).`;
  const registerIntroAr = soldOut
    ? NYF_SOLD_COPY.registerBody.ar
    : `عبّي بياناتك وادفعي ${NYF_PRICE_ILS} ₪ بأمان (Hyp — بطاقة، Apple Pay، Google Pay، bit).`;

  const soldHeroNoteEn = soldOut ? NYF_SOLD_COPY.heroNote.en : dateNoteEn;
  const soldHeroNoteAr = soldOut ? NYF_SOLD_COPY.heroNote.ar : dateNoteAr;

  const registerFormHtml = soldOut
    ? `<p class="str-form__sold-out body-l"${bi(NYF_SOLD_COPY.registerBody.en, NYF_SOLD_COPY.registerBody.ar)}>${esc(NYF_SOLD_COPY.registerBody.en)}</p>`
    : `<form id="nyfRegisterForm" class="str-form" novalidate data-nyf-item-id="${esc(NYF_RETREAT_ITEM_ID)}" data-nyf-price-ils="${NYF_PRICE_ILS}" data-commerce-type="retreat">
            ${dateCards ? `<div class="str-form__field str-form__field--date-cards">
              <label class="str-form__label"${bi(dateSelectionHeadingEn, dateSelectionHeadingAr)}>${esc(dateSelectionHeadingEn)}</label>
              <div class="str-date-cards">${dateCards}</div>
              <p class="str-form__error" data-field="retreatDate" role="alert" hidden></p>
            </div>` : ''}
            <div class="str-form__field">
              <label for="nyfName" data-en="Full name" data-ar="الاسم الكامل">Full name</label>
              <input type="text" id="nyfName" name="fullName" required autocomplete="name">
              <p class="str-form__error" data-field="fullName" role="alert" hidden></p>
            </div>
            <div class="str-form__field">
              <label for="nyfPhone" data-en="Phone (WhatsApp)" data-ar="الهاتف (واتساب)">Phone (WhatsApp)</label>
              <input type="tel" id="nyfPhone" name="phone" required autocomplete="tel" inputmode="tel" dir="ltr">
              <p class="str-form__error" data-field="phone" role="alert" hidden></p>
            </div>
            <div class="str-form__field">
              <label for="nyfNote" data-en="Note (optional)" data-ar="ملاحظة (اختياري)">Note (optional)</label>
              <textarea id="nyfNote" name="message" rows="3"></textarea>
            </div>
            <div id="hypPayMethodsMount" class="hyp-pay-methods-mount str-form__hyp"></div>
            <button type="submit" class="btn btn--primary str-form__submit" data-en="${esc(submitEn)}" data-ar="${esc(submitAr)}">${esc(submitEn)}</button>
            <p class="str-form__trust body-l text-muted" data-en="Encrypted checkout · full retreat fee" data-ar="دفع مشفّر · رسوم اليوم كاملة">Encrypted checkout · full retreat fee</p>
            <p class="str-form__status" data-form-status hidden role="status"></p>
          </form>`;

  const heroActionsHtml = soldOut
    ? `<div class="str-hero__actions">
        <span class="btn str-sold-badge str-hero__sold-badge" role="status"${bi(NYF_SOLD_COPY.badge.en, NYF_SOLD_COPY.badge.ar)}>${esc(NYF_SOLD_COPY.badge.en)}</span>
        <a href="#nyf-journey" class="btn btn--ghost" data-en="View program" data-ar="البرنامج">View program</a>
      </div>`
    : `<div class="str-hero__actions">
        <a href="#nyf-register" class="btn btn--primary" data-en="Register" data-ar="التسجيل">Register</a>
        <a href="#nyf-journey" class="btn btn--ghost" data-en="View program" data-ar="البرنامج">View program</a>
      </div>`;

  const finalCtaHtml = soldOut
    ? `<p class="body-l text-muted str-final-cta__sold"${bi(NYF_SOLD_COPY.badge.en, NYF_SOLD_COPY.badge.ar)}>${esc(NYF_SOLD_COPY.badge.en)}</p>`
    : `<a href="#nyf-register" class="btn btn--primary"${bi(submitEn, submitAr)}>${esc(submitEn)}</a>`;

  return `
<main id="top" class="str-page ny-inner str-page--nyf${soldOut ? ' str-page--sold-out' : ''}">
  <section class="str-hero${heroHasMedia ? '' : ' str-hero--tone'}" aria-labelledby="nyf-hero-title">
    ${
      heroHasMedia
        ? `<div class="str-hero__media" aria-hidden="true">
      <img class="str-img--hero" src="${NYF_IMAGES.hero}" alt="" width="1600" height="1200" decoding="async" fetchpriority="high"${bi(`${NYF_TITLE.en} retreat — Slowness, Kibbutz Moran`, `${NYF_TITLE.ar} — Slowness — Kibbutz Moran`)}>
    </div>
    <div class="str-hero__scrim" aria-hidden="true"></div>`
        : ''
    }
    <div class="container str-hero__inner">
      <a href="/local-retreats" class="str-back" data-en="Local Retreats" data-ar="خلوات محلية">Local Retreats</a>
      <p class="str-hero__meta"${bi(en.hero.dateDuration, ar.hero.dateDuration)}>${esc(en.hero.dateDuration)}</p>
      <h1 id="nyf-hero-title" class="display-xl str-hero__title"${bi(NYF_TITLE.en, NYF_TITLE.ar)}>${esc(NYF_TITLE.en)}</h1>
      <p class="str-hero__subtitle body-l"${bi(en.hero.subtitle, ar.hero.subtitle)}>${esc(en.hero.subtitle)}</p>
      ${soldHeroNoteEn ? `<p class="str-hero__note body-m"${bi(soldHeroNoteEn, soldHeroNoteAr)}>${esc(soldHeroNoteEn)}</p>` : ''}
      ${heroActionsHtml}
    </div>
  </section>

  <section class="str-intro ny-section" aria-labelledby="nyf-intro-heading">
    <div class="container str-intro__grid">
      <div class="str-intro__copy reveal">
        <span class="eyebrow" data-en="Introduction" data-ar="مقدمة">Introduction</span>
        <h2 id="nyf-intro-heading" class="display-l str-intro__title"${bi(NYF_TITLE.en, NYF_TITLE.ar)}>${esc(NYF_TITLE.en)}</h2>
        <div class="str-prose">${introPs}</div>
      </div>
      ${introVisual}
    </div>
  </section>

  ${interludeHtml}

  <section class="str-destination ny-section" aria-labelledby="nyf-destination-heading">
    <div class="container">
      <div class="str-destination__head reveal">
        <span class="eyebrow" data-en="Destination" data-ar="المكان">Destination</span>
        <h2 id="nyf-destination-heading" class="display-l"${bi(en.destination.heading, ar.destination.heading)}>${esc(en.destination.heading)}</h2>
      </div>
      <div class="str-destination__grid reveal${destHeroFig ? '' : ' str-destination__grid--copy-only'}">
        ${destHeroFig}
        <div class="str-prose str-destination__copy">${destPs}</div>
      </div>
      ${destGallery ? `<div class="str-gallery str-gallery--tiles reveal" aria-label="Retreat gallery">${destGallery}</div>` : ''}
      ${destDuoHtml}
    </div>
  </section>

  <section class="str-journey ny-section" id="nyf-journey" aria-labelledby="nyf-journey-heading">
    <div class="container">
      <header class="reveal">
        <span class="eyebrow" data-en="The retreat journey" data-ar="رحلة الخلوة">The retreat journey</span>
        <h2 id="nyf-journey-heading" class="display-l" data-en="Day program" data-ar="برنامج اليوم">Day program</h2>
      </header>
      <div class="str-days">${journeyDays}</div>
      ${journeyMedia ? `<div class="str-journey__media reveal">${journeyMedia}</div>` : ''}
    </div>
  </section>

  <section class="str-included ny-section" aria-labelledby="nyf-included-heading">
    <div class="container reveal">
      <h2 id="nyf-included-heading" class="display-l"${bi(en.included.heading, ar.included.heading)}>${esc(en.included.heading)}</h2>
      <ul class="str-included__list">${includedItems}</ul>
    </div>
  </section>

  <section class="str-pricing ny-section" aria-labelledby="nyf-pricing-heading">
    <div class="container">
      <header class="reveal">
        <h2 id="nyf-pricing-heading" class="display-l"${bi(en.pricing.heading, ar.pricing.heading)}>${esc(en.pricing.heading)}</h2>
        <p class="str-pricing__discount body-l"${bi(pricingNoteEn, pricingNoteAr)}>${esc(pricingNoteEn)}</p>
      </header>
      <div class="str-pricing__grid str-pricing__grid--solo reveal">${pricingCard}</div>
    </div>
  </section>

  <section class="str-policies ny-section" aria-labelledby="nyf-registration-heading">
    <div class="container str-policies__grid">
      <div class="str-policy reveal">
        <h2 id="nyf-registration-heading" class="display-m"${bi(en.registration.heading, ar.registration.heading)}>${esc(en.registration.heading)}</h2>
        <div class="str-prose">${regPs}</div>
      </div>
      <div class="str-policy reveal reveal-delay-1">
        <h2 id="nyf-cancellation-heading" class="display-m"${bi(en.cancellation.heading, ar.cancellation.heading)}>${esc(en.cancellation.heading)}</h2>
        <ul class="str-included__list str-policy__list">${en.cancellation.paragraphs
          .map((p, i) => liBlock(p, ar.cancellation.paragraphs[i] || ''))
          .join('\n')}</ul>
      </div>
    </div>
  </section>

  <section class="str-register ny-section" id="nyf-register" aria-labelledby="nyf-register-heading">
    <div class="container">
      <div class="str-register__panel reveal">
        ${closingFig ? closingFig.replace('<figure', '<figure aria-hidden="true"') : ''}
        <div class="str-register__copy">
          <h2 id="nyf-register-heading" class="display-l" data-en="Book your spot" data-ar="احجزي مكانك">Book your spot</h2>
          <p class="body-l text-muted"${bi(registerIntroEn, registerIntroAr)}>${esc(registerIntroEn)}</p>
          ${registerFormHtml}
        </div>
      </div>
    </div>
  </section>

  <section class="str-final-cta ny-section">
    <div class="container reveal str-final-cta__inner">
      <h2 class="display-l"${bi(NYF_TITLE.en, NYF_TITLE.ar)}>${NYF_TITLE.en}</h2>
      ${finalCtaHtml}
    </div>
  </section>
</main>`;
}