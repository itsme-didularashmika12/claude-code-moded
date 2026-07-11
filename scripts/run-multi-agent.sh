#!/usr/bin/env bash
# Launch free-code in multi-agent free-model mode.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

export PATH="${HOME}/.bun/bin:${PATH}"

# Load optional user env file
for f in \
  "${HOME}/.config/free-code/free-models.env" \
  "${ROOT}/config/free-models.env" \
  "${ROOT}/.env"
do
  if [[ -f "$f" ]]; then
    # shellcheck disable=SC1090
    set -a; source "$f"; set +a
    echo "Loaded env: $f"
  fi
done

export CLAUDE_CODE_FREE_MODE="${CLAUDE_CODE_FREE_MODE:-1}"
export CLAUDE_CODE_MULTI_AGENT="${CLAUDE_CODE_MULTI_AGENT:-1}"

# Prefer OpenRouter when key present
if [[ -n "${OPENROUTER_API_KEY:-}" ]]; then
  export CLAUDE_CODE_USE_OPENROUTER="${CLAUDE_CODE_USE_OPENROUTER:-1}"
fi

BIN="${ROOT}/cli-dev"
if [[ ! -x "$BIN" ]]; then
  BIN="${ROOT}/cli"
fi
if [[ ! -x "$BIN" ]]; then
  echo "No binary found — building cli-dev (full features)..."
  bun run build:dev:full
  BIN="${ROOT}/cli-dev"
fi

echo "Starting free-code multi-agent..."
echo "  FREE_MODE=$CLAUDE_CODE_FREE_MODE MULTI_AGENT=$CLAUDE_CODE_MULTI_AGENT"
echo "  BASE_URL=${ANTHROPIC_BASE_URL:-'(default / auto)'}"
echo "  MODEL=${ANTHROPIC_MODEL:-'(role defaults)'}"
echo "  Commands: /free-models  /multi-agent  /agents  /model"
exec "$BIN" "$@"
