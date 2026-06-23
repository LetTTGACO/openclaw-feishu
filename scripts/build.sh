#!/usr/bin/env bash
# Build the openclaw-feishu plugin and pack a publishable tarball.
# Self-contained: run from anywhere after `pnpm install` (or `npm install`)
# in this directory — tsdown is a local devDependency.
#
# Usage:
#   ./scripts/build.sh          # build dist/ + pack release/*.tgz
#   ./scripts/build.sh --build  # build dist/ only, skip packing
set -euo pipefail

cd "$(dirname "$0")/.."

if [ ! -d node_modules/tsdown ]; then
  echo "==> tsdown not found in node_modules; run 'pnpm install' (or 'npm install') first." >&2
  exit 1
fi

echo "==> Building dist/ via tsdown"
pnpm run build

if [ "${1:-}" = "--build" ]; then
  echo "==> Skipping pack (--build)"
  exit 0
fi

echo "==> Packing tarball into release/"
mkdir -p release
# --ignore-scripts: never run lifecycle scripts from packed deps (safe install).
npm pack --ignore-scripts
mv -f ./*.tgz release/

echo "==> Done. Tarball:"
ls -la release/*.tgz
