'use client';

import { useCallback, useEffect, useState } from 'react';
import { DUBAI_CONTENT as c } from '@/lib/dubai/content';
import { DUBAI_IMAGES } from '@/lib/dubai/images';
import DubaiImage from '@/components/dubai/DubaiImage';

const dayImageMap = {
  walkway: DUBAI_IMAGES.walkway,
  domeSunset: DUBAI_IMAGES.domeSunset,
  deckPoolDaybed: DUBAI_IMAGES.deckPoolDaybed,
};

function parseDayIndexFromHash() {
  if (typeof window === 'undefined') return 0;
  const match = window.location.hash.match(/^#dx-day-(\d)$/);
  if (!match) return 0;
  const index = Number.parseInt(match[1], 10);
  return Number.isFinite(index) ? index : 0;
}

export default function DubaiItinerary() {
  const days = c.itinerary.days;
  const [active, setActive] = useState(0);

  const selectDay = useCallback((index) => {
    setActive(index);
    const id = `dx-day-${index}`;
    if (window.location.hash !== `#${id}`) {
      history.replaceState(null, '', `#${id}`);
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const index = parseDayIndexFromHash();
      if (index >= 0 && index < days.length) setActive(index);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [days.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      const target = e.target;
      if (target?.closest && !target.closest('[data-dx-itin]')) return;
      const rtl = document.documentElement.dir === 'rtl';
      let next = active;
      if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = days.length - 1;
      else if (e.key === 'ArrowRight') next = rtl ? active - 1 : active + 1;
      else if (e.key === 'ArrowLeft') next = rtl ? active + 1 : active - 1;
      next = Math.min(days.length - 1, Math.max(0, next));
      if (next !== active) {
        e.preventDefault();
        selectDay(next);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, days.length, selectDay]);

  return (
    <section className="dx-scene dx-scene--dark dx-itinerary" id="dx-days" aria-labelledby="dx-itin-heading">
      <div className="dx-scene__inner">
        <p id="dx-itin-heading" className="dx-itin__eyebrow dx-reveal">
          {c.a11y.itineraryLabel}
        </p>

        <div className="dx-itin" data-dx-itin>
          <div className="dx-itin__nav" role="tablist" aria-label={c.a11y.itineraryDays}>
            {days.map((day, dayIndex) => (
              <button
                key={day.date}
                type="button"
                id={`dx-itin-tab-${dayIndex}`}
                className="dx-itin__tab dx-reveal"
                role="tab"
                aria-selected={active === dayIndex}
                aria-controls={`dx-day-${dayIndex}`}
                tabIndex={active === dayIndex ? 0 : -1}
                onClick={() => selectDay(dayIndex)}
              >
                <span className="dx-itin__tab-date">{day.date}</span>
                <span className="dx-itin__tab-name">{day.name}</span>
              </button>
            ))}
          </div>

          {days.map((day, dayIndex) => (
            <article
              key={day.date}
              id={`dx-day-${dayIndex}`}
              className={`dx-itin__panel dx-reveal${active === dayIndex ? ' is-active' : ''}`}
              role="tabpanel"
              aria-labelledby={`dx-itin-tab-${dayIndex}`}
              hidden={active !== dayIndex}
            >
              <header className="dx-itin__intro">
                <div className="dx-itin__intro-media dx-media-frame">
                  <DubaiImage
                    slot={dayImageMap[day.imageKey]}
                    alt=""
                    sizes="(max-width: 899px) 92vw, 340px"
                  />
                </div>
                <div className="dx-itin__intro-copy">
                  <h2 className="dx-itin__title">{day.name}</h2>
                  <p className="dx-itin__date-line">{day.date}</p>
                  <p className="dx-itin__desc">{day.description}</p>
                </div>
              </header>

              <ol className="dx-itin__timeline">
                {day.schedule.map((row, rowIndex) => {
                  if (!row.time) {
                    return (
                      <li key={`${day.date}-note-${rowIndex}`} className="dx-itin__whisper">
                        {row.text}
                      </li>
                    );
                  }
                  return (
                    <li key={`${day.date}-${rowIndex}`} className="dx-itin__beat">
                      <span className="dx-itin__time">{row.time}</span>
                      <span className="dx-itin__rail" aria-hidden="true">
                        <span className="dx-itin__dot" />
                      </span>
                      <p className="dx-itin__text">{row.text}</p>
                    </li>
                  );
                })}
              </ol>

              {day.emphasis ? (
                <blockquote className="dx-itin__closing">
                  <span className="dx-hairline" aria-hidden="true" />
                  {day.emphasis}
                </blockquote>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}