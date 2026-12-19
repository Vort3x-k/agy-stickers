import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const HEAD_BYTES = 128;
export const ANCHOR_BYTES = 64;
export const COLD_LOOKBACK_BYTES = 64 * 1024;
export const MAX_TAIL_READ_BYTES = 256 * 1024;

const MD_FILE_IMG_RE =
  /!\[[^\]]*\]\(\s*(?:<(file:\/\/[^>\r\n]+)>|(file:\/\/[^\s)]+))(?:\s+(?:"[^"]*"|'[^']*'))?\s*\)/gi;
const MEDIA_BASENAME_RE = /^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i;
const CLI_TRANSCRIPT_RE = /(?:^|\/)\.?antigravity-cli(?:\/|$)/i;
const CASE_INSENSITIVE_FS = process.platform === 'win32' || process.platform === 'darwin';

/**
 * Strips fenced code blocks (``` / ~~~) and inline backtick spans while breaking
 * unmatched inline backticks across blank lines (including CRLF / whitespace lines).
 */
export function stripCodeSpansForHook(text) {
  if (!text || (!text.includes('`') && !text.includes('~'))) return text || '';
  const n = text.length;
  let out = '';
  let i = 0;
  while (i < n) {
    const atLineStart = i === 0 || text.charCodeAt(i - 1) === 10;
    if (atLineStart) {
      let sp = i;
      while (sp < n && sp - i < 3 && text.charCodeAt(sp) === 32) sp++;
      const ch = sp < n ? text.charCodeAt(sp) : -1;
      if (ch === 96 || ch === 126) {
        let ticks = 0;
        while (sp + ticks < n && text.charCodeAt(sp + ticks) === ch) ticks++;
        if (ticks >= 3) {
          const lineEnd = text.indexOf('\n', sp + ticks);
          // Per CommonMark, a backtick fence's info string cannot contain backticks
          // (so single-line ```code``` at line start stays an inline code span).
          let validFenceOpen = true;
          if (ch === 96) {
            const infoEnd = lineEnd === -1 ? n : lineEnd;
            for (let k = sp + ticks; k < infoEnd; k++) {
              if (text.charCodeAt(k) === 96) {
                validFenceOpen = false;
                break;
              }
            }
          }
          if (validFenceOpen) {
            let pos = lineEnd === -1 ? n : lineEnd + 1;
            let closed = -1;
            while (pos < n) {
              const nextNl = text.indexOf('\n', pos);
              const endLine = nextNl === -1 ? n : nextNl;
              let cs = pos;
              while (cs < endLine && cs - pos < 3 && text.charCodeAt(cs) === 32) cs++;
              let ct = 0;
              while (cs + ct < endLine && text.charCodeAt(cs + ct) === ch) ct++;
              let tail = cs + ct;
              while (tail < endLine && (text.charCodeAt(tail) === 32 || text.charCodeAt(tail) === 9 || text.charCodeAt(tail) === 13)) tail++;
              if (ct >= ticks && tail === endLine) {
                closed = nextNl === -1 ? n : nextNl + 1;
                break;
              }
              pos = nextNl === -1 ? n : nextNl + 1;
            }
            if (closed !== -1) {
              out += ' ';
              i = closed;
              continue;
            }
            // Per CommonMark, an unclosed fenced code block consumes to end of text
            out += ' ';
            i = n;
            continue;
          }
        }
      }
    }
    if (text.charCodeAt(i) === 96) {
      let ticks = 0;
      while (i + ticks < n && text.charCodeAt(i + ticks) === 96) ticks++;
      let j = i + ticks;
      let found = -1;
      while (j < n) {
        if (text.charCodeAt(j) === 10) {
          let k = j + 1;
          while (k < n && (text.charCodeAt(k) === 32 || text.charCodeAt(k) === 9 || text.charCodeAt(k) === 13)) k++;
          if (k < n && text.charCodeAt(k) === 10) break;
        }
        if (text.charCodeAt(j) === 96) {
          let ct = 0;
          while (j + ct < n && text.charCodeAt(j + ct) === 96) ct++;
          if (ct === ticks) {
            found = j + ct;
            break;
          }
          j += ct;
          continue;
        }
        j++;
      }
      if (found !== -1) {
        out += ' ';
        i = found;
        continue;
      }
      out += text.slice(i, i + ticks);
      i += ticks;
      continue;
    }
    out += text[i++];
  }
  return out;
}

export function isAntigravityCliTranscript(transcriptPath) {
  if (!transcriptPath || typeof transcriptPath !== 'string') return false;
  const norm = transcriptPath.replace(/\\/g, '/');
  return CLI_TRANSCRIPT_RE.test(norm);
}

/**
 * Prefer sibling transcript_full.jsonl (untruncated PLANNER_RESPONSE.content)
 * and fall back to payload.transcriptPath only if transcript_full.jsonl does not exist.
 */
export function resolveTranscriptPath(transcriptPath) {
  if (!transcriptPath || typeof transcriptPath !== 'string') return null;
  const raw = path.resolve(transcriptPath);
  const candidates =
    path.basename(raw).toLowerCase() === 'transcript.jsonl'
      ? [path.join(path.dirname(raw), 'transcript_full.jsonl'), raw]
      : [raw];
  for (const cand of candidates) {
    try {
      if (fs.existsSync(cand) && fs.statSync(cand).isFile()) return cand;
    } catch {}
  }
  return null;
}

function normPathKey(p) {
  const r = path.resolve(String(p || ''));
  return CASE_INSENSITIVE_FS ? r.toLowerCase() : r;
}

function sha1Short(buf) {
  if (!buf || buf.length === 0) return '';
  return crypto.createHash('sha1').update(buf).digest('hex').slice(0, 16);
}

function readBytesAt(fd, pos, len) {
  if (len <= 0) return Buffer.alloc(0);
  const buf = Buffer.allocUnsafe(len);
  let total = 0;
  while (total < len) {
    const n = fs.readSync(fd, buf, total, len - total, pos + total);
    if (n <= 0) break;
    total += n;
  }
  return total === len ? buf : buf.subarray(0, total);
}

/**
 * Extracts deduplicated 64-hex SHA-256 hashes of valid sticker images belonging strictly
 * to `mediaDir` from a PLANNER_RESPONSE content string (code blocks/spans stripped first).
 */
export function extractMediaHashesFromContent(content, mediaDir) {
  if (!content || typeof content !== 'string' || !content.includes('file://')) return [];
  const clean = stripCodeSpansForHook(content);
  if (!clean.includes('file://')) return [];

  const expectedDir = normPathKey(mediaDir);
  const hashes = new Set();
  MD_FILE_IMG_RE.lastIndex = 0;
  let m;
  while ((m = MD_FILE_IMG_RE.exec(clean)) !== null) {
    const rawUrl = m[1] || m[2];
    try {
      const localPath = fileURLToPath(rawUrl);
      if (normPathKey(path.dirname(localPath)) !== expectedDir) continue;
      const baseMatch = path.basename(localPath).match(MEDIA_BASENAME_RE);
      if (baseMatch) hashes.add(baseMatch[1].toLowerCase());
    } catch {}
  }
  return Array.from(hashes);
}

function parsePlannerEventsFromChunk(chunkText, mediaDir, { skipStepIdxAtOrBelow = null } = {}) {
  const events = [];
  let maxStepIdx = -1;
  const lines = chunkText.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line || !line.includes('"PLANNER_RESPONSE"')) continue;
    const lowLine = line.toLowerCase();
    if (!lowLine.includes('/media/') && !lowLine.includes('/media%2f')) continue;
    let obj;
    try {
      obj = JSON.parse(line);
    } catch {
      continue;
    }
    if (!obj || obj.type !== 'PLANNER_RESPONSE') continue;
    const rawStep = obj.step_index !== undefined ? obj.step_index : obj.stepIndex;
    const hasStepIdx = rawStep !== undefined && rawStep !== null && rawStep !== '' && Number.isFinite(Number(rawStep));
    const stepIdx = hasStepIdx ? Number(rawStep) : null;
    if (hasStepIdx) {
      maxStepIdx = Math.max(maxStepIdx, stepIdx);
    }
    if (skipStepIdxAtOrBelow !== null && hasStepIdx && stepIdx <= skipStepIdxAtOrBelow) {
      continue;
    }
    // Strictly inspect PLANNER_RESPONSE.content only; ignore thinking / tool_calls / SYSTEM_MESSAGE
    const content = typeof obj.content === 'string' ? obj.content : '';
    if (!content) continue;
    const hashes = extractMediaHashesFromContent(content, mediaDir);
    if (hashes.length > 0) events.push({ hashes });
  }
  return { events, maxStepIdx };
}

