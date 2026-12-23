import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

function sleepSync(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err?.code === 'EPERM';
  }
}

export function atomicWriteFileSync(filePath, data, { maxRetries = 10, retryBaseMs = 35 } = {}) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2, 8)}.tmp`;
  fs.writeFileSync(tmpPath, data);
  const attempts = Math.max(1, Number(maxRetries) || 1);
  const baseMs = Math.max(5, Number(retryBaseMs) || 35);
  let lastErr = null;
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      fs.renameSync(tmpPath, filePath);
      lastErr = null;
      break;
    } catch (err) {
      lastErr = err;
      if (err && (err.code === 'EPERM' || err.code === 'EBUSY' || err.code === 'EACCES')) {
        sleepSync(baseMs * (attempt + 1));
        continue;
      }
      break;
    }
  }
  if (lastErr) {
    try { fs.unlinkSync(tmpPath); } catch {}
    throw lastErr;
  }
}

function parseLockOwner(raw) {
  const text = String(raw || '');
  const nlIdx = text.indexOf('\n');
  if (nlIdx < 0) return { complete: false, ownerPid: 0 };
  const firstLine = text.slice(0, nlIdx).replace(/\r$/, '');
  const ownerPid = Number.parseInt(firstLine, 10);
  const hasValidPid = /^\d+$/.test(firstLine) && Number.isInteger(ownerPid) && ownerPid > 0;
  return { complete: hasValidPid && text.split('\n').length >= 3, ownerPid: hasValidPid ? ownerPid : 0 };
}

function writeAllSync(fd, str) {
  const buf = Buffer.from(str, 'utf8');
  const written = fs.writeSync(fd, buf, 0, buf.length);
  if (written !== buf.length) {
    const err = new Error(`Short lock write (${written}/${buf.length} bytes)`);
    err.code = 'ESHORTWRITE';
    throw err;
  }
}

function inspectLockSnapshot(lockPath) {
  let st;
  try {
    st = fs.statSync(lockPath);
  } catch {
    return { stale: false };
  }
  const ageMs = Date.now() - st.mtimeMs;
  let raw;
  try {
    raw = fs.readFileSync(lockPath, 'utf8');
  } catch {
    return { stale: false };
  }
  const parsed = parseLockOwner(raw);
  const hasValidPid = parsed.ownerPid > 0;
  const ownerAlive = hasValidPid && isPidAlive(parsed.ownerPid);
  // Treat negative ageMs < -1000 as clock rollback when PID is confirmed dead on a complete lock record
  const deadAged = ageMs > 250 || (parsed.complete && ageMs < -1000);
  const staleDeadLock = hasValidPid && !ownerAlive && deadAged;
  const staleCorruptLock = !hasValidPid && (ageMs > 15000 || ageMs < -15000);
  const stale = staleDeadLock || staleCorruptLock || (!ownerAlive && ageMs > 120000);
  return { stale, ino: st.ino, mtimeMs: st.mtimeMs, raw };
}

function tryReclaimStaleGcLock(gcPath) {
  try {
    const gcStat = fs.statSync(gcPath);
    const gcAge = Date.now() - gcStat.mtimeMs;
    let gcRaw = '';
    let readOk = false;
    try {
      gcRaw = fs.readFileSync(gcPath, 'utf8');
      readOk = true;
    } catch {}
    if (readOk) {
      const parsed = parseLockOwner(gcRaw);
      const gcPid = parsed.ownerPid;
      if ((!isPidAlive(gcPid) && gcAge > 5000) || gcAge > 30000 || gcAge < -5000) {
        const reStat = fs.statSync(gcPath);
        const reRaw = fs.readFileSync(gcPath, 'utf8');
        if (reStat.ino === gcStat.ino && reRaw === gcRaw) {
          fs.unlinkSync(gcPath);
        }
      }
    } else if (gcAge > 30000 || gcAge < -5000) {
      fs.unlinkSync(gcPath);
    }
  } catch {}
}

function tryCleanupStaleLock(lockPath, expectedSnap = null) {
  const gcPath = `${lockPath}.gc`;
  let gcFd = null;
  const gcToken = `${process.pid}-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
  try {
    gcFd = fs.openSync(gcPath, 'wx');
    try {
      writeAllSync(gcFd, `${process.pid}\n${Date.now()}\n${gcToken}\n`);
    } catch {
      try { fs.closeSync(gcFd); } catch {}
      gcFd = null;
      try { fs.unlinkSync(gcPath); } catch {}
      return false;
    }
    try {
      const snap = inspectLockSnapshot(lockPath);
      if (
        snap.stale &&
        (!expectedSnap || (snap.ino === expectedSnap.ino && snap.raw === expectedSnap.raw))
      ) {
        const verifyStat = fs.statSync(lockPath);
        const verifyRaw = fs.readFileSync(lockPath, 'utf8');
        if (verifyStat.ino === snap.ino && verifyRaw === snap.raw) {
          fs.unlinkSync(lockPath);
          return true;
        }
      }
    } catch {}
    return false;
  } catch (err) {
    if (err?.code === 'EEXIST') {
      tryReclaimStaleGcLock(gcPath);
    }
    return false;
  } finally {
    if (gcFd !== null) {
      try { fs.closeSync(gcFd); } catch {}
      gcFd = null;
      try {
        if (fs.readFileSync(gcPath, 'utf8').includes(gcToken)) fs.unlinkSync(gcPath);
      } catch {}
    }
  }
}

export function withFileLockSync(lockPath, fn, { timeoutMs = 8000, retryMs = 25 } = {}) {
  fs.mkdirSync(path.dirname(lockPath), { recursive: true });
  const token = `${process.pid}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
  const sleepInterval = Math.max(5, Number(retryMs) || 25);
  let fd = null;
  const deadline = performance.now() + timeoutMs;
  while (fd === null) {
    let openedFd = null;
    try {
      openedFd = fs.openSync(lockPath, 'wx');
      try {
        writeAllSync(openedFd, `${process.pid}\n${Date.now()}\n${token}\n`);
      } catch (writeErr) {
        try { fs.closeSync(openedFd); } catch {}
        try { fs.unlinkSync(lockPath); } catch {}
        throw writeErr;
      }
      fd = openedFd;
    } catch (err) {
      if (err?.code !== 'EEXIST') throw err;
      try {
        const snap = inspectLockSnapshot(lockPath);
        if (snap.stale && tryCleanupStaleLock(lockPath, snap)) continue;
      } catch {}
      if (performance.now() > deadline) {
        const errTimeout = new Error('Library lock timed out; please retry');
        errTimeout.code = 'ELOCKTIMEOUT';
        throw errTimeout;
      }
      sleepSync(sleepInterval);
    }
  }
  try {
    return fn();
  } finally {
    try { fs.closeSync(fd); } catch {}
    try {
      if (fs.readFileSync(lockPath, 'utf8').includes(token)) fs.unlinkSync(lockPath);
    } catch {}
  }
}
