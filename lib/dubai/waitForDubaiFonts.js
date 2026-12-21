/**
 * Wait for hero/display faces before revealing type (avoids late swap after async CSS).
 */
export async function waitForDubaiFonts(timeoutMs = 6000) {
  if (typeof document === 'undefined' || !document.fonts?.load) return;

  const loads = [
    document.fonts.load('700 1.25rem "Aref Ruqaa"'),
    document.fonts.load('400 1.25rem "Aref Ruqaa"'),
    document.fonts.load('400 1.25rem "Cormorant Garamond"'),
    document.fonts.load('600 1.25rem "Cormorant Garamond"'),
    document.fonts.load('400 1rem Tajawal'),
    document.fonts.load('500 1rem Tajawal'),
    document.fonts.load('700 1rem Tajawal'),
  ];

  const ready = Promise.all(loads.map((p) => p.catch(() => {}))).then(() => document.fonts.ready);

  await Promise.race([ready, new Promise((resolve) => setTimeout(resolve, timeoutMs))]);
}

export function markDubaiFontsReady() {
  document.body.classList.add('dx-fonts-ready');
}