import { MOROCCO_DEPOSIT_USD } from '../commerce/constants.js';
import { MOROCCO_IMAGES, MOROCCO_TITLE } from './moroccoImages.js';

const MOR_DEPOSIT_LABEL = `$${MOROCCO_DEPOSIT_USD}`;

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

function renderDayBody(day, dayAr) {
  const items = day.items
    .map((line, j) => liBlock(line, dayAr.items[j] || line))
    .join('');
  return `<ul class="mor-day__list">${items}</ul>
        <blockquote class="mor-day__question"${bi(day.question, dayAr.question)}>${esc(day.question)}</blockquote>`;
}

function renderDayHead(day, dayAr, { headingTag = 'h3', headingId = '' } = {}) {
  const idAttr = headingId ? ` id="${esc(headingId)}"` : '';
  return `<span class="mor-day__code">${esc(day.code)}</span>
          <div class="mor-day__titles">
            <${headingTag} class="mor-day__theme"${idAttr}${bi(day.theme, dayAr.theme)}>${esc(day.theme)}</${headingTag}>
            <p class="mor-day__theme-en"${bi(day.themeEn, dayAr.themeEn)}>${esc(day.themeEn)}</p>
          </div>`;
}

export function renderMoroccoRetreatHtml(content) {
  const { ar, en } = content;

  const aboutPs = en.about.paragraphs
    .map((p, i) => pBlock(p, ar.about.paragraphs[i] || ''))
    .join('\n');
  const whyPs = en.whyMorocco.paragraphs
    .map((p, i) => pBlock(p, ar.whyMorocco.paragraphs[i] || ''))
    .join('\n');
  const venuePs = en.venue.paragraphs
    .map((p, i) => pBlock(p, ar.venue.paragraphs[i] || ''))
    .join('\n');

  const pillars = en.pillars.items
    .map((item, i) => {
      const arItem = ar.pillars.items[i] || item;
      return `<article class="mor-pillar reveal">
        <h3 class="mor-pillar__title"${bi(item.title, arItem.title)}>${esc(item.title)}</h3>
        <p class="mor-pillar__text"${bi(item.description, arItem.description)}>${esc(item.description)}</p>
      </article>`;
    })
    .join('\n');

  const cultureItems = en.culture.items
    .map((item, i) => {
      const arItem = ar.culture.items[i] || item;
      return `<article class="mor-culture-card reveal">
        <h3${bi(item.title, arItem.title)}>${esc(item.title)}</h3>
        <p${bi(item.description, arItem.description)}>${esc(item.description)}</p>
      </article>`;
    })
    .join('\n');

  const programDayList = en.program.days || [];
  const firstDay = programDayList[0];
  const firstDayAr = ar.program.days[0] || firstDay;
  const firstDayHtml = firstDay
    ? `<article class="mor-day mor-day--featured reveal">
        <header class="mor-day__head">${renderDayHead(firstDay, firstDayAr)}</header>
        <div class="mor-day__body">${renderDayBody(firstDay, firstDayAr)}</div>
      </article>`
    : '';

  const accordionItems = programDayList
    .slice(1)
    .map((day, idx) => {
      const i = idx + 1;
      const dayAr = ar.program.days[i] || day;
      const panelId = `mor-day-panel-${i}`;
      const triggerId = `mor-day-trigger-${i}`;
      return `<div class="mor-accordion-item reveal">
        <h3 class="mor-accordion__heading">
          <button type="button" class="mor-accordion__trigger" id="${triggerId}" aria-expanded="false" aria-controls="${panelId}">
            <span class="mor-day__head">${renderDayHead(day, dayAr, { headingTag: 'span', headingId: '' })}</span>
            <span class="mor-accordion__icon" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="mor-accordion__panel" id="${panelId}" role="region" aria-labelledby="${triggerId}" aria-hidden="true">
          <div class="mor-accordion__inner mor-day__body">${renderDayBody(day, dayAr)}</div>
        </div>
      </div>`;
    })
    .join('\n');

  const accordionLead = en.program.accordionLead || '';
  const accordionLeadAr = ar.program.accordionLead || accordionLead;
  const programDays = `${firstDayHtml}
      <div class="mor-program-accordion reveal" data-mor-program-accordion>
        <p class="mor-program-accordion__lead"${bi(accordionLead, accordionLeadAr)}>${esc(accordionLead)}</p>
        <div class="mor-accordion">${accordionItems}</div>
      </div>`;

  const takeaways = en.takeaways.items
    .map((item, i) => liBlock(item, ar.takeaways.items[i] || item))
    .join('\n');

  const forWhomPs = en.forWhom.paragraphs
    .map((p, i) => pBlock(p, ar.forWhom.paragraphs[i] || ''))
    .join('\n');

  const letterPs = en.nawal.letter
    .map((p, i) => {
      const isSign = i === en.nawal.letter.length - 1;
      const cls = isSign ? ' mor-letter__sign' : '';
      return `<p class="mor-letter__p${cls}"${bi(p, ar.nawal.letter[i] || '')}>${esc(p)}</p>`;
    })
    .join('\n');

  const pricingCards = en.pricing.rooms
    .map((room, i) => {
      const roomAr = ar.pricing.rooms[i] || room;
      const badge = room.earlyBirdExclusive
        ? `<span class="mor-price-card__badge"${bi('Early Bird · first 10', 'حصري · أول 10')}>` +
          `${esc('Early Bird · first 10')}</span>`
        : '';
      const note = roomAr.note || room.note;
      const noteHtml = note
        ? `<p class="mor-price-card__note"${bi(room.note, roomAr.note)}>${esc(room.note)}</p>`
        : `<p class="mor-price-card__note mor-price-card__note--empty" aria-hidden="true"></p>`;
      return `<article class="mor-price-card reveal" id="mor-room-${esc(room.id)}">
        <div class="mor-price-card__badge-slot">${badge}</div>
        <h3 class="mor-price-card__name"${bi(room.name, roomAr.name)}>${esc(room.name)}</h3>
        <p class="mor-price-card__prices">
          <span class="mor-price-card__now">$${room.earlyBird.toLocaleString('en-US')}</span>
          <span class="mor-price-card__was">$${room.listPrice.toLocaleString('en-US')}</span>
        </p>
        <p class="mor-price-card__per"${bi(en.pricing.perPerson, ar.pricing.perPerson)}>${esc(en.pricing.perPerson)}</p>
        ${noteHtml}
        <a href="#mor-register" class="btn mor-btn mor-btn--gold mor-price-card__cta" data-mor-room="${esc(room.id)}"${bi(en.register.button, ar.register.button)}>${esc(en.register.button)}</a>
      </article>`;
    })
    .join('\n');

  const roomOptions = en.pricing.rooms
    .map((room, i) => {
      const roomAr = ar.pricing.rooms[i] || room;
      return `<label class="mor-form__room-card">
        <input type="radio" name="roomId" value="${esc(room.id)}" required>
        <span class="mor-form__room-inner">
          <span class="mor-form__room-name"${bi(room.name, roomAr.name)}>${esc(room.name)}</span>
          <span class="mor-form__room-price" dir="ltr">$${room.earlyBird.toLocaleString('en-US')}</span>
        </span>
      </label>`;
    })
    .join('\n');

  const regPs = en.registration.paragraphs
    .map((p, i) => pBlock(p, ar.registration.paragraphs[i] || ''))
    .join('\n');
  const cancelItems = en.cancellation.paragraphs
    .map((p, i) => liBlock(p, ar.cancellation.paragraphs[i] || ''))
    .join('\n');

  const includes = en.pricing.includes
    .map((item, i) => liBlock(item, ar.pricing.includes[i] || item))
    .join('\n');
  const excludes = en.pricing.excludes
    .map((item, i) => liBlock(item, ar.pricing.excludes[i] || item))
    .join('\n');

  const gallery = MOROCCO_IMAGES.gallery
    .map(
      (src, i) =>
        `<figure class="mor-gallery__item mor-gallery__item--${(i % 4) + 1}"><img src="${src}" alt="" width="900" height="675" loading="lazy" decoding="async" data-en-alt="Morocco retreat ${i + 1}" data-ar-alt="ريتريت المغرب ${i + 1}"></figure>`,
    )
    .join('\n');

  return `<main id="top" class="mor-page ny-inner">
  <section class="mor-hero" aria-labelledby="mor-hero-title">
    <div class="mor-hero__media" aria-hidden="true">
      <img class="mor-hero__img" src="${MOROCCO_IMAGES.hero}" alt="" width="1600" height="1067" decoding="async" fetchpriority="high"${bi('Morocco women\'s retreat — Atlas foothills', 'ريتريت نسائي في المغرب — سفوح الأطلس')}>
    </div>
    <div class="mor-hero__pattern" aria-hidden="true"></div>
    <div class="mor-hero__scrim" aria-hidden="true"></div>
    <a href="/retreats" class="mor-back mor-hero__back"${bi('Retreats', 'الرحلات')}>Retreats</a>
    <div class="container mor-hero__frame">
      <div class="mor-hero__panel">
        <div class="mor-hero__meta">
          <p class="mor-hero__eyebrow"${bi(en.hero.eyebrow, ar.hero.eyebrow)}>${esc(en.hero.eyebrow)}</p>
          <p class="mor-hero__badge"${bi(en.hero.badge, ar.hero.badge)}>${esc(en.hero.badge)}</p>
        </div>
        <h1 id="mor-hero-title" class="mor-hero__title">
          <span${bi(en.hero.titleLine, ar.hero.titleLine)}>${esc(en.hero.titleLine)}</span>
        </h1>
        <p class="mor-hero__title-en"${bi(en.hero.titleEn, ar.hero.titleEn)}>${esc(en.hero.titleEn)}</p>
        <p class="mor-hero__dates"${bi(en.hero.dates, ar.hero.dates)}>${esc(en.hero.dates)}</p>
        <p class="mor-hero__subtitle"${bi(en.hero.subtitle, ar.hero.subtitle)}>${esc(en.hero.subtitle)}</p>
        <div class="mor-hero__actions">
          <a href="#mor-register" class="btn mor-btn mor-btn--primary"${bi('Choose your room', 'اختاري غرفتكِ')}>Choose your room</a>
          <a href="#mor-program" class="btn mor-btn mor-btn--ghost"${bi('View program', 'البرنامج')}>View program</a>
        </div>
      </div>
    </div>
  </section>

  <section class="mor-section" aria-labelledby="mor-about-heading">
    <div class="container mor-split reveal">
      <div class="mor-split__copy">
        <span class="mor-kicker"${bi('The retreat', 'الخلوة')}>The retreat</span>
        <h2 id="mor-about-heading" class="display-l"${bi(en.about.heading, ar.about.heading)}>${esc(en.about.heading)}</h2>
        <div class="mor-prose">${aboutPs}</div>
      </div>
      <figure class="mor-split__media mor-split__media--portrait editorial-image">
        <img class="mor-about__img" src="${MOROCCO_IMAGES.about}" alt="" width="900" height="1200" loading="lazy" decoding="async">
      </figure>
    </div>
  </section>

  <section class="mor-section mor-section--sand" aria-labelledby="mor-why-heading">
    <div class="container reveal">
      <h2 id="mor-why-heading" class="display-l mor-section__title"${bi(en.whyMorocco.heading, ar.whyMorocco.heading)}>${esc(en.whyMorocco.heading)}</h2>
      <div class="mor-prose mor-prose--center">${whyPs}</div>
    </div>
    <div class="container mor-duo reveal">
      <figure class="mor-duo__item"><img src="${MOROCCO_IMAGES.culture}" alt="" width="800" height="1000" loading="lazy" decoding="async"></figure>
      <figure class="mor-duo__item"><img src="${MOROCCO_IMAGES.atlas}" alt="" width="800" height="1000" loading="lazy" decoding="async"></figure>
    </div>
  </section>

  <section class="mor-section mor-section--venue" aria-labelledby="mor-venue-heading">
    <div class="container mor-split mor-split--reverse reveal">
      <figure class="mor-split__media mor-split__media--portrait editorial-image">
        <img src="${MOROCCO_IMAGES.venue}" alt="" width="900" height="1200" loading="lazy" decoding="async">
      </figure>
      <div class="mor-split__copy">
        <span class="mor-kicker"${bi('The venue', 'المكان')}>The venue</span>
        <h2 id="mor-venue-heading" class="display-l"${bi(en.venue.heading, ar.venue.heading)}>${esc(en.venue.heading)}</h2>
        <div class="mor-prose">${venuePs}</div>
      </div>
    </div>
  </section>

  <section class="mor-section mor-section--pattern" aria-labelledby="mor-pillars-heading">
    <div class="container">
      <h2 id="mor-pillars-heading" class="display-l mor-section__title reveal"${bi(en.pillars.heading, ar.pillars.heading)}>${esc(en.pillars.heading)}</h2>
      <div class="mor-pillar-grid">${pillars}</div>
    </div>
  </section>

  <section class="mor-section" aria-labelledby="mor-culture-heading">
    <div class="container">
      <h2 id="mor-culture-heading" class="display-l mor-section__title reveal"${bi(en.culture.heading, ar.culture.heading)}>${esc(en.culture.heading)}</h2>
      <div class="mor-culture-grid">${cultureItems}</div>
    </div>
    <div class="mor-gallery-shell reveal">
      <p class="mor-gallery__hint"${bi(en.culture.gallerySwipeHint || '', ar.culture.gallerySwipeHint || '')}>${esc(en.culture.gallerySwipeHint || '')}</p>
      <div class="mor-gallery mor-gallery--film">${gallery}</div>
    </div>
  </section>

  <section class="mor-section mor-section--program" id="mor-program" aria-labelledby="mor-program-heading">
    <div class="container">
      <header class="mor-program-head reveal">
        <h2 id="mor-program-heading" class="display-l"${bi(en.program.heading, ar.program.heading)}>${esc(en.program.heading)}</h2>
        <p class="body-l"${bi(en.program.subheading, ar.program.subheading)}>${esc(en.program.subheading)}</p>
      </header>
      <div class="mor-days">${programDays}</div>
    </div>
  </section>

  <section class="mor-section" aria-labelledby="mor-takeaways-heading">
    <div class="container mor-split reveal">
      <div class="mor-split__copy">
        <h2 id="mor-takeaways-heading" class="display-m"${bi(en.takeaways.heading, ar.takeaways.heading)}>${esc(en.takeaways.heading)}</h2>
        <ul class="mor-checklist">${takeaways}</ul>
      </div>
      <div class="mor-split__copy">
        <h2 class="display-m"${bi(en.forWhom.heading, ar.forWhom.heading)}>${esc(en.forWhom.heading)}</h2>
        <div class="mor-prose">${forWhomPs}</div>
      </div>
    </div>
  </section>

  <section class="mor-section mor-section--sand" aria-labelledby="mor-nawal-heading">
    <div class="container mor-letter reveal">
      <h2 id="mor-nawal-heading" class="display-m"${bi(en.nawal.heading, ar.nawal.heading)}>${esc(en.nawal.heading)}</h2>
      <p class="mor-letter__bio"${bi(en.nawal.bio, ar.nawal.bio)}>${esc(en.nawal.bio)}</p>
      <h3 class="mor-letter__h"${bi(en.nawal.letterHeading, ar.nawal.letterHeading)}>${esc(en.nawal.letterHeading)}</h3>
      <div class="mor-letter__body">${letterPs}</div>
    </div>
  </section>

  <section class="mor-section" id="mor-pricing" aria-labelledby="mor-pricing-heading">
    <div class="container reveal">
      <h2 id="mor-pricing-heading" class="display-l mor-section__title"${bi(en.pricing.heading, ar.pricing.heading)}>${esc(en.pricing.heading)}</h2>
      <p class="mor-pricing-note"${bi(en.pricing.earlyBirdNote, ar.pricing.earlyBirdNote)}>${esc(en.pricing.earlyBirdNote)}</p>
      <div class="mor-price-grid">${pricingCards}</div>
      <div class="mor-includes-grid">
        <div>
          <h3 class="display-m"${bi(en.pricing.includesHeading, ar.pricing.includesHeading)}>${esc(en.pricing.includesHeading)}</h3>
          <ul class="mor-checklist">${includes}</ul>
        </div>
        <div>
          <h3 class="display-m"${bi(en.pricing.excludesHeading, ar.pricing.excludesHeading)}>${esc(en.pricing.excludesHeading)}</h3>
          <ul class="mor-checklist mor-checklist--muted">${excludes}</ul>
          <h3 class="display-m mor-mt"${bi(en.pricing.travelHeading, ar.pricing.travelHeading)}>${esc(en.pricing.travelHeading)}</h3>
          <p${bi(en.pricing.travel, ar.pricing.travel)}>${esc(en.pricing.travel)}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="mor-section mor-section--sand" id="mor-register" aria-labelledby="mor-register-heading">
    <div class="container mor-register reveal">
      <div class="mor-register__copy">
        <h2 id="mor-register-heading" class="display-m mor-register__title"${bi(en.form.heading, ar.form.heading)}>${esc(en.form.heading)}</h2>
        <p class="mor-register__intro"${bi(en.form.intro, ar.form.intro)}>${esc(en.form.intro)}</p>
        <form id="morRegisterForm" class="mor-form" novalidate data-mor-deposit-usd="${MOROCCO_DEPOSIT_USD}" data-mor-item-id="morocco">
          <fieldset class="mor-form__field mor-form__rooms" id="mor-form-rooms">
            <legend${bi(en.form.roomLegend, ar.form.roomLegend)}>${esc(en.form.roomLegend)}</legend>
            <div class="mor-form__room-grid">${roomOptions}</div>
            <p class="mor-form__error" data-field="roomId" role="alert" hidden></p>
          </fieldset>
          <div class="mor-form__field">
            <label for="morFullName"${bi(en.form.fullName, ar.form.fullName)}>${esc(en.form.fullName)}</label>
            <input type="text" id="morFullName" name="fullName" required autocomplete="name">
            <p class="mor-form__error" data-field="fullName" role="alert" hidden></p>
          </div>
          <div class="mor-form__field">
            <label for="morPhone"${bi(en.form.phone, ar.form.phone)}>${esc(en.form.phone)}</label>
            <input type="tel" id="morPhone" name="phone" required autocomplete="tel" inputmode="tel" dir="ltr">
            <p class="mor-form__error" data-field="phone" role="alert" hidden></p>
          </div>
          <div class="mor-form__grid">
            <div class="mor-form__field">
              <label for="morEmail"${bi(en.form.email, ar.form.email)}>${esc(en.form.email)}</label>
              <input type="email" id="morEmail" name="email" autocomplete="email" inputmode="email">
            </div>
            <div class="mor-form__field">
              <label for="morCity"${bi(en.form.city, ar.form.city)}>${esc(en.form.city)}</label>
              <input type="text" id="morCity" name="city" autocomplete="address-level2">
            </div>
          </div>
          <div class="mor-form__field">
            <label for="morNote"${bi(en.form.note, ar.form.note)}>${esc(en.form.note)}</label>
            <textarea id="morNote" name="message" rows="3"></textarea>
          </div>
          <div id="hypPayMethodsMount" class="hyp-pay-methods-mount mor-form__hyp"></div>
          <button type="submit" class="btn mor-btn mor-btn--gold mor-form__submit"${bi(
            `Register & pay ${MOR_DEPOSIT_LABEL} deposit securely`,
            `سجّلي وادفعي عربون ${MOR_DEPOSIT_LABEL} بأمان`,
          )}>Register & pay ${esc(MOR_DEPOSIT_LABEL)} deposit securely</button>
          <p class="mor-form__trust"${bi(en.form.trust, ar.form.trust)}>${esc(en.form.trust)}</p>
          <p class="mor-form__status" data-form-status hidden role="status"></p>
        </form>
        <p class="mor-form__success" data-form-success hidden role="status"${bi(en.form.success, ar.form.success)}>${esc(en.form.success)}</p>
      </div>
    </div>
  </section>

  <section class="mor-section mor-section--sand" aria-labelledby="mor-registration-heading">
    <div class="container mor-policies reveal">
      <div class="mor-policy">
        <h2 id="mor-registration-heading" class="display-m"${bi(en.registration.heading, ar.registration.heading)}>${esc(en.registration.heading)}</h2>
        <div class="mor-prose">${regPs}</div>
      </div>
      <div class="mor-policy">
        <h2 id="mor-cancellation-heading" class="display-m"${bi(en.cancellation.heading, ar.cancellation.heading)}>${esc(en.cancellation.heading)}</h2>
        <ul class="mor-checklist mor-policy__list">${cancelItems}</ul>
      </div>
    </div>
  </section>

  <section class="mor-final mor-section mor-section--sand" aria-labelledby="mor-final-heading">
    <div class="container mor-final__inner reveal">
      <h2 id="mor-final-heading" class="display-l mor-final__title"${bi(en.closing.heading, ar.closing.heading)}>${esc(en.closing.heading)}</h2>
    </div>
  </section>
</main>`;
}

export { MOROCCO_TITLE };