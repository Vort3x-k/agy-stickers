#!/bin/sh
set -e
DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
cd "${TMPDIR:-/tmp}"
echo "[AGY Stickers] Launching uninstaller..."
if ! command -v node >/dev/null 2>&1; then
  echo "[ERROR] Node.js 20+ is required. Please install Node.js from https://nodejs.org/" >&2
  exit 1
fi
NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]" 2>/dev/null || echo 0)
case "$NODE_MAJOR" in ''|*[!0-9]*) NODE_MAJOR=0 ;; esac
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "[ERROR] Node.js 20+ is required (found $(node -v 2>/dev/null || echo unknown)). Please upgrade from https://nodejs.org/" >&2
  exit 1
fi
exec node "$DIR/dist/cli.mjs" uninstall --interactive "$@"
