'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const HEADER_OFFSET = 88;

function scrollY() {
  if (typeof window !== 'undefined' && window.__dxLenis) {
    return window.__dxLenis.scroll;
  }
  return window.scrollY;
}

export function useDubaiMotion(enabled) {
  useEffect(() => {
    if (!enabled) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    document.body.classList.add('dx-motion-on');
    document.documentElement.classList.add('dx-lenis');
    gsap.registerPlugin(ScrollTrigger);

    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const lenis = new Lenis({
      lerp: coarsePointer ? 0.14 : 0.1,
      smoothWheel: !coarsePointer,
      syncTouch: false,
      touchMultiplier: 1,
      wheelMultiplier: 0.9,
      overscroll: true,
    });
    window.__dxLenis = lenis;

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (arguments.length) {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    lenis.on('scroll', ScrollTrigger.update);
    const onStRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener('refresh', onStRefresh);

    const tickerFn = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(500);

    const onAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#dx-"]');
      if (!link) return;
      const raw = link.getAttribute('href');
      if (!raw || raw.length < 2) return;
      const target = document.querySelector(raw);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, {
        offset: -(HEADER_OFFSET + 12),
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      });
    };
    document.addEventListener('click', onAnchorClick);

    const ctx = gsap.context(() => {
      gsap.set('.dx-reveal:not(.dx-invite-reveal)', { opacity: 0, y: 28 });
      gsap.set('.dx-closing-reveal', { opacity: 0, y: 20 });

      const heroCopy = document.querySelector('.dx-hero__plinth');
      if (heroCopy) {
        gsap.fromTo(
          heroCopy.querySelectorAll('.dx-hero__titles > *, .dx-hero__intro > *, .dx-hero__details > *'),
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out',
            delay: 0.15,
          },
        );
        const heroLine = heroCopy.querySelector('.dx-hero-hairline');
        if (heroLine) {
          gsap.fromTo(
            heroLine,
            { scaleX: 0 },
            { scaleX: 1, duration: 1.1, ease: 'power2.inOut', delay: 0.55 },
          );
        }
      }

      const heroMedia = document.querySelector('.dx-hero__media img, .dx-hero__img');
      if (heroMedia) {
        gsap.fromTo(
          heroMedia,
          { scale: 1.08, opacity: 0.88 },
          { scale: 1, opacity: 1, duration: 1.45, ease: 'power2.out' },
        );
        gsap.fromTo(
          heroMedia,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: '.dx-hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 1.2,
            },
          },
        );
      }

      document.querySelectorAll('.dx-scene').forEach((scene) => {
        const reveals = scene.querySelectorAll(
          '.dx-reveal:not(.dx-invite-reveal), .dx-gallery-card.dx-reveal',
        );
        if (!reveals.length) return;

        gsap.to(reveals, {
          opacity: 1,
          y: 0,
          duration: 0.82,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: scene,
            start: 'top 82%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.dx-closing-reveal').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el.closest('.dx-closing') || el,
            start: 'top 84%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.dx-media-frame, .dx-host__portrait, .dx-keynote__frame').forEach((frame) => {
        const img = frame.querySelector('img');
        if (!img || frame.closest('.dx-hero')) return;

        gsap.fromTo(
          frame,
          { opacity: 0.92, scale: 0.97 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 88%',
              once: true,
            },
          },
        );

      });

      gsap.utils.toArray('.dx-hairline').forEach((line) => {
        if (line.closest('.dx-hero')) return;
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.95,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: line,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });

      const inviteStage = document.querySelector('[data-dx-invite-stage]');
      if (inviteStage) {
        const media = inviteStage.querySelector('[data-dx-invite-media]');
        const shutterTop = inviteStage.querySelector('[data-dx-invite-shutter="top"]');
        const shutterBottom = inviteStage.querySelector('[data-dx-invite-shutter="bottom"]');
        const mediaImg = media?.querySelector('img');
        const copyEls = inviteStage.closest('.dx-invite')?.querySelectorAll('.dx-invite-reveal');
        const quoteLine = inviteStage.closest('.dx-invite')?.querySelector('.dx-invite__quote .dx-hairline');

        if (media) {
          gsap.set(media, {
            clipPath: 'inset(46% 10% 46% 10% round 28px)',
            scale: 0.985,
          });
        }
        if (shutterTop && shutterBottom) {
          gsap.set([shutterTop, shutterBottom], { scaleY: 1 });
        }

        const inviteTl = gsap.timeline({
          scrollTrigger: {
            trigger: inviteStage,
            start: 'top 86%',
            once: true,
          },
        });

        if (shutterTop && shutterBottom) {
          inviteTl.to(
            [shutterTop, shutterBottom],
            {
              scaleY: 0,
              duration: 1.05,
              ease: 'power4.inOut',
              stagger: 0.04,
            },
            0,
          );
        }

        if (media) {
          inviteTl.to(
            media,
            {
              clipPath: 'inset(0% 0% 0% 0% round 22px)',
              scale: 1,
              duration: 1.2,
              ease: 'power3.inOut',
            },
            0.06,
          );
        }

        if (mediaImg) {
          inviteTl.fromTo(
            mediaImg,
            { scale: 1.06, opacity: 0.92 },
            { scale: 1, opacity: 1, duration: 1.35, ease: 'power2.out' },
            0.08,
          );
        }

        if (copyEls?.length) {
          inviteTl.fromTo(
            copyEls,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.62,
              stagger: 0.11,
              ease: 'power3.out',
            },
            0.42,
          );
        }

        if (quoteLine) {
          inviteTl.fromTo(
            quoteLine,
            { scaleY: 0 },
            { scaleY: 1, duration: 0.7, ease: 'power2.out' },
            0.72,
          );
        }
      }

    });

    ScrollTrigger.refresh();

    window.dispatchEvent(new CustomEvent('dx-lenis-ready', { detail: { lenis } }));

    return () => {
      document.removeEventListener('click', onAnchorClick);
      document.body.classList.remove('dx-motion-on');
      document.documentElement.classList.remove('dx-lenis');
      delete window.__dxLenis;
      lenis.destroy();
      gsap.ticker.remove(tickerFn);
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      ScrollTrigger.scrollerProxy(document.documentElement, {});
      ScrollTrigger.removeEventListener('refresh', onStRefresh);
    };
  }, [enabled]);
}

/** Shared scroll position for UX hooks (Lenis-aware). */
export { scrollY };