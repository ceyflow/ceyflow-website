#!/usr/bin/env bash
# Rebuilds the public product demo at /showcase from the private ceyflow-core repo.
# Only the built demo (no source code, no keys) is copied into this public repo.
#
#   ./scripts/update-showcase.sh [path-to-ceyflow-core]
#
# SITE_BASE must match NEXT_PUBLIC_BASE_PATH used for this website's build
# ("" on a custom domain, "/ceyflow-website" on <org>.github.io/ceyflow-website).
set -euo pipefail
CORE="${1:-../ceyflow-core}"
SITE_BASE="${SITE_BASE:-}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"

cd "$CORE"
# Demo mode: build with no Supabase keys so it runs on sample data in the browser.
env -u NEXT_PUBLIC_SUPABASE_URL -u NEXT_PUBLIC_SUPABASE_ANON_KEY \
  NEXT_PUBLIC_BASE_PATH="$SITE_BASE/showcase" \
  NEXT_PUBLIC_DEMO_BACK_URL="$SITE_BASE/" \
  npm run build

rm -rf "$HERE/public/showcase"
cp -R out "$HERE/public/showcase"
echo "Demo copied to public/showcase (from $(git -C "$CORE" rev-parse --short HEAD))"
