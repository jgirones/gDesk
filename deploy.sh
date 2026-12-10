#!/usr/bin/env bash
# Builds the whole website: the pages (dist/) and what the contact form needs
# (server/vendor). Run it on the web server after every update of the repository.
set -euo pipefail
cd "$(dirname "$0")"

for tool in node npm php composer; do
    command -v "$tool" >/dev/null || { echo "deploy: '$tool' is not installed" >&2; exit 1; }
done

echo "==> Installing the packages of the pages"
npm ci --no-audit --no-fund

echo "==> Building the pages"
npm run build

echo "==> Installing the packages of the contact form"
composer install --no-dev --no-interaction --optimize-autoloader --working-dir=server

mkdir -p server/var download

# The installer stays in download/, outside dist/, so that building again does
# not delete it; this link makes it reachable at /download/ with dist/ as root.
ln -sfn ../download dist/download

echo
echo "Done: dist/ is ready."
[ -f server/config.php ] || echo "Note: server/config.php is missing. Copy server/config.example.php and fill it in, or the contact form will not send."
[ -f download/gDeskPoint-x64.msi ] || echo "Note: download/gDeskPoint-x64.msi is missing. The download buttons need it."
