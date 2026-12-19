import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

test('Install/uninstall scripts enforce strict OS line endings, ASCII safety, POSIX syntax, and UIPI-safe relaunch', () => {
  for (const name of ['install.bat', 'uninstall.bat']) {
    const raw = fs.readFileSync(path.join(ROOT, name));
    const text = raw.toString('utf8');
    // Must not start with UTF-8 BOM
    assert.equal(raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf, false, `${name} must not have UTF-8 BOM`);
    // Must be pure ASCII so cmd.exe never corrupts byte offsets after chcp 65001
    assert.equal(/[^\x00-\x7f]/.test(text), false, `${name} must stay pure ASCII`);
    // Must use strict CRLF line endings (zero bare LF)
    assert.equal(text.includes('\r\n'), true, `${name} must use CRLF`);
    assert.equal(/(^|[^\r])\n/.test(text), false, `${name} must not contain bare LF`);
    assert.equal(
      text.includes('"%NODE_BIN%" -e "process.exit(parseInt(process.versions.node,10)>=20?0:1)" >nul 2>nul || ('),
      true,
      `${name} must use direct node -e version guard with || fallback`,
    );
  }

  for (const name of ['install.sh', 'uninstall.sh']) {
    const raw = fs.readFileSync(path.join(ROOT, name));
    const text = raw.toString('utf8');
    assert.equal(raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf, false, `${name} must not have UTF-8 BOM`);
    assert.equal(text.includes('\r'), false, `${name} must use strict LF line endings`);
    assert.equal(text.startsWith('#!/bin/sh\n'), true, `${name} must start with POSIX #!/bin/sh`);
    if (process.platform !== 'win32') {
      execFileSync('sh', ['-n', path.join(ROOT, name)], { encoding: 'utf8' });
    }
  }

  if (process.platform === 'win32') {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-bat-test-'));
    try {
      for (const name of ['install.bat', 'uninstall.bat']) {
        const src = fs.readFileSync(path.join(ROOT, name), 'utf8');
        const safe = src
          .replace(/(?:"%NODE_BIN%"|node)\s+"(?:%~dp0|%SCRIPT_DIR%)dist\\cli\.mjs"[^\r\n]*/g, 'echo REACHED_CLI_OK')
          .replace(/\r\npause\r\n/g, '\r\nrem pause\r\n')
          .replace(/\r\npause$/g, '\r\nrem pause');
        const batPath = path.join(tmpDir, name);
        fs.writeFileSync(batPath, safe, 'ascii');
        const out = execFileSync('cmd.exe', ['/c', batPath], { encoding: 'utf8' });
        assert.equal(out.includes('is not recognized'), false, `${name} cmd.exe parse error:\n${out}`);
        assert.equal(out.includes('REACHED_CLI_OK'), true, `${name} did not reach node CLI:\n${out}`);

        // Verify both positive (1) and negative NTSTATUS (-1) exit codes abort cleanly even when ERRORLEVEL env is shadowed
        for (const code of [1, -1]) {
          const failBat = safe.replace(
            'process.exit(parseInt(process.versions.node,10)>=20?0:1)',
            `process.exit(${code})`,
          );
          const failPath = path.join(tmpDir, `fail-${code}-${name}`);
          fs.writeFileSync(failPath, failBat, 'ascii');
          let failedExit = 0;
          let failOut = '';
          try {
            execFileSync('cmd.exe', ['/c', failPath], {
              encoding: 'utf8',
              stdio: 'pipe',
              env: { ...process.env, ERRORLEVEL: '0' },
            });
          } catch (err) {
            failedExit = err.status;
            failOut = `${err.stdout || ''}${err.stderr || ''}`;
          }
          assert.equal(failedExit, 1, `${name} must exit 1 on Node check exit(${code})`);
          assert.equal(failOut.includes('Node.js 20+ is required'), true, `${name} must print upgrade message on exit(${code})`);
          assert.equal(failOut.includes('REACHED_CLI_OK'), false, `${name} must not reach CLI on exit(${code})`);
        }
      }
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }

  const managerSrc = fs.readFileSync(path.join(ROOT, 'src', 'desktop', 'manager.mjs'), 'utf8');
  assert.equal(
    managerSrc.includes("spawn('explorer.exe'"),
    true,
    'Windows relaunch must delegate via explorer.exe to avoid UIPI elevation lock',
  );
});
