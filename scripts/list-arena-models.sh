#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
for f in "${ROOT}/config/arena.env" "${HOME}/.config/free-code/arena.env"; do
  [[ -f "$f" ]] && { set -a; source "$f"; set +a; }
done
KEY="${ARENA_API_KEY:-${ANTHROPIC_AUTH_TOKEN:-${ANTHROPIC_API_KEY:-}}}"
if [[ -z "$KEY" ]]; then
  echo "Set ARENA_API_KEY first (config/arena.env)"
  exit 1
fi
BASE="${ANTHROPIC_BASE_URL:-https://api.preview.arena.ai}"
echo "Listing models from $BASE/v1/models ..."
curl -sS "${BASE%/}/v1/models" \
  -H "Authorization: Bearer $KEY" \
  -H "Accept: application/json" | \
  python3 -c '
import json,sys
j=json.load(sys.stdin)
data=j.get("data") or j.get("models") or []
if isinstance(data, dict):
  data=list(data.values())
print(f"count={len(data)}")
for m in data[:80]:
  if isinstance(m, dict):
    print(m.get("id") or m.get("name") or m)
  else:
    print(m)
'
