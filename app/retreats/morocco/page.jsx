import LegacyPage from '@/components/LegacyPage';
import { loadMoroccoContent, isMoroccoContentReady } from '@/lib/retreats/loadMoroccoContent.js';
import { renderMoroccoRetreatHtml } from '@/lib/retreats/renderMoroccoRetreatHtml.js';
import { MOROCCO_IMAGES, MOROCCO_TITLE } from '@/lib/retreats/moroccoImages.js';
import { buildLegacyRenderedHtml, PUBLIC_PAGE_DEFAULTS } from '@/lib/publicPage.js';

export const revalidate = 0;

export function generateMetadata() {
  return {
    title: `${MOROCCO_TITLE.en} | Morocco Retreat 2027 | Nawal Yoga`,
    description:
      'Women\'s Morocco retreat May 2027 — The Art of Becoming. Six days of yoga, neuroscience, culture, and self-discovery in the Atlas foothills with Nawal Omar.',
    openGraph: {
      title: 'Morocco 2027 · The Art of Becoming | Nawal Yoga',
      images: [{ url: MOROCCO_IMAGES.hero.replace(/^\//, ''), width: 1600, height: 1067 }],
    },
  };
}

const pendingHtml = `
<main class="mor-page ny-inner">
  <section class="mor-section">
    <div class="container">
      <a href="/retreats" class="mor-back" data-en="Retreats" data-ar="الرحلات">Retreats</a>
      <h1 class="display-xl" data-en="${MOROCCO_TITLE.en}" data-ar="${MOROCCO_TITLE.ar}">${MOROCCO_TITLE.en}</h1>
      <p class="body-l" data-en="Page content is being prepared." data-ar="محتوى الصفحة قيد الإعداد.">Page content is being prepared.</p>
    </div>
  </section>
</main>`;

export default function MoroccoRetreatPage() {
  const content = loadMoroccoContent();
  const ready = isMoroccoContentReady(content);
  const pageHtml = ready ? renderMoroccoRetreatHtml(content) : pendingHtml;
  const prebuiltHtml = buildLegacyRenderedHtml(pageHtml, { currentNav: 'retreats' });

  return (
    <LegacyPage
      lang={PUBLIC_PAGE_DEFAULTS.lang}
      dir={PUBLIC_PAGE_DEFAULTS.dir}
      bodyClassName=""
      styles={ready ? ['/css/morocco-retreat.css', '/legacy/css/hyp-pay-methods.css'] : []}
      scripts={
        ready
          ? [
              { src: '/legacy/js/i18n.js' },
              { src: '/legacy/js/retreat-request-submit.js' },
              { src: '/legacy/js/hyp-pay-method-picker.js' },
              { src: '/legacy/js/morocco-deposit-pay.js' },
              { src: '/legacy/js/morocco-retreat.js' },
              { src: '/legacy/js/morocco-registration.js' },
            ]
          : []
      }
      html={pageHtml}
      prebuiltHtml={prebuiltHtml}
      currentNav="retreats"
    />
  );
}