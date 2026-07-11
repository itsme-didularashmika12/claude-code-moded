#!/usr/bin/env bash
# Claude Code Moded by Didula Rashmika — unlimited free multi-agent launcher
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
export PATH="${HOME}/.bun/bin:${PATH}"

echo ""
echo "  Claude Code Moded by Didula Rashmika"
echo "  Free multi-provider multi-agent platform"
echo ""

# Load stacked provider env files (first found wins per var via set -a)
for f in \
  "${HOME}/.config/free-code/unlimited.env" \
  "${ROOT}/config/unlimited.env" \
  "${ROOT}/config/arena.env" \
  "${ROOT}/config/free-models.env" \
  "${ROOT}/.env"
do
  if [[ -f "$f" ]]; then
    set -a
    # shellcheck disable=SC1090
    source "$f"
    set +a
    echo "  loaded $f"
  fi
done

export CLAUDE_CODE_UNLIMITED_FREE=1
export CLAUDE_CODE_FREE_MODE=1
export CLAUDE_CODE_MULTI_AGENT=1

# Prefer OpenRouter free if key present (best multi free catalog)
if [[ -n "${OPENROUTER_API_KEY:-}" ]]; then
  export CLAUDE_CODE_USE_OPENROUTER="${CLAUDE_CODE_USE_OPENROUTER:-1}"
fi
# Arena if key present (quality models / credits)
if [[ -n "${ARENA_API_KEY:-}" && -z "${OPENROUTER_API_KEY:-}" ]]; then
  export CLAUDE_CODE_USE_ARENA=1
fi
# Ollama local unlimited fallback
if [[ -z "${OPENROUTER_API_KEY:-}" && -z "${ARENA_API_KEY:-}" && -z "${GOOGLE_API_KEY:-}" && -z "${GROQ_API_KEY:-}" ]]; then
  export CLAUDE_CODE_USE_OLLAMA="${CLAUDE_CODE_USE_OLLAMA:-1}"
  echo "  tip: no cloud keys found — enabling Ollama local mode if available"
fi

# Default free role models if unset
export CLAUDE_CODE_AGENT_MODEL_LEAD="${CLAUDE_CODE_AGENT_MODEL_LEAD:-openrouter/free}"
export CLAUDE_CODE_AGENT_MODEL_EXPLORE="${CLAUDE_CODE_AGENT_MODEL_EXPLORE:-openai/gpt-oss-20b:free}"
export CLAUDE_CODE_AGENT_MODEL_PLAN="${CLAUDE_CODE_AGENT_MODEL_PLAN:-nvidia/nemotron-3-super-120b-a12b:free}"
export CLAUDE_CODE_AGENT_MODEL_CODE="${CLAUDE_CODE_AGENT_MODEL_CODE:-nvidia/nemotron-3-nano-30b-a3b:free}"
export CLAUDE_CODE_AGENT_MODEL_VERIFY="${CLAUDE_CODE_AGENT_MODEL_VERIFY:-openrouter/free}"
export CLAUDE_CODE_AGENT_MODEL_GENERAL="${CLAUDE_CODE_AGENT_MODEL_GENERAL:-openrouter/free}"

BIN="${ROOT}/cli-dev"
[[ -x "$BIN" ]] || BIN="${ROOT}/cli"
if [[ ! -x "$BIN" ]]; then
  echo "  building cli-dev..."
  bun run build:dev:full
  BIN="${ROOT}/cli-dev"
fi

echo "  multi-agent: ON"
echo "  lead model:  ${ANTHROPIC_MODEL:-$CLAUDE_CODE_AGENT_MODEL_LEAD}"
echo "  commands:    /free-models  /providers  /multi-agent"
echo ""
exec "$BIN" "$@"
