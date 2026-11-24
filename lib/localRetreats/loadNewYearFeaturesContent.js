import fs from 'fs';
import path from 'path';

const contentDir = path.join(process.cwd(), 'content', 'local-retreats', 'new-year-features');

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(contentDir, name), 'utf8'));
}

export function loadNewYearFeaturesContent() {
  const ar = readJson('content.ar.json');
  const en = readJson('content.en.json');
  return { ar, en };
}

export function isNewYearFeaturesContentReady(content = loadNewYearFeaturesContent()) {
  const { ar: a, en: e } = content;
  if (!a?.hero?.dateDuration?.trim() || !e?.hero?.dateDuration?.trim()) return false;
  if (!a?.hero?.subtitle?.trim() || !e?.hero?.subtitle?.trim()) return false;
  if (!Array.isArray(a.intro?.paragraphs) || a.intro.paragraphs.length < 1) return false;
  if (!Array.isArray(a.journey?.days) || a.journey.days.length < 1) return false;
  return true;
}