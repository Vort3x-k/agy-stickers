import crypto from 'node:crypto';

/**
 * Standalone Electron ASAR binary codec (pure Node.js, zero external deps).
 * Format: Chromium Pickle (16-byte header) + UTF-8 JSON directory tree + 4-byte padding + payload.
 */
export function parseAsar(archiveBuf) {
  if (!Buffer.isBuffer(archiveBuf) || archiveBuf.length < 16) {
    throw new Error('Invalid ASAR archive buffer');
  }
  const pickleSize = archiveBuf.readUInt32LE(0);
  const headerSize = archiveBuf.readUInt32LE(4);
  const headerPadded = archiveBuf.readUInt32LE(8);
  const jsonLen = archiveBuf.readUInt32LE(12);

  if (pickleSize !== 4 || headerPadded + 4 !== headerSize) {
    throw new Error('ASAR header structure validation failed');
  }
  const payloadOffset = 8 + headerSize;
  if (16 + jsonLen > payloadOffset || payloadOffset > archiveBuf.length) {
    throw new Error('ASAR header length out of bounds');
  }

  const tree = JSON.parse(archiveBuf.subarray(16, 16 + jsonLen).toString('utf8'));
  const payload = archiveBuf.subarray(payloadOffset);
  return { tree, payload };
}

export function locateAsarEntry(tree, relPath) {
  const parts = String(relPath || '')
    .replace(/\\/g, '/')
    .replace(/^\/+/, '')
    .split('/')
    .filter(Boolean);
  let node = tree;
  for (const part of parts) {
    if (!node || !node.files || !Object.prototype.hasOwnProperty.call(node.files, part)) {
      return null;
    }
    node = node.files[part];
  }
  if (!node || node.offset === undefined || node.size === undefined) {
    return null;
  }
  return node;
}

export function readAsarFile(archiveBuf, relPath) {
  const { tree, payload } = parseAsar(archiveBuf);
  const entry = locateAsarEntry(tree, relPath);
  if (!entry) {
    throw new Error(`File not found in ASAR: ${relPath}`);
  }
  const start = Number(entry.offset);
  const end = start + Number(entry.size);
  if (start < 0 || end > payload.length) {
    throw new Error(`ASAR entry offset out of bounds: ${relPath}`);
  }
  return Buffer.from(payload.subarray(start, end));
}

function* walkFileEntries(filesObj) {
  for (const entry of Object.values(filesObj || {})) {
    if (entry && entry.files) {
      yield* walkFileEntries(entry.files);
    } else if (entry && entry.offset !== undefined && entry.size !== undefined) {
      yield entry;
    }
  }
}

function sha256Hex(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function recomputeIntegrity(entry, dataBuf) {
  if (!entry.integrity) return;
  const info = entry.integrity;
  if (info.algorithm !== 'SHA256' || !Number.isInteger(info.blockSize) || info.blockSize <= 0) {
    throw new Error(`Unsupported ASAR integrity algorithm: ${info.algorithm}`);
  }
  const blocks = [];
  for (let i = 0; i < dataBuf.length; i += info.blockSize) {
    blocks.push(sha256Hex(dataBuf.subarray(i, Math.min(dataBuf.length, i + info.blockSize))));
  }
  info.hash = sha256Hex(dataBuf);
  info.blocks = blocks;
}

/**
 * Replaces one or more files inside an ASAR buffer while shifting all other offsets
 * and recalculating SHA-256 block integrity hashes cleanly.
 */
export function patchAsarFiles(archiveBuf, replacements) {
  const { tree, payload } = parseAsar(archiveBuf);
  const targetMap = new Map();

  for (const [relPath, newBuf] of Object.entries(replacements || {})) {
    const entry = locateAsarEntry(tree, relPath);
    if (!entry) {
      throw new Error(`Target entry not found in ASAR: ${relPath}`);
    }
    const start = Number(entry.offset);
    const end = start + Number(entry.size);
    const oldBuf = payload.subarray(start, end);
    if (!oldBuf.equals(newBuf)) {
      targetMap.set(entry, { start, end, data: Buffer.from(newBuf) });
    }
  }

  if (targetMap.size === 0) {
    return Buffer.from(archiveBuf);
  }

  const ordered = Array.from(targetMap.entries())
    .map(([entry, info]) => ({ entry, ...info }))
    .sort((a, b) => a.start - b.start);

  // Build new payload
  const chunks = [];
  let cursor = 0;
  for (const ch of ordered) {
    if (ch.start < cursor || ch.end > payload.length) {
      throw new Error('ASAR file replacement ranges overlap or exceed payload');
    }
    chunks.push(payload.subarray(cursor, ch.start));
    chunks.push(ch.data);
    cursor = ch.end;
  }
  chunks.push(payload.subarray(cursor));
  const newPayload = Buffer.concat(chunks);

  // Shift every entry offset and update modified entries' size + integrity
  for (const entry of walkFileEntries(tree.files)) {
    const start = Number(entry.offset);
    const end = start + Number(entry.size);
    let delta = 0;
    for (const ch of ordered) {
      if (start >= ch.end) {
        delta += ch.data.length - (ch.end - ch.start);
      } else if (start < ch.end && end > ch.start && entry !== ch.entry) {
        throw new Error('ASAR entries share the same data range; aborting safely');
      }
    }
    entry.offset = String(start + delta);
    if (targetMap.has(entry)) {
      const replacement = targetMap.get(entry).data;
      entry.size = replacement.length;
      recomputeIntegrity(entry, replacement);
    }
  }

  const headerBuf = Buffer.from(JSON.stringify(tree), 'utf8');
  const paddedLen = (headerBuf.length + 3) & ~3;
  const prefix = Buffer.alloc(16);
  prefix.writeUInt32LE(4, 0);
  prefix.writeUInt32LE(paddedLen + 8, 4);
  prefix.writeUInt32LE(paddedLen + 4, 8);
  prefix.writeUInt32LE(headerBuf.length, 12);
  const padBuf = Buffer.alloc(paddedLen - headerBuf.length);

  return Buffer.concat([prefix, headerBuf, padBuf, newPayload]);
}
