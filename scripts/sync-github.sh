#!/usr/bin/env bash
# Keep GitHub synchronized with local changes.
# Usage: ./scripts/sync-github.sh "commit message"
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

MSG="${1:-chore: sync updates}"

echo "==> Claude Code Moded — GitHub sync"
echo "    $(date -Iseconds)"

# Load local token if present (never committed)
if [[ -z "${GITHUB_TOKEN:-}" && -f "$ROOT/.secrets/github_token" ]]; then
  GITHUB_TOKEN="$(tr -d '\n' < "$ROOT/.secrets/github_token")"
  export GITHUB_TOKEN
fi

BRANCH="$(git rev-parse --abbrev-ref HEAD)"
REMOTE_URL="$(git remote get-url origin 2>/dev/null || true)"
if [[ -n "${GITHUB_TOKEN:-}" ]]; then
  AUTH_URL="https://itsme-didularashmika12:${GITHUB_TOKEN}@github.com/itsme-didularashmika12/claude-code-moded.git"
else
  AUTH_URL="${REMOTE_URL:-origin}"
fi

git add -A
# Never stage secrets
git reset HEAD -- \
  'config/*.env' \
  '.env' \
  '.env.*' \
  'config/free-models.env' \
  'config/arena.env' \
  'config/unlimited.env' \
  '.secrets' \
  '.secrets/*' \
  2>/dev/null || true

if git diff --cached | grep -E 'ghp_[A-Za-z0-9]{20,}|sk-or-v1-[A-Za-z0-9]{20,}|sk-ant-[A-Za-z0-9-]{20,}' >/dev/null 2>&1; then
  echo "ERROR: Possible secret detected in staged changes. Aborting."
  exit 1
fi

if ! git diff --cached --quiet; then
  git status -sb
  git commit -m "$MSG

Claude Code Moded by Didula Rashmika"
else
  echo "Nothing new to commit."
fi

git pull --rebase "$AUTH_URL" "$BRANCH" 2>/dev/null || true
git push -u "$AUTH_URL" "$BRANCH"
# restore clean remote url
git remote set-url origin https://github.com/itsme-didularashmika12/claude-code-moded.git
echo "==> Synced: $BRANCH → https://github.com/itsme-didularashmika12/claude-code-moded"
git log --oneline -3
