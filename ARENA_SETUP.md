# Use Arena.ai models with this Claude Code fork

Arena provides an **Anthropic-compatible** Messages API + OpenAI chat completions gateway.

Official docs: https://portal.api.preview.arena.ai/docs/api-reference  
Keys: https://portal.api.preview.arena.ai/dashboard/keys  

## 1. Create Arena API key

1. Sign in at [arena.ai](https://arena.ai/)
2. Open [API Keys](https://portal.api.preview.arena.ai/dashboard/keys)
3. Create a **virtual API key** and copy it

## 2. Configure this project

```bash
cd /home/user/claude-code
cp config/arena.env.example config/arena.env
# edit config/arena.env → set ARENA_API_KEY=...
```

## 3. Run

```bash
chmod +x scripts/run-arena.sh scripts/list-arena-models.sh
./scripts/list-arena-models.sh    # list models available to your key
./scripts/run-arena.sh            # interactive Claude Code via Arena
./scripts/run-arena.sh -p "hello" --print --output-format text
```

Manual env (same as Arena docs):

```bash
export ANTHROPIC_BASE_URL=https://api.preview.arena.ai
export ANTHROPIC_AUTH_TOKEN=$ARENA_API_KEY
export ANTHROPIC_API_KEY=$ARENA_API_KEY
export ANTHROPIC_MODEL=claude-sonnet-4-6
export ANTHROPIC_DEFAULT_SONNET_MODEL=claude-sonnet-4-6
export ANTHROPIC_DEFAULT_HAIKU_MODEL=claude-haiku-4-5-20251001
export ANTHROPIC_DEFAULT_OPUS_MODEL=claude-opus-4-6
./cli-dev
```

## 4. Suggested models

| Role | Model id (examples from Arena docs) |
|------|--------------------------------------|
| Default / code | `claude-sonnet-4-6` |
| Fast explore | `claude-haiku-4-5-20251001` |
| Hard planning | `claude-opus-4-6` |
| Auto routing | pass routing modes if your key supports them (see Arena docs) |

List exact ids for your account:

```bash
curl https://api.preview.arena.ai/v1/models \
  -H "Authorization: Bearer $ARENA_API_KEY"
```

## 5. Multi-agent on Arena

```bash
export CLAUDE_CODE_USE_ARENA=1
export CLAUDE_CODE_MULTI_AGENT=1
export ARENA_API_KEY=...
export CLAUDE_CODE_AGENT_MODEL_LEAD=claude-sonnet-4-6
export CLAUDE_CODE_AGENT_MODEL_EXPLORE=claude-haiku-4-5-20251001
export CLAUDE_CODE_AGENT_MODEL_PLAN=claude-opus-4-6
export CLAUDE_CODE_AGENT_MODEL_CODE=claude-sonnet-4-6
./scripts/run-arena.sh
```

## Notes

- Arena is **not** the same as free OpenRouter `:free` routes — it uses your Arena credits/plan.
- When Arena is enabled (`CLAUDE_CODE_USE_ARENA=1` / `ARENA_API_KEY`), it takes priority over OpenRouter in bootstrap.
- Do not commit `config/arena.env` (contains secrets).
