#!/usr/bin/env node
/**
 * Ensures /dubai UI components do not embed Arabic/Latin copy outside lib/dubai/content.js
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentMod = await import(pathToFileURL(path.join(root, 'lib/dubai/content.js')).href);
const { DUBAI_VISIBLE_STRINGS } = contentMod;

const allowed = new Set(DUBAI_VISIBLE_STRINGS);

const scanDirs = [
  path.join(root, 'components/dubai'),
  path.join(root, 'app/dubai'),
];

const stringLiteral =
  /'([^'\\]|\\.)*'|"([^"\\]|\\.)*"|`([^`\\]|\\.)*`/g;

function stripQuotes(s) {
  const q = s[0];
  return s.slice(1, -1);
}

function collectFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) collectFiles(full, out);
    else if (/\.(jsx|js|tsx|ts)$/.test(name)) out.push(full);
  }
  return out;
}

const offenders = [];

for (const dir of scanDirs) {
  for (const file of collectFiles(dir)) {
    if (file.includes('content.js')) continue;
    const text = fs.readFileSync(file, 'utf8');
    let m;
    while ((m = stringLiteral.exec(text))) {
      const raw = m[0];
      if (raw.includes('${')) continue;
      const inner = stripQuotes(raw);
      if (inner.length < 2) continue;
      if (!/[ء-ي]/.test(inner) && !/AWAKENS|LUXEGLAMP|Nawal Yoga|www\.|@dr\./.test(inner)) continue;
      if (inner.startsWith('/') || inner.startsWith('http') || inner.startsWith('data:')) continue;
      if (inner.includes('className') || inner.includes('dx-')) continue;
      if (!allowed.has(inner)) {
        offenders.push({ file: path.relative(root, file), text: inner.slice(0, 120) });
      }
    }
  }
}

console.log('Dubai content strings in catalog:', allowed.size);
console.log('Hard-coded copy offenders:', offenders.length);
offenders.forEach((o) => console.log(`  ${o.file}: ${o.text}`));

if (offenders.length) {
  process.exit(1);
}
console.log('verify-dubai-content: OK (empty diff — no visible copy outside lib/dubai/content.js)');