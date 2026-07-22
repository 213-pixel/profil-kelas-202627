#!/usr/bin/env bash
set -euo pipefail

message="${1:-update $(date '+%Y-%m-%d %H:%M:%S')}"

git add -A

if git diff --cached --quiet; then
  echo "Tidak ada perubahan baru untuk dikirim."
  exit 0
fi

git commit -m "$message"
git push
