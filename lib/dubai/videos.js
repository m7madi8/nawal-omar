const BASE = '/media/dubai';

/** Vertical reel sources (9:16) */
export const DUBAI_REEL_VIDEOS = {
  olenatraveller: `${BASE}/olenatraveller-20261221-0001.mp4`,
  naima1: `${BASE}/framesby_naima-20261221-0001.mp4`,
  naima2: `${BASE}/framesby_naima-20261221-0002.mp4`,
};

export function resolveDubaiReelSrc(key) {
  return DUBAI_REEL_VIDEOS[key] || null;
}