#!/usr/bin/env bash
# Launch free-code / Claude Code against Arena.ai models
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
export PATH="${HOME}/.bun/bin:${PATH}"

for f in \
  "${HOME}/.config/free-code/arena.env" \
  "${ROOT}/config/arena.env" \
  "${ROOT}/.arena.env"
do
  if [[ -f "$f" ]]; then
    set -a
    # shellcheck disable=SC1090
    source "$f"
    set +a
    echo "Loaded: $f"
  fi
done

if [[ -z "${ARENA_API_KEY:-}${ANTHROPIC_AUTH_TOKEN:-}${ANTHROPIC_API_KEY:-}" ]]; then
  echo "Missing Arena key."
  echo "1) Create a key: https://portal.api.preview.arena.ai/dashboard/keys"
  echo "2) Copy config/arena.env.example → config/arena.env"
  echo "3) Set ARENA_API_KEY=..."
  exit 1
fi

KEY="${ARENA_API_KEY:-${ANTHROPIC_AUTH_TOKEN:-$ANTHROPIC_API_KEY}}"
export CLAUDE_CODE_USE_ARENA=1

# Prefer Arena over OpenRouter free bootstrap / leftover free-model env
unset CLAUDE_CODE_USE_OPENROUTER || true
unset CLAUDE_CODE_FREE_MODE || true
unset OPENROUTER_API_KEY || true

export ANTHROPIC_BASE_URL="https://api.preview.arena.ai"
export ANTHROPIC_AUTH_TOKEN="$KEY"
export ANTHROPIC_API_KEY="$KEY"

# Force Arena model ids (ignore leftover OpenRouter free model env)
export ANTHROPIC_MODEL="${ARENA_MODEL:-${ANTHROPIC_MODEL_ARENA:-claude-sonnet-4-6}}"
# If previous free-mode left an openrouter-style model, replace it
case "${ANTHROPIC_MODEL}" in
  *":free"*|*"openrouter"*|*"nemotron"*|*"gpt-oss"*)
    export ANTHROPIC_MODEL="claude-sonnet-4-6"
    ;;
esac
export ANTHROPIC_DEFAULT_SONNET_MODEL="${ANTHROPIC_DEFAULT_SONNET_MODEL:-claude-sonnet-4-6}"
export ANTHROPIC_DEFAULT_HAIKU_MODEL="${ANTHROPIC_DEFAULT_HAIKU_MODEL:-claude-haiku-4-5-20251001}"
export ANTHROPIC_DEFAULT_OPUS_MODEL="${ANTHROPIC_DEFAULT_OPUS_MODEL:-claude-opus-4-6}"
# scrub free-model leftovers from haiku/sonnet/opus if they look non-Arena
case "${ANTHROPIC_DEFAULT_HAIKU_MODEL}" in *":free"*|*"gpt-oss"*|*"nemotron"*) export ANTHROPIC_DEFAULT_HAIKU_MODEL="claude-haiku-4-5-20251001";; esac
case "${ANTHROPIC_DEFAULT_SONNET_MODEL}" in *":free"*|*"gpt-oss"*|*"nemotron"*) export ANTHROPIC_DEFAULT_SONNET_MODEL="claude-sonnet-4-6";; esac
case "${ANTHROPIC_DEFAULT_OPUS_MODEL}" in *":free"*|*"gpt-oss"*|*"nemotron"*) export ANTHROPIC_DEFAULT_OPUS_MODEL="claude-opus-4-6";; esac

BIN="${ROOT}/cli-dev"
[[ -x "$BIN" ]] || BIN="${ROOT}/cli"
if [[ ! -x "$BIN" ]]; then
  echo "Building cli-dev..."
  bun run build:dev:full
  BIN="${ROOT}/cli-dev"
fi

echo "Arena Claude Code"
echo "  BASE_URL=$ANTHROPIC_BASE_URL"
echo "  MODEL=$ANTHROPIC_MODEL"
echo "  HAIKU=$ANTHROPIC_DEFAULT_HAIKU_MODEL"
echo "  OPUS=$ANTHROPIC_DEFAULT_OPUS_MODEL"
exec "$BIN" "$@"
