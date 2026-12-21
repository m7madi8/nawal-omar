'use client';

import { useEffect } from 'react';
import { DUBAI_SECTION_NAV } from '@/lib/dubai/sectionNav';

const HEADER_OFFSET = 88;

export function useDubaiPageUx() {
  useEffect(() => {
    const header = document.querySelector('.dx-site-header-wrap');
    const progress = document.querySelector('[data-dx-progress]');
    const dots = document.querySelectorAll('[data-dx-nav-dot]');
    const sections = DUBAI_SECTION_NAV.map(({ id }) => document.getElementById(id)).filter(Boolean);

    let lastY = 0;
    let ticking = false;
    let lenis = typeof window !== 'undefined' ? window.__dxLenis : null;

    const readScrollY = () => (lenis ? lenis.scroll : window.scrollY);

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = readScrollY();
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progress) {
          progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        }
        if (header) {
          const hide = y > lastY && y > 120;
          header.classList.toggle('dx-site-header--away', hide);
          header.classList.toggle('dx-site-header--here', !hide);
        }
        lastY = y;
        ticking = false;
      });
    };

    const sectionVisibility = new Map();
    sections.forEach((el) => sectionVisibility.set(el.id, 0));
    let activeNavId = null;
    let hashTimer = 0;

    const pickActiveSection = () => {
      let bestId = null;
      let bestRatio = 0;
      sectionVisibility.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      });
      if (!bestId || bestRatio < 0.12) return;
      if (bestId !== activeNavId) {
        activeNavId = bestId;
        dots.forEach((dot) => {
          dot.classList.toggle('is-active', dot.getAttribute('data-dx-nav-dot') === bestId);
        });
      }
      if (hashTimer) window.clearTimeout(hashTimer);
      hashTimer = window.setTimeout(() => {
        const next = `#${bestId}`;
        if (window.location.hash !== next) {
          history.replaceState(null, '', next);
        }
        hashTimer = 0;
      }, 180);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          sectionVisibility.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        });
        pickActiveSection();
      },
      { rootMargin: `-${HEADER_OFFSET}px 0px -45% 0px`, threshold: [0, 0.15, 0.35, 0.55] },
    );

    sections.forEach((el) => observer.observe(el));

    const closing = document.getElementById('dx-closing');
    const closingStickyObserver =
      closing &&
      new IntersectionObserver(
        ([entry]) => {
          document.body.classList.toggle(
            'dx-closing-inview',
            entry.isIntersecting && entry.intersectionRatio >= 0.15,
          );
        },
        { threshold: [0, 0.15, 0.35, 0.5] },
      );
    if (closingStickyObserver && closing) closingStickyObserver.observe(closing);

    document.documentElement.style.setProperty('--dx-header-offset', `${HEADER_OFFSET}px`);
    document.body.classList.add('dx-has-header');
    let lenisScrollOff;
    const attachLenisScroll = () => {
      if (lenisScrollOff) lenisScrollOff();
      if (window.__dxLenis) {
        lenis = window.__dxLenis;
        const handler = () => onScroll();
        lenis.on('scroll', handler);
        lenisScrollOff = () => lenis.off('scroll', handler);
      }
    };

    const onLenisReady = (e) => {
      lenis = e.detail?.lenis || window.__dxLenis;
      attachLenisScroll();
      lastY = readScrollY();
      onScroll();
    };
    window.addEventListener('dx-lenis-ready', onLenisReady);
    if (window.__dxLenis) onLenisReady({ detail: { lenis: window.__dxLenis } });
    const onNativeScroll = () => {
      if (window.__dxLenis) return;
      onScroll();
    };
    lastY = readScrollY();
    onScroll();
    window.addEventListener('scroll', onNativeScroll, { passive: true });

    return () => {
      if (hashTimer) window.clearTimeout(hashTimer);
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('dx-lenis-ready', onLenisReady);
      lenisScrollOff?.();
      observer.disconnect();
      closingStickyObserver?.disconnect();
      document.body.classList.remove('dx-has-header', 'dx-closing-inview');
    };
  }, []);
}