/**
 * Lock-free incremental byte tailer for Antigravity JSONL transcripts.
 * - Prefers transcript_full.jsonl over truncated transcript.jsonl
 * - Enforces 64 KiB cold lookback and 256 KiB per-read ceiling aligned to 0x0a (\n)
 * - Detects truncation / rotation / rewrite via size + headHash (128B) + anchorHash (64B)
 */
export function tailTranscript({
  transcriptPath,
  prevCursor = null,
  mediaDir,
  mode = 'pre_invocation',
  nowMs = Date.now(),
  skipIfSameSize = false,
} = {}) {
  const targetPath = resolveTranscriptPath(transcriptPath);
  if (!targetPath) {
    return {
      resolvedPath: null,
      skipped: true,
      changed: false,
      reset: false,
      events: [],
      hashes: [],
      prevSnapshot: prevCursor ? { path: prevCursor.path || '', offset: Number(prevCursor.offset) || 0, anchorHash: String(prevCursor.anchorHash || '') } : null,
      nextCursor: prevCursor ? { ...prevCursor } : null,
    };
  }

  const samePath = Boolean(prevCursor?.path && normPathKey(prevCursor.path) === normPathKey(targetPath));
  const isUpgradeToFull =
    !samePath &&
    Boolean(prevCursor?.path) &&
    normPathKey(path.dirname(prevCursor.path)) === normPathKey(path.dirname(targetPath)) &&
    path.basename(prevCursor.path).toLowerCase() === 'transcript.jsonl' &&
    path.basename(targetPath).toLowerCase() === 'transcript_full.jsonl';
  const prevOffset = samePath ? Math.max(0, Number(prevCursor.offset) || 0) : 0;
  const prevSnapshot = prevCursor
    ? { path: String(prevCursor.path || ''), offset: Number(prevCursor.offset) || 0, anchorHash: String(prevCursor.anchorHash || '') }
    : null;

  if (skipIfSameSize && samePath) {
    try {
      const st = fs.statSync(targetPath);
      if (st.size === prevOffset && (!prevCursor.mtimeMs || st.mtimeMs === prevCursor.mtimeMs)) {
        return {
          resolvedPath: targetPath,
          skipped: true,
          changed: false,
          reset: false,
          events: [],
          hashes: [],
          prevSnapshot,
          nextCursor: { ...prevCursor },
        };
      }
    } catch {
      return {
        resolvedPath: targetPath,
        skipped: true,
        changed: false,
        reset: false,
        events: [],
        hashes: [],
        prevSnapshot,
        nextCursor: prevCursor ? { ...prevCursor } : null,
      };
    }
  }

  let fd = null;
  try {
    fd = fs.openSync(targetPath, 'r');
    const st = fs.fstatSync(fd);
    const size = st.size;
    const mtimeMs = st.mtimeMs;
    const headBuf = readBytesAt(fd, 0, Math.min(HEAD_BYTES, size));
    const headLen = headBuf.length;
    const headHash = sha1Short(headBuf);

    // Cold attach on SessionStart: jump straight to EOF without reading historical logs
    if (!samePath && mode === 'session_start') {
      const anchorStart = Math.max(0, size - ANCHOR_BYTES);
      const anchorHash = sha1Short(readBytesAt(fd, anchorStart, size - anchorStart));
      return {
        resolvedPath: targetPath,
        skipped: false,
        changed: true,
        reset: false,
        events: [],
        hashes: [],
        prevSnapshot,
        nextCursor: {
          path: targetPath,
          offset: size,
          size,
          headHash,
          headLen,
          anchorHash,
          mtimeMs,
          lastStepIdx: isUpgradeToFull ? Number(prevCursor?.lastStepIdx ?? -1) : -1,
          ts: nowMs,
        },
      };
    }

    let readStart = 0;
    let alignNextNewline = false;
    let reset = false;

    if (!samePath) {
      // Cold attach on PreInvocation: look back at most 64 KiB and align to next '\n'
      if (size > COLD_LOOKBACK_BYTES) {
        readStart = size - COLD_LOOKBACK_BYTES;
        alignNextNewline = true;
      } else {
        readStart = 0;
      }
    } else {
      let headChanged = false;
      if (prevCursor.headHash) {
        const rawPrevHeadLen = Number(prevCursor.headLen);
        const prevHeadLen =
          Number.isFinite(rawPrevHeadLen) && rawPrevHeadLen > 0
            ? Math.min(HEAD_BYTES, rawPrevHeadLen)
            : Number.isFinite(Number(prevCursor.size)) && Number(prevCursor.size) > 0
              ? Math.min(HEAD_BYTES, Number(prevCursor.size))
              : HEAD_BYTES;
        const checkLen = Math.min(prevHeadLen, headLen);
        const checkHeadHash = checkLen === headLen ? headHash : sha1Short(headBuf.subarray(0, checkLen));
        headChanged = headLen < prevHeadLen || checkHeadHash !== prevCursor.headHash;
      }
      let anchorChanged = false;
      if (!headChanged && size >= prevOffset && prevOffset > 0 && prevCursor.anchorHash) {
        const aStart = Math.max(0, prevOffset - ANCHOR_BYTES);
        const curAnchor = sha1Short(readBytesAt(fd, aStart, prevOffset - aStart));
        anchorChanged = curAnchor !== prevCursor.anchorHash;
      }

      if (size < prevOffset || headChanged || anchorChanged) {
        reset = true;
        if (size > COLD_LOOKBACK_BYTES) {
          readStart = size - COLD_LOOKBACK_BYTES;
          alignNextNewline = true;
        } else {
          readStart = 0;
        }
      } else if (size === prevOffset) {
        return {
          resolvedPath: targetPath,
          skipped: false,
          changed: false,
          reset: false,
          events: [],
          hashes: [],
          prevSnapshot,
          nextCursor: {
            ...prevCursor,
            path: targetPath,
            size,
            headHash,
            headLen,
            mtimeMs,
            ts: nowMs,
          },
        };
      } else {
        readStart = prevOffset;
      }
    }

    const baseStepIdx = (samePath && !reset) || isUpgradeToFull ? Number(prevCursor?.lastStepIdx ?? -1) : -1;

    // Enforce 256 KiB per-read hard ceiling (tail the newest 256 KiB when backlog exceeds ceiling)
    if (size - readStart > MAX_TAIL_READ_BYTES) {
      readStart = size - MAX_TAIL_READ_BYTES;
      alignNextNewline = true;
    }

    const readLen = size - readStart;
    if (readLen <= 0) {
      const aStart = Math.max(0, size - ANCHOR_BYTES);
      const anchorHash = sha1Short(readBytesAt(fd, aStart, size - aStart));
      return {
        resolvedPath: targetPath,
        skipped: false,
        changed: !samePath || reset,
        reset,
        events: [],
        hashes: [],
        prevSnapshot,
        nextCursor: {
          path: targetPath,
          offset: size,
          size,
          headHash,
          headLen,
          anchorHash,
          mtimeMs,
          lastStepIdx: baseStepIdx,
          ts: nowMs,
        },
      };
    }

    const rawBuf = readBytesAt(fd, readStart, readLen);
    let sliceStart = 0;
    if (alignNextNewline) {
      const firstNl = rawBuf.indexOf(0x0a);
      if (firstNl === -1) {
        // Single line exceeded lookback/tail ceiling without '\n'; advance to EOF so we never deadlock at prevOffset
        const nextOff = size;
        const aStart = Math.max(0, nextOff - ANCHOR_BYTES);
        const anchorHash = sha1Short(readBytesAt(fd, aStart, nextOff - aStart));
        return {
          resolvedPath: targetPath,
          skipped: false,
          changed: nextOff !== prevOffset || !samePath || reset,
          reset,
          events: [],
          hashes: [],
          prevSnapshot,
          nextCursor: {
            path: targetPath,
            offset: nextOff,
            size,
            headHash,
            headLen,
            anchorHash,
            mtimeMs,
            lastStepIdx: baseStepIdx,
            ts: nowMs,
          },
        };
      }
      sliceStart = firstNl + 1;
    }

    // Always truncate at the last 0x0a (\n) to preserve UTF-8 integrity and complete JSONL rows
    const lastNl = rawBuf.lastIndexOf(0x0a);
    if (lastNl < sliceStart) {
      // Only hold prevOffset when waiting on an unaligned partial line; once aligned past a giant line, advance to readStart + sliceStart
      const nextOff = !alignNextNewline && samePath && !reset ? prevOffset : readStart + sliceStart;
      const aStart = Math.max(0, nextOff - ANCHOR_BYTES);
      const anchorHash = sha1Short(readBytesAt(fd, aStart, nextOff - aStart));
      return {
        resolvedPath: targetPath,
        skipped: false,
        changed: nextOff !== prevOffset || !samePath || reset,
        reset,
        events: [],
        hashes: [],
        prevSnapshot,
        nextCursor: {
          path: targetPath,
          offset: nextOff,
          size,
          headHash,
          headLen,
          anchorHash,
          mtimeMs,
          lastStepIdx: baseStepIdx,
          ts: nowMs,
        },
      };
    }

    const alignedBuf = rawBuf.subarray(sliceStart, lastNl + 1);
    const newOffset = readStart + lastNl + 1;
    const chunkText = alignedBuf.toString('utf8');
    const skipStepIdxAtOrBelow =
      isUpgradeToFull && Number.isFinite(Number(prevCursor?.lastStepIdx)) && Number(prevCursor.lastStepIdx) >= 0
        ? Number(prevCursor.lastStepIdx)
        : null;
    const { events, maxStepIdx } = parsePlannerEventsFromChunk(chunkText, mediaDir, { skipStepIdxAtOrBelow });
    const flatHashes = [];
    for (const ev of events) {
      for (const h of ev.hashes) flatHashes.push(h);
    }

    const aStart = Math.max(0, newOffset - ANCHOR_BYTES);
    const anchorHash = sha1Short(readBytesAt(fd, aStart, newOffset - aStart));

    return {
      resolvedPath: targetPath,
      skipped: false,
      changed: true,
      reset,
      events,
      hashes: flatHashes,
      prevSnapshot,
      nextCursor: {
        path: targetPath,
        offset: newOffset,
        size,
        headHash,
        headLen,
        anchorHash,
        mtimeMs,
        lastStepIdx: Math.max(baseStepIdx, maxStepIdx),
        ts: nowMs,
      },
    };
  } catch {
    return {
      resolvedPath: targetPath,
      skipped: true,
      changed: false,
      reset: false,
      events: [],
      hashes: [],
      prevSnapshot,
      nextCursor: prevCursor ? { ...prevCursor } : null,
    };
  } finally {
    if (fd !== null) {
      try { fs.closeSync(fd); } catch {}
    }
  }
}

export function cursorMatchesSnapshot(currentCursor, prevSnapshot) {
  if (!prevSnapshot) return !currentCursor;
  if (!currentCursor) return false;
  return (
    String(currentCursor.path || '') === String(prevSnapshot.path || '') &&
    Number(currentCursor.offset || 0) === Number(prevSnapshot.offset || 0) &&
    String(currentCursor.anchorHash || '') === String(prevSnapshot.anchorHash || '')
  );
}
