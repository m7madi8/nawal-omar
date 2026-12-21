import DubaiRetreatClient from '@/components/dubai/DubaiRetreatClient';
import { DUBAI_CONTENT } from '@/lib/dubai/content';
import { DUBAI_IMAGES } from '@/lib/dubai/images';

export const revalidate = 0;

export function generateMetadata() {
  const title = `${DUBAI_CONTENT.hero.latinTitle} · ${DUBAI_CONTENT.hero.arabicTitle}`;
  const description = DUBAI_CONTENT.hero.subtitle;
  const ogImage = DUBAI_IMAGES.heroAerialDomes.primary.replace(/^\//, '');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      locale: 'ar',
      images: [{ url: ogImage, alt: '' }],
    },
  };
}

export default function DubaiRetreatPage() {
  return <DubaiRetreatClient />;
}