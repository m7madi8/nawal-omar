import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const NEW_YEAR_FEATURES_CONTENT_DIR = path.join(
  root,
  'content',
  'local-retreats',
  'new-year-features',
);

export function newYearFeaturesContentFile(lang) {
  const file = lang === 'ar' ? 'content.ar.json' : 'content.en.json';
  return path.join(NEW_YEAR_FEATURES_CONTENT_DIR, file);
}

export function readNewYearFeaturesContentPair() {
  return {
    ar: JSON.parse(fs.readFileSync(newYearFeaturesContentFile('ar'), 'utf8')),
    en: JSON.parse(fs.readFileSync(newYearFeaturesContentFile('en'), 'utf8')),
  };
}

export function writeNewYearFeaturesContentPair({ ar, en }) {
  fs.mkdirSync(NEW_YEAR_FEATURES_CONTENT_DIR, { recursive: true });
  fs.writeFileSync(newYearFeaturesContentFile('ar'), `${JSON.stringify(ar, null, 2)}\n`, 'utf8');
  fs.writeFileSync(newYearFeaturesContentFile('en'), `${JSON.stringify(en, null, 2)}\n`, 'utf8');
}
