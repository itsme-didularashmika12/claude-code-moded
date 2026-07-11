# Multi-Agent + Free Models

This free-code fork is wired for **multi-agent coding** on **free LLM providers**.

## What changed

| Area | Change |
|------|--------|
| Free model catalog | `src/utils/model/freeModels.ts` — 25+ free models |
| Provider bootstrap | `src/utils/model/freeProviderBootstrap.ts` — auto `ANTHROPIC_BASE_URL` / keys |
| Free specialist agents | `src/tools/AgentTool/built-in/freeMultiAgents.ts` |
| Project agents | `.claude/agents/{explore,plan,code,verify,research}.md` |
| Slash commands | `/free-models`, `/multi-agent` |
| Model picker | Free models appear under `/model` with 🆓 prefix |
| Launch script | `scripts/run-multi-agent.sh` |
| Env example | `config/free-models.env.example` |

## Architecture

```
┌─────────────────────────────────────────────┐
│  LEAD (main REPL)                           │
│  model: CLAUDE_CODE_AGENT_MODEL_LEAD        │
│  tools: Agent, TeamCreate, Bash, Edit, …    │
└───────────┬─────────────────────────────────┘
            │ spawns
   ┌────────┼────────┬──────────┬──────────┐
   ▼        ▼        ▼          ▼          ▼
Explore   Plan     Code      Research   Verify
(haiku)  (opus)  (sonnet)   (haiku)   (sonnet)
  free      free     free       free      free
```

In free mode, Anthropic aliases map to free models:

| Alias | Role | Default free model |
|-------|------|--------------------|
| haiku | explore | `llama-3.1-8b-instant` (or OpenRouter free) |
| sonnet | code | `deepseek-chat` / Qwen coder free |
| opus | plan | `deepseek-reasoner` / R1 free |
| main | lead | `gemini-2.5-flash` / Llama 3.3 free |

## Quick start (OpenRouter — recommended)

1. Get a free key: https://openrouter.ai/keys  
2. Configure:

```bash
cd /home/user/claude-code
cp config/free-models.env.example config/free-models.env
# edit config/free-models.env — set OPENROUTER_API_KEY
```

3. Run:

```bash
chmod +x scripts/run-multi-agent.sh
./scripts/run-multi-agent.sh
```

Or manually:

```bash
export CLAUDE_CODE_FREE_MODE=1
export CLAUDE_CODE_MULTI_AGENT=1
export CLAUDE_CODE_USE_OPENROUTER=1
export OPENROUTER_API_KEY=sk-or-v1-...
export CLAUDE_CODE_AGENT_MODEL_LEAD='meta-llama/llama-3.3-70b-instruct:free'
export CLAUDE_CODE_AGENT_MODEL_EXPLORE='google/gemma-3-27b-it:free'
export CLAUDE_CODE_AGENT_MODEL_PLAN='deepseek/deepseek-r1:free'
export CLAUDE_CODE_AGENT_MODEL_CODE='qwen/qwen3-coder:free'
export CLAUDE_CODE_AGENT_MODEL_VERIFY='deepseek/deepseek-chat-v3-0324:free'
./cli-dev
```

## In-session commands

```
/free-models              # full free catalog
/free-models status       # which provider/keys are active
/free-models openrouter   # only OpenRouter free routes
/free-models code         # models good for coding role
/multi-agent              # role → model map
/multi-agent enable       # turn on free multi-agent in this process
/multi-agent coordinator  # also enable coordinator mode
/agents                   # UI for agent definitions
/model                    # picker includes 🆓 free models
```

## How the lead uses agents

Ask the lead to delegate, e.g.:

> Spawn Explore to find auth middleware, Plan a JWT refresh flow, Code to implement it, then Verify.

The main agent uses the **Agent** tool (and optionally **TeamCreate**) to spawn workers with the free role models.

## Other free providers

| Provider | Env |
|----------|-----|
| OpenRouter | `OPENROUTER_API_KEY` + `CLAUDE_CODE_USE_OPENROUTER=1` |
| Google Gemini | `GOOGLE_API_KEY` + Anthropic-compat proxy URL |
| Groq | `GROQ_API_KEY` + proxy URL |
| DeepSeek | `DEEPSEEK_API_KEY` + proxy URL |
| Ollama local | `CLAUDE_CODE_USE_OLLAMA=1` + proxy → Ollama |
| Custom LiteLLM | `ANTHROPIC_BASE_URL` + `ANTHROPIC_API_KEY` |

**Protocol note:** Claude Code speaks the **Anthropic Messages API**.  
OpenRouter supports this natively. Groq/Gemini/Ollama are primarily OpenAI-compatible — put [LiteLLM](https://docs.litellm.ai) (or similar) in front and set `*_ANTHROPIC_BASE_URL` / `ANTHROPIC_BASE_URL`.

Example LiteLLM config sketch:

```yaml
model_list:
  - model_name: llama-3.3-70b-versatile
    litellm_params:
      model: groq/llama-3.3-70b-versatile
      api_key: os.environ/GROQ_API_KEY
```

```bash
export ANTHROPIC_BASE_URL=http://127.0.0.1:4000
export ANTHROPIC_API_KEY=sk-anything
export CLAUDE_CODE_FREE_MODE=1
export CLAUDE_CODE_MULTI_AGENT=1
```

## Rebuild after source changes

```bash
export PATH="$HOME/.bun/bin:$PATH"
cd /home/user/claude-code
bun run build:dev:full
./cli-dev --help
```

## Limits & honesty

- Free tiers have **rate limits** (especially OpenRouter `:free` routes).  
- Model availability on `:free` routes changes often — check `/free-models` and OpenRouter’s site.  
- Multi-agent multiplies request volume; expect throttling.  
- Original Claude Code IP remains Anthropic’s; this is a community research fork.
