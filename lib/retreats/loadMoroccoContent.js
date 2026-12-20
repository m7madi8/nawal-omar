import fs from 'fs';
import path from 'path';

const contentDir = path.join(process.cwd(), 'content', 'retreats', 'morocco');

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(contentDir, name), 'utf8'));
}

export function loadMoroccoContent() {
  return {
    ar: readJson('content.ar.json'),
    en: readJson('content.en.json'),
  };
}

export function isMoroccoContentReady(content = loadMoroccoContent()) {
  const { ar, en } = content;
  return Boolean(
    ar?.hero?.dates?.trim() &&
      en?.hero?.dates?.trim() &&
      Array.isArray(ar.program?.days) &&
      ar.program.days.length >= 6 &&
      Array.isArray(ar.pricing?.rooms) &&
      ar.pricing.rooms.length >= 1,
  );
}