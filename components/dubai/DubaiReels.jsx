'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { DUBAI_CONTENT as c } from '@/lib/dubai/content';
import { resolveDubaiReelSrc } from '@/lib/dubai/videos';

function PlayGlyph({ pause = false }) {
  if (pause) {
    return (
      <svg className="dx-reel__play-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <circle cx="24" cy="24" r="23" fill="rgba(32, 20, 12, 0.42)" stroke="rgba(252, 240, 222, 0.5)" strokeWidth="1" />
        <rect x="17" y="16" width="5" height="16" rx="1" fill="currentColor" />
        <rect x="26" y="16" width="5" height="16" rx="1" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className="dx-reel__play-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="23" fill="rgba(32, 20, 12, 0.35)" stroke="rgba(252, 240, 222, 0.55)" strokeWidth="1" />
      <path fill="currentColor" d="M20 15.5v17L33 24 20 15.5z" />
    </svg>
  );
}

export default function DubaiReels() {
  const { items } = c.reels;
  const a11y = c.a11y;
  const videoRefs = useRef([]);
  const [playingKey, setPlayingKey] = useState(null);

  const pauseAll = useCallback((exceptIndex = -1) => {
    videoRefs.current.forEach((video, index) => {
      if (!video || index === exceptIndex) return;
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        /* seek */
      }
    });
    if (exceptIndex < 0) setPlayingKey(null);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) return;
          const video = entry.target;
          if (!(video instanceof HTMLVideoElement)) return;
          video.pause();
        });
      },
      { threshold: 0.35 },
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => observer.disconnect();
  }, [items.length]);

  const toggleReel = useCallback(
    async (index) => {
      const video = videoRefs.current[index];
      const item = items[index];
      if (!video || !item) return;

      if (!video.paused) {
        video.pause();
        setPlayingKey(null);
        return;
      }

      pauseAll(index);
      video.muted = false;
      try {
        await video.play();
        setPlayingKey(item.key);
      } catch {
        video.muted = true;
        try {
          await video.play();
          setPlayingKey(item.key);
        } catch {
          setPlayingKey(null);
        }
      }
    },
    [items, pauseAll],
  );

  return (
    <div className="dx-reels__stage dx-reveal" role="region" aria-label={a11y.reelsRegion}>
      <div className="dx-reels__track">
        {items.map((item, index) => {
          const src = resolveDubaiReelSrc(item.key);
          const isPlaying = playingKey === item.key;
          return (
            <article key={item.key} className="dx-reel dx-reveal">
              <div className="dx-reel__frame">
                {src ? (
                  <video
                    ref={(el) => {
                      videoRefs.current[index] = el;
                    }}
                    className="dx-reel__video"
                    src={src}
                    playsInline
                    preload="metadata"
                    loop
                    muted
                    onEnded={() => setPlayingKey(null)}
                    aria-label={item.label}
                  />
                ) : null}
                <button
                  type="button"
                  className={`dx-reel__play${isPlaying ? ' is-playing' : ''}`}
                  aria-label={isPlaying ? a11y.reelPause : a11y.reelPlay}
                  aria-pressed={isPlaying}
                  onClick={() => toggleReel(index)}
                >
                  <PlayGlyph pause={isPlaying} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}