import LegacyPage from '@/components/LegacyPage';
import {
  loadNewYearFeaturesContent,
  isNewYearFeaturesContentReady,
} from '@/lib/localRetreats/loadNewYearFeaturesContent.js';
import {
  isNewYearFeaturesRegistrationOpen,
  renderNewYearFeaturesHtml,
} from '@/lib/localRetreats/renderNewYearFeaturesHtml.js';
import { NYF_IMAGES, NYF_TITLE } from '@/lib/localRetreats/newYearFeaturesImages.js';
import { buildLegacyRenderedHtml, PUBLIC_PAGE_DEFAULTS } from '@/lib/publicPage.js';

export const revalidate = 0;

export function generateMetadata() {
  const content = loadNewYearFeaturesContent();
  const ready = isNewYearFeaturesContentReady(content);
  return {
    title: `${NYF_TITLE.en} | Local Retreats | Nawal Yoga`,
    description: ready
      ? content.en.intro.paragraphs[0]?.slice(0, 160)
      : 'Women’s year-end day retreat with Nawal Yoga — vision board, yoga & sound healing.',
    openGraph: {
      title: `${NYF_TITLE.en} | Nawal Yoga`,
      images: [{ url: NYF_IMAGES.hero.replace(/^\//, ''), width: 1600, height: 1200 }],
    },
  };
}

const pendingHtml = `
<main class="ny-inner str-page str-page--pending">
  <section class="ny-section">
    <div class="container">
      <a href="/local-retreats" class="str-back" data-en="Local Retreats" data-ar="خلوات محلية">Local Retreats</a>
      <h1 class="display-xl" data-en="${NYF_TITLE.en}" data-ar="${NYF_TITLE.ar}">${NYF_TITLE.en}</h1>
      <p class="body-l" data-en="Program content is being finalized. Please check back soon." data-ar="محتوى البرنامج قيد الإعداد. عودي قريباً.">Program content is being finalized. Please check back soon.</p>
    </div>
  </section>
</main>`;

export default function NewYearFeaturesPage() {
  const content = loadNewYearFeaturesContent();
  const ready = isNewYearFeaturesContentReady(content);
  const registrationOpen = ready && isNewYearFeaturesRegistrationOpen();
  const pageHtml = ready ? renderNewYearFeaturesHtml(content) : pendingHtml;
  const prebuiltHtml = buildLegacyRenderedHtml(pageHtml, { currentNav: 'local-retreats' });

  return (
    <LegacyPage
      lang={PUBLIC_PAGE_DEFAULTS.lang}
      dir={PUBLIC_PAGE_DEFAULTS.dir}
      bodyClassName=""
      styles={
        ready && registrationOpen
          ? ['/css/space-to-return.css', '/legacy/css/hyp-pay-methods.css']
          : ['/css/space-to-return.css']
      }
      scripts={
        ready
          ? registrationOpen
            ? [
                { src: '/legacy/js/i18n.js' },
                { src: '/legacy/js/hyp-pay-method-picker.js' },
                { src: '/legacy/js/new-year-features-pay.js' },
                { src: '/legacy/js/new-year-features-registration.js' },
              ]
            : [{ src: '/legacy/js/i18n.js' }]
          : []
      }
      html={pageHtml}
      prebuiltHtml={prebuiltHtml}
      currentNav="local-retreats"
    />
  );
}