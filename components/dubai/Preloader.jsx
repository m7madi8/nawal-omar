'use client';

import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { DUBAI_CONTENT } from '@/lib/dubai/content';
import { markDubaiFontsReady, waitForDubaiFonts } from '@/lib/dubai/waitForDubaiFonts';

const STORAGE_KEY = 'dx-preloader-seen';

export default function Preloader({ onDone }) {
  const [visible, setVisible] = useState(true);
  const { latinTitle, arabicTitle } = DUBAI_CONTENT.hero;

  useEffect(() => {
    let disposed = false;
    let timeoutId = 0;
    let tl;

    const complete = () => {
      if (disposed) return;
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        /* ignore */
      }
      setVisible(false);
      onDone?.();
    };

    const run = async () => {
      await waitForDubaiFonts();
      if (disposed) return;
      markDubaiFontsReady();

      let skipped = false;
      try {
        skipped = sessionStorage.getItem(STORAGE_KEY) === '1';
      } catch {
        skipped = false;
      }

      if (skipped) {
        complete();
        return;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const root = document.querySelector('.dx-preloader');
      const paths = root?.querySelectorAll('.dx-preloader__dome path');

      if (reduced || !paths?.length) {
        complete();
        return;
      }

      const skip = () => complete();
      window.addEventListener('keydown', skip, { once: true });
      window.addEventListener('click', skip, { once: true });

      gsap.set(paths, { strokeDasharray: 120, strokeDashoffset: 120 });
      tl = gsap.timeline({ defaults: { ease: 'expo.inOut' } });
      tl.to(paths, { strokeDashoffset: 0, duration: 1.1, stagger: 0.06 })
        .fromTo(
          ['.dx-preloader__latin', '.dx-preloader__ar'],
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 },
          '-=0.35',
        )
        .to(root, { autoAlpha: 0, duration: 0.85, delay: 0.25, onComplete: complete });

      timeoutId = window.setTimeout(complete, 2200);
    };

    run();

    return () => {
      disposed = true;
      if (timeoutId) window.clearTimeout(timeoutId);
      tl?.kill();
    };
  }, [onDone]);

  if (!visible) return null;

  return (
    <div className="dx-preloader" aria-hidden="true">
      <div className="dx-preloader__inner">
        <svg className="dx-preloader__dome" viewBox="0 0 200 140" aria-hidden="true">
          <path d="M100 10 L170 55 L170 115 L100 135 L30 115 L30 55 Z" />
          <path d="M30 55 L100 85 L170 55" />
          <path d="M100 10 L100 85 L100 135" />
          <path d="M30 115 L100 85 L170 115" />
          <path d="M65 40 L135 40" />
        </svg>
        <p className="dx-preloader__latin">{latinTitle}</p>
        <p className="dx-preloader__ar">{arabicTitle}</p>
      </div>
    </div>
  );
}