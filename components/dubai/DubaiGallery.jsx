'use client';

import { DUBAI_CONTENT as c } from '@/lib/dubai/content';
import { DUBAI_IMAGES } from '@/lib/dubai/images';
import DubaiImage from '@/components/dubai/DubaiImage';

const galleryKeyMap = {
  roomInterior: DUBAI_IMAGES.roomInterior,
  walkway: DUBAI_IMAGES.walkway,
  aerialOverview: DUBAI_IMAGES.aerialOverview,
  seasideSeating: DUBAI_IMAGES.seasideSeating,
  mangroveView: DUBAI_IMAGES.mangroveView,
  lahzatikWomanHammock: DUBAI_IMAGES.lahzatikWomanHammock,
  deckByNight: DUBAI_IMAGES.deckByNight,
  domesNightGlow: DUBAI_IMAGES.domesNightGlow,
};

const items = c.slowDown.gallery;

export default function DubaiGallery() {
  const a11y = c.a11y;

  return (
    <div className="dx-gallery-rail" data-dx-gallery>
      <div
        className="dx-gallery-scroll"
        data-dx-gallery-scroll
        role="region"
        aria-label={a11y.galleryRegion}
      >
        {items.map((item) => (
          <figure key={item.key} className="dx-gallery-card dx-reveal">
            <div className="dx-gallery-card__visual">
              <div className="dx-gallery-card__frame">
                <DubaiImage
                  slot={galleryKeyMap[item.key]}
                  alt={item.caption}
                  layout="fill"
                  fit="cover"
                  loading="eager"
                  sizes="(max-width: 767px) 52vw, (max-width: 1099px) 32vw, 280px"
                />
              </div>
            </div>
            <figcaption className="dx-gallery-card__cap">{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}