#!/bin/sh
set -e
DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
cd "${TMPDIR:-/tmp}"
echo "[AGY Stickers] Launching uninstaller..."
if ! command -v node >/dev/null 2>&1; then
  echo "[ERROR] Node.js 18+ is required. Please install Node.js from https://nodejs.org/" >&2
  exit 1
fi
exec node "$DIR/dist/cli.mjs" uninstall --interactive "$@"
