import LegacyPage from '@/components/LegacyPage';
import { STR_IMAGES, STR_TITLE } from '@/lib/localRetreats/spaceToReturnImages.js';
import { NYF_IMAGES, NYF_TITLE } from '@/lib/localRetreats/newYearFeaturesImages.js';
import { isSpaceToReturnContentReady } from '@/lib/localRetreats/loadSpaceToReturnContent.js';
import { loadSpaceToReturnContent } from '@/lib/localRetreats/loadSpaceToReturnContent.js';
import {
  isNewYearFeaturesContentReady,
  loadNewYearFeaturesContent,
} from '@/lib/localRetreats/loadNewYearFeaturesContent.js';
import { isNewYearFeaturesRegistrationOpen } from '@/lib/localRetreats/renderNewYearFeaturesHtml.js';
import { STR_PUBLIC_LISTED } from '@/lib/localRetreats/spaceToReturnCommerce.js';
import { buildLegacyRenderedHtml, PUBLIC_PAGE_DEFAULTS } from '@/lib/publicPage.js';

export const revalidate = 0;

export const metadata = {
  title: 'Local Retreats',
  description:
    'Local retreats with Nawal Yoga — programs close to home.',
};

function escAttr(s) {
  return String(s).replace(/"/g, '&quot;');
}

function buildLocalRetreatsHubHtml() {
  const strContent = loadSpaceToReturnContent();
  const contentReady = isSpaceToReturnContentReady(strContent);
  const cardTeaserEn = contentReady ? strContent.en.hero.dateDuration : '';
  const cardTeaserAr = contentReady ? strContent.ar.hero.dateDuration : '';

  const nyfContent = loadNewYearFeaturesContent();
  const nyfReady = isNewYearFeaturesContentReady(nyfContent);
  const nyfTeaserEn = nyfReady ? nyfContent.en.hero.dateDuration : '';
  const nyfTeaserAr = nyfReady ? nyfContent.ar.hero.dateDuration : '';
  const nyfSoldOut = nyfReady && !isNewYearFeaturesRegistrationOpen();
  const showNyfCard = nyfReady;
  const showStrCard = STR_PUBLIC_LISTED && contentReady;
  const doorSeq = (n) => String(n).padStart(2, '0');
  let doorIndex = 0;
  const nextDoorNum = () => doorSeq(++doorIndex);

  return `
<main class="ny-inner ny-world inner-retreats-hub">
  <section class="ny-world-hero" aria-labelledby="local-retreats-title">
    <div class="ny-world-hero__media" aria-hidden="true">
      <img class="inner-retreats-hub__hero-img" src="/media/local-retreats/hero.jpg" alt="" width="1600" height="1067" decoding="async" fetchpriority="high" data-en-alt="Local retreats with Nawal Yoga" data-ar-alt="خلوات محلية مع نوال يوغا">
    </div>
    <div class="ny-world-hero__scrim" aria-hidden="true"></div>
    <div class="ny-world-hero__inner container">
      <a href="/" class="ny-world-hero__back" data-en="Back home" data-ar="العودة للرئيسية">Back home</a>
      <span class="eyebrow" data-en="02 — Stillness · Depth · Return" data-ar="٠٢ — سكون · عمق · عودة">02 — Stillness · Depth · Return</span>
      <h1 id="local-retreats-title" class="display-xl ny-world-hero__title" data-en="Local Retreats" data-ar="خلوات محلية">Local Retreats</h1>
      <p class="body-l ny-world-hero__lead" data-en="Local programs close to home — held in quiet, shared when the time is right." data-ar="برامج محلية قريبة منك — تُصاغ بهدوء، وتُعرَض حين يحين وقتها.">Local programs close to home — held in quiet, shared when the time is right.</p>
    </div>
  </section>

  <section class="ny-section ny-world-list" aria-labelledby="local-retreats-programs-heading">
    <div class="container">
      <h2 id="local-retreats-programs-heading" class="retreats-hub-section-title" data-en="Programs" data-ar="البرامج">Programs</h2>
      <div class="ny-door-grid">
        ${
          showStrCard
            ? `<a href="/local-retreats/a-space-to-return" class="ny-door str-hub-card reveal" aria-labelledby="str-card-title">
          <div class="ny-door__media" aria-hidden="true">
            <img class="str-hub-card__img" src="${STR_IMAGES.cardCover}" alt="" width="1600" height="1200" loading="lazy" decoding="async" data-en-alt="${escAttr(STR_TITLE.en)}" data-ar-alt="${escAttr(STR_TITLE.ar)}">
          </div>
          <div class="ny-door__scrim" aria-hidden="true"></div>
          <span class="ny-door__num" aria-hidden="true">${nextDoorNum()}</span>
          <div class="ny-door__copy">
            <span class="eyebrow" data-en="Local retreat" data-ar="خلوة محلية">Local retreat</span>
            <h2 id="str-card-title" class="ny-door__title" data-en="${escAttr(STR_TITLE.en)}" data-ar="${escAttr(STR_TITLE.ar)}">${STR_TITLE.en}</h2>
            <p class="ny-door__text" data-en="${escAttr(cardTeaserEn)}" data-ar="${escAttr(cardTeaserAr)}">${cardTeaserEn}</p>
            <span class="ny-door__cta" data-en="Explore the retreat" data-ar="استكشفي الخلوة">Explore the retreat</span>
          </div>
        </a>`
            : ''
        }
        ${
          showNyfCard
            ? `<a href="/local-retreats/new-year-features" class="ny-door nyf-hub-card reveal" aria-labelledby="nyf-card-title">
          <div class="ny-door__media" aria-hidden="true">
            <img class="str-hub-card__img nyf-hub-card__img" src="${NYF_IMAGES.cardCover}" alt="" width="1600" height="1200" loading="lazy" decoding="async" data-en-alt="${escAttr(NYF_TITLE.en + ', Slowness — Kibbutz Moran')}" data-ar-alt="${escAttr(NYF_TITLE.ar + ' — Slowness — Kibbutz Moran')}">
          </div>
          <div class="ny-door__scrim" aria-hidden="true"></div>
          <span class="ny-door__num" aria-hidden="true">${nextDoorNum()}</span>
          <div class="ny-door__copy">
            <span class="eyebrow" data-en="Local retreat · Women only" data-ar="خلوة محلية · نسائية">Local retreat · Women only</span>
            ${nyfSoldOut ? '<span class="str-sold-badge ny-door__sold" data-en="Fully booked" data-ar="العدد اكتمل">Fully booked</span>' : ''}
            <h2 id="nyf-card-title" class="ny-door__title" data-en="${escAttr(NYF_TITLE.en)}" data-ar="${escAttr(NYF_TITLE.ar)}">${NYF_TITLE.en}</h2>
            <p class="ny-door__text" data-en="${escAttr(nyfTeaserEn)}" data-ar="${escAttr(nyfTeaserAr)}">${nyfTeaserEn}</p>
            <span class="ny-door__cta" data-en="${nyfSoldOut ? 'View details' : 'Explore the retreat'}" data-ar="${nyfSoldOut ? 'التفاصيل' : 'استكشفي الخلوة'}">${nyfSoldOut ? 'View details' : 'Explore the retreat'}</span>
          </div>
        </a>`
            : ''
        }
      </div>
    </div>
  </section>
</main>
`;
}

export default function Page() {
  const pageHtml = buildLocalRetreatsHubHtml();
  const prebuiltHtml = buildLegacyRenderedHtml(pageHtml, { currentNav: 'local-retreats' });

  return (
    <LegacyPage
      lang={PUBLIC_PAGE_DEFAULTS.lang}
      dir={PUBLIC_PAGE_DEFAULTS.dir}
      bodyClassName=""
      styles={['/legacy/css/inner-retreats.css', '/legacy/css/retreats-hub.css']}
      scripts={[]}
      inlineScripts={[]}
      html={pageHtml}
      prebuiltHtml={prebuiltHtml}
      currentNav="local-retreats"
    />
  );
}