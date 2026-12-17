import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function readPackageVersionFallback() {
  try {
    const here = path.dirname(fileURLToPath(import.meta.url));
    for (const rel of ['..', '../..', '../../..']) {
      const candidate = path.resolve(here, rel, 'package.json');
      if (!fs.existsSync(candidate)) continue;
      const pkg = JSON.parse(fs.readFileSync(candidate, 'utf8'));
      if (pkg && pkg.name === 'agy-stickers' && pkg.version) return String(pkg.version);
    }
  } catch {}
  return '0.0.0';
}

/* global __APP_VERSION__ */
export const APP_VERSION =
  typeof __APP_VERSION__ !== 'undefined' && __APP_VERSION__ ? String(__APP_VERSION__) : readPackageVersionFallback();
