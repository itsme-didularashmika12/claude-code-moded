#!/usr/bin/env bash
# Keep GitHub synchronized with local changes.
# Usage: ./scripts/sync-github.sh "commit message"
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

MSG="${1:-chore: sync updates}"

echo "==> Claude Code Moded — GitHub sync"
echo "    $(date -Iseconds)"

# Safety: refuse if common secret patterns are staged
git add -A

# Unstage any env secrets if they slipped in
git reset HEAD -- \
  'config/*.env' \
  '.env' \
  '.env.*' \
  'config/free-models.env' \
  'config/arena.env' \
  'config/unlimited.env' \
  2>/dev/null || true

# Scan staged diff for high-risk tokens
if git diff --cached | grep -E 'ghp_[A-Za-z0-9]{20,}|sk-or-v1-[A-Za-z0-9]{20,}|sk-ant-[A-Za-z0-9-]{20,}' >/dev/null 2>&1; then
  echo "ERROR: Possible secret detected in staged changes. Aborting."
  echo "Remove secrets, then retry."
  exit 1
fi

if git diff --cached --quiet; then
  echo "Nothing to commit. Pulling remote..."
  git pull --rebase origin main || git pull --rebase origin master || true
  git push origin HEAD
  echo "Done (push only)."
  exit 0
fi

git status -sb
git commit -m "$MSG

Claude Code Moded by Didula Rashmika"

# Prefer main
BRANCH="$(git rev-parse --abbrev-ref HEAD)"

# Load local token if present (never committed)
if [[ -z "${GITHUB_TOKEN:-}" && -f "$ROOT/.secrets/github_token" ]]; then
  GITHUB_TOKEN="$(tr -d "\n" < "$ROOT/.secrets/github_token")"
  export GITHUB_TOKEN
fi
REMOTE_URL="$(git remote get-url origin)"
if [[ -n "${GITHUB_TOKEN:-}" && "$REMOTE_URL" == https://github.com/* ]]; then
  AUTH_URL="https://itsme-didularashmika12:${GITHUB_TOKEN}@github.com/itsme-didularashmika12/claude-code-moded.git"
else
  AUTH_URL="$REMOTE_URL"
fi

git pull --rebase origin "$BRANCH" 2>/dev/null || true
git push -u "$AUTH_URL" "$BRANCH"
echo "==> Synced: $BRANCH"
git log --oneline -3
