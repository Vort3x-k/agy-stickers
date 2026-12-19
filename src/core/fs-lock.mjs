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

export function withFileLockSync(lockPath, fn, { timeoutMs = 8000, retryMs = 25 } = {}) {
  fs.mkdirSync(path.dirname(lockPath), { recursive: true });
  const token = `${process.pid}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
  const sleepInterval = Math.max(5, Number(retryMs) || 25);
  let fd = null;
  const deadline = Date.now() + timeoutMs;
  while (fd === null) {
    try {
      fd = fs.openSync(lockPath, 'wx');
      fs.writeSync(fd, `${process.pid}\n${Date.now()}\n${token}\n`);
    } catch (err) {
      if (err?.code !== 'EEXIST') throw err;
      try {
        const st = fs.statSync(lockPath);
        const ageMs = Date.now() - st.mtimeMs;
        let ownerPid = 0;
        try {
          ownerPid = Number.parseInt(fs.readFileSync(lockPath, 'utf8').split(/\r?\n/, 1)[0], 10);
        } catch {}
        const hasValidPid = Number.isInteger(ownerPid) && ownerPid > 0;
        const ownerAlive = hasValidPid && isPidAlive(ownerPid);
        const staleDeadLock = hasValidPid && !ownerAlive && ageMs > 250;
        const staleCorruptLock = !hasValidPid && ageMs > 15000;
        if (staleDeadLock || staleCorruptLock || (!ownerAlive && ageMs > 120000)) {
          fs.unlinkSync(lockPath);
          continue;
        }
      } catch {}
      if (Date.now() > deadline) {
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
