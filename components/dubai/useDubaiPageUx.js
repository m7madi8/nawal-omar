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

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          dots.forEach((dot) => {
            dot.classList.toggle('is-active', dot.getAttribute('data-dx-nav-dot') === id);
          });
          if (entry.intersectionRatio > 0.35 && window.location.hash !== `#${id}`) {
            history.replaceState(null, '', `#${id}`);
          }
        });
      },
      { rootMargin: `-${HEADER_OFFSET}px 0px -55% 0px`, threshold: [0.15, 0.35, 0.6] },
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
    lastY = readScrollY();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const gallery = document.querySelector('[data-dx-gallery-scroll]');
    const onGalleryKey = (e) => {
      if (
        !gallery ||
        (!gallery.contains(document.activeElement) && document.activeElement !== gallery)
      ) {
        return;
      }
      const rtl = document.documentElement.dir === 'rtl';
      const step = gallery.clientWidth * 0.72;
      const prev = rtl ? step : -step;
      const next = rtl ? -step : step;
      if (e.key === 'ArrowLeft') {
        gallery.scrollBy({ left: prev, behavior: 'smooth' });
        e.preventDefault();
      }
      if (e.key === 'ArrowRight') {
        gallery.scrollBy({ left: next, behavior: 'smooth' });
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onGalleryKey);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('dx-lenis-ready', onLenisReady);
      lenisScrollOff?.();
      window.removeEventListener('keydown', onGalleryKey);
      observer.disconnect();
      closingStickyObserver?.disconnect();
      document.body.classList.remove('dx-has-header', 'dx-closing-inview');
    };
  }, []);
}