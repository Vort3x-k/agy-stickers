import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** Resolve canonical realpath without throwing on missing targets. */
export function realpathSafe(targetPath) {
  const abs = path.resolve(String(targetPath || ''));
  try {
    return typeof fs.realpathSync.native === 'function' ? fs.realpathSync.native(abs) : fs.realpathSync(abs);
  } catch {
    return abs;
  }
}

/** Symlink-aware path equality (case-insensitive on Windows, canonical OS case elsewhere). */
export function samePath(a, b) {
  const ra = realpathSafe(a);
  const rb = realpathSafe(b);
  return process.platform === 'win32' ? ra.toLowerCase() === rb.toLowerCase() : ra === rb;
}

/** Reliable ESM entrypoint check that still returns true when invoked through symlinks / junctions. */
export function isMainEntry(importMetaUrl, argv1 = process.argv[1]) {
  if (!argv1) return false;
  return samePath(argv1, fileURLToPath(importMetaUrl));
}

/** Format a shell command string invoking Node for hooks.json, safely quoting spaces/special chars. */
export function formatShellNodeCommand(nodeBin, argsSuffix = './dist/hook.mjs', platform = process.platform) {
  const bin = String(nodeBin || 'node').trim() || 'node';
  const suffix = String(argsSuffix || '').trim();
  let quoted = bin;
  if (!/^[A-Za-z0-9_./:\\-]+$/.test(bin)) {
    quoted = platform === 'win32'
      ? `"${bin.replace(/"/g, '')}"`
      : `'${bin.replace(/'/g, "'\\''")}'`;
  }
  return suffix ? `${quoted} ${suffix}` : quoted;
}
