'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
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

function galleryScrollRatio(el) {
  const max = el.scrollWidth - el.clientWidth;
  if (max <= 0) return { ratio: 0, atStart: true, atEnd: true };
  const rtl = document.documentElement.dir === 'rtl';
  let traveled = el.scrollLeft;
  if (rtl) {
    if (traveled <= 0) traveled = Math.abs(traveled);
    else traveled = max - traveled;
  }
  const ratio = Math.min(1, Math.max(0, traveled / max));
  return { ratio, atStart: ratio <= 0.02, atEnd: ratio >= 0.98 };
}

function activeCardIndex(el) {
  const cards = el.querySelectorAll('.dx-gallery-card');
  if (!cards.length) return 0;
  const rtl = document.documentElement.dir === 'rtl';
  const focal = rtl
    ? el.scrollWidth - el.scrollLeft - el.clientWidth / 2
    : el.scrollLeft + el.clientWidth / 2;
  let best = 0;
  let bestDist = Infinity;
  cards.forEach((card, index) => {
    const center = card.offsetLeft + card.offsetWidth / 2;
    const dist = Math.abs(focal - center);
    if (dist < bestDist) {
      bestDist = dist;
      best = index;
    }
  });
  return best;
}

function snapToNearest(el) {
  const cards = el.querySelectorAll('.dx-gallery-card');
  if (!cards.length) return;
  const index = activeCardIndex(el);
  cards[index]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

export default function DubaiGallery() {
  const scrollRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, pointerId: null });
  const [meter, setMeter] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const isScrollMode = useRef(false);

  const sync = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollable = el.scrollWidth > el.clientWidth + 4;
    isScrollMode.current = scrollable;
    if (scrollable) {
      const { ratio } = galleryScrollRatio(el);
      setMeter(ratio);
      setActiveIndex(activeCardIndex(el));
    } else {
      setMeter(1);
      setActiveIndex(0);
    }
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return undefined;

    sync();
    const onScroll = () => sync();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', sync);

    const onPointerDown = (e) => {
      if (!isScrollMode.current) return;
      if (e.pointerType === 'touch') return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragRef.current = {
        active: true,
        startX: e.clientX,
        startScroll: el.scrollLeft,
        pointerId: e.pointerId,
      };
      el.setPointerCapture(e.pointerId);
      el.classList.add('is-dragging');
    };

    const onPointerMove = (e) => {
      const drag = dragRef.current;
      if (!drag.active) return;
      const walk = e.clientX - drag.startX;
      el.scrollLeft = drag.startScroll - walk;
    };

    const endDrag = () => {
      const drag = dragRef.current;
      if (!drag.active) return;
      drag.active = false;
      el.classList.remove('is-dragging');
      if (drag.pointerId != null) {
        try {
          el.releasePointerCapture(drag.pointerId);
        } catch {
          /* released */
        }
      }
      snapToNearest(el);
      sync();
    };

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);

    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', sync);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', endDrag);
      el.removeEventListener('pointercancel', endDrag);
    };
  }, [sync]);

  const a11y = c.a11y;

  return (
    <div className="dx-gallery-rail" data-dx-gallery>
      <div
        ref={scrollRef}
        className="dx-gallery-scroll"
        data-dx-gallery-scroll
        tabIndex={0}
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
      <div className="dx-gallery-rail__dots" aria-hidden="true">
        {items.map((item, index) => (
          <span
            key={item.key}
            className={`dx-gallery-rail__dot${index === activeIndex ? ' is-active' : ''}`}
          />
        ))}
      </div>
      <div className="dx-gallery-rail__meter dx-gallery-rail__meter--desktop" aria-hidden="true">
        <span className="dx-gallery-rail__meter-fill" style={{ transform: `scaleX(${meter})` }} />
      </div>
    </div>
  );
}