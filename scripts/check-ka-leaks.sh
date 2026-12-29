#!/usr/bin/env bash
# Pre-deploy leak check for Bengaluru & Karnataka URLs (from ACS Audit PDF p.12)
# Usage: bash scripts/check-ka-leaks.sh [BASE_URL]
# Example (staging): bash scripts/check-ka-leaks.sh https://staging.advancecorporatesecurity.com

set -euo pipefail

BASE="${1:-https://advancecorporatesecurity.com}"
LIVE="https://advancecorporatesecurity.com"

urls=$(curl -sS "$BASE/sitemap-south-india.xml" "$BASE/sitemap-karnataka.xml" \
  | grep -oE '<loc>[^<]+' \
  | sed "s#<loc>##; s#$LIVE#$BASE#" \
  | grep -Ei 'bengaluru|karnataka|/location/' || true)

if [ -z "$urls" ]; then
  echo "No Bengaluru/Karnataka URLs found in sitemaps at $BASE"
  exit 1
fi

PATTERN='PSARA|security[ -](guard|compan)|gunm[ae]n|bouncer|armed (guard|sentr)|union-free|non-union'
fail=0
count=0

for u in $urls; do
  count=$((count + 1))
  if curl -sS "$u" | grep -qiE "$PATTERN"; then
    echo "LEAK: $u"
    fail=1
  fi
done

if [ "$fail" -eq 0 ]; then
  echo "PASS: Checked $count Bengaluru/Karnataka URLs at $BASE — zero leaks found."
fi

exit "$fail"
