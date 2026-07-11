<p align="center">
  <img src="assets/banner.svg" alt="Claude Code Moded by Didula Rashmika" width="920" />
</p>

<h1 align="center">Claude Code Moded</h1>
<p align="center">
  <strong>by Didula Rashmika</strong><br/>
  Free multi-provider multi-agent coding platform<br/>
  <em>All free models. All agents. Zero lock-in.</em>
</p>

<p align="center">
  <a href="#quick-start"><img src="https://img.shields.io/badge/quick%20start-run--unlimited-7c3aed?style=for-the-badge" alt="Quick Start" /></a>
  <a href="#providers"><img src="https://img.shields.io/badge/providers-18+-22c55e?style=for-the-badge" alt="Providers" /></a>
  <a href="#free-models"><img src="https://img.shields.io/badge/free%20models-48+-d4af37?style=for-the-badge" alt="Free models" /></a>
  <a href="#multi-agent"><img src="https://img.shields.io/badge/multi--agent-ready-0ea5e9?style=for-the-badge" alt="Multi-agent" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/runtime-Bun-f472b6?style=flat-square&logo=bun&logoColor=white" alt="Bun" />
  <img src="https://img.shields.io/badge/language-TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/community-Innovation%20Sri%20Lanka-orange?style=flat-square" alt="Community" />
  <img src="https://img.shields.io/badge/brand-Didula%20Rashmika-111827?style=flat-square" alt="Brand" />
</p>

---

## What is this?

**Claude Code Moded** is a community-enhanced, buildable fork of Anthropic’s Claude Code CLI — turned into a **free multi-provider multi-agent coding platform**.

| Capability | Description |
|------------|-------------|
| **Multi-agent** | Lead + Explore / Plan / Code / Research / Verify specialists |
| **Free model stack** | OpenRouter `:free`, Gemini, Groq, Cerebras, GitHub Models, Cloudflare, HF, NVIDIA, Ollama, … |
| **Arena.ai** | First-class Anthropic-compatible gateway support |
| **Failover design** | Stack free tiers so one 429 doesn’t stop your agents |
| **Local unlimited** | Ollama for true uncapped local inference |

> **Honesty:** No cloud free tier is infinite forever. “Unlimited free” here means **stacked free quotas + failover + local Ollama**.

---

## Screenshots / UX

```text
  ╔══════════════════════════════════════════════════════════╗
  ║   Claude Code Moded              by Didula Rashmika      ║
  ║   Free multi-provider multi-agent coding platform        ║
  ║   All free models. All agents. Zero lock-in.             ║
  ╚══════════════════════════════════════════════════════════╝

  /free-models     → 48+ free models
  /providers       → 18 providers + key status
  /multi-agent     → role → model map
  /agents          → specialist agents
```

---

## Quick start

### Requirements
- [Bun](https://bun.sh) ≥ 1.3.11  
- macOS / Linux (Windows via WSL)  
- At least one provider key (OpenRouter recommended for free multi-model)

```bash
git clone https://github.com/itsme-didularashmika12/claude-code-moded.git
cd claude-code-moded

# Install + full experimental build
bun install
bun run build:dev:full

# Configure free stack
cp config/unlimited.env.example config/unlimited.env
# edit: OPENROUTER_API_KEY=sk-or-...

# Launch
./scripts/run-unlimited.sh
```

### One-shot (print mode)

```bash
./scripts/run-unlimited.sh -p "list files in this repo" \
  --print --output-format stream-json --verbose \
  --dangerously-skip-permissions \
  --model openrouter/free
```

### Arena.ai (quality / credits)

```bash
cp config/arena.env.example config/arena.env
# ARENA_API_KEY=...
./scripts/run-arena.sh
```

---

## Providers

| Provider | Free surface | Env |
|----------|--------------|-----|
| OpenRouter | 20+ `:free` models | `OPENROUTER_API_KEY` |
| Arena.ai | Multi-model gateway | `ARENA_API_KEY` |
| Google AI Studio | Gemini free tier | `GOOGLE_API_KEY` |
| Groq | Fast OSS free | `GROQ_API_KEY` |
| Cerebras | High token free | `CEREBRAS_API_KEY` |
| GitHub Models | Rate-limited free | `GITHUB_TOKEN` |
| Mistral | Experiment free | `MISTRAL_API_KEY` |
| DeepSeek | Credits / cheap | `DEEPSEEK_API_KEY` |
| Cloudflare Workers AI | Daily neurons | `CLOUDFLARE_API_TOKEN` |
| Hugging Face | Free inference | `HF_TOKEN` |
| NVIDIA NIM | Free prototyping | `NVIDIA_API_KEY` |
| Chutes / SambaNova / Together / Fireworks / Cohere | Community / trial | respective keys |
| **Ollama** | **Unlimited local** | `CLAUDE_CODE_USE_OLLAMA=1` |
| Custom LiteLLM proxy | Your stack | `ANTHROPIC_BASE_URL` |

In-session:

```text
/providers
/providers chain
/free-models
/free-models unlimited
```

---

## Multi-agent

```text
Lead (main) ──spawn──► Explore  (fast search)
                   ├── Plan     (architecture)
                   ├── Code     (implementation)
                   ├── Research (deep read-only)
                   └── Verify   (adversarial tests)
```

Default free role map:

| Role | Model |
|------|--------|
| lead | `openrouter/free` |
| explore | `openai/gpt-oss-20b:free` |
| plan | `nvidia/nemotron-3-super-120b-a12b:free` |
| code | `nvidia/nemotron-3-nano-30b-a3b:free` |
| verify | `openrouter/free` |

```bash
export CLAUDE_CODE_MULTI_AGENT=1
export CLAUDE_CODE_UNLIMITED_FREE=1
./scripts/run-unlimited.sh
```

---

## Free models

OpenRouter free routes (live-tested examples):

- `openrouter/free` — auto free router  
- `nvidia/nemotron-3-nano-30b-a3b:free`  
- `nvidia/nemotron-3-super-120b-a12b:free`  
- `openai/gpt-oss-20b:free` / `openai/gpt-oss-120b:free`  
- `qwen/qwen3-coder:free`  
- `google/gemma-4-31b-it:free`  
- `meta-llama/llama-3.3-70b-instruct:free`  

Full list in session: `/free-models`

---

## Project layout

```text
src/
  branding.ts                 # Brand: Claude Code Moded by Didula Rashmika
  utils/model/
    freeModels.ts             # Catalog + 18 providers
    freeProviderBootstrap.ts  # Auto base URL / keys
    freeRouter.ts             # Unlimited failover design
  tools/AgentTool/built-in/
    freeMultiAgents.ts        # Free specialist agents
  commands/
    free-models/              # /free-models
    multi-agent/              # /multi-agent
    providers/                # /providers
scripts/
  run-unlimited.sh            # Main free multi-agent launcher
  run-arena.sh                # Arena.ai launcher
  run-multi-agent.sh
  sync-github.sh              # Keep GitHub in sync
config/
  *.env.example               # Safe templates (no secrets)
PLATFORM.md                   # Platform deep-dive
ARENA_SETUP.md                # Arena wiring
MULTI_AGENT_FREE.md           # Multi-agent free guide
```

---

## Build

```bash
bun install
bun run build              # ./cli
bun run build:dev          # ./cli-dev
bun run build:dev:full     # all experimental flags → ./cli-dev
bun run dev                # run from source
```

---

## Sync with GitHub

```bash
# After local changes
./scripts/sync-github.sh "feat: your message"

# Or manually
git add -A
git status   # ensure no secrets
git commit -m "feat: ..."
git push origin main
```

Never commit `config/*.env` (gitignored). Only `*.env.example` files are safe.

---

## Docs

| Doc | Content |
|-----|---------|
| [PLATFORM.md](./PLATFORM.md) | Free multi-provider platform design |
| [ARENA_SETUP.md](./ARENA_SETUP.md) | Arena.ai + Claude Code |
| [MULTI_AGENT_FREE.md](./MULTI_AGENT_FREE.md) | Multi-agent free wiring |
| [DEV_SETUP.md](./DEV_SETUP.md) | Local development notes |
| [FEATURES.md](./FEATURES.md) | Feature-flag audit |

---

## Security

- **Do not** paste API keys / GitHub tokens into public issues or commits  
- Rotate any key that was shared in chat  
- `config/*.env` is gitignored — keep secrets there only  

---

## Disclaimer & license

- Original Claude Code source is the property of **Anthropic**.  
- This repository is a **community research / development fork** based on source that became publicly available via npm source map exposure (2026-03-31), plus free-provider and multi-agent extensions.  
- Not affiliated with Anthropic. Use at your own risk.  
- Branding: **Claude Code Moded by Didula Rashmika** · Community: Innovation Sri Lanka  

---

## Author

**Didula Rashmika**  
Claude Code Moded · Free multi-agent platform  

<p align="center">
  <sub>Built with ❤️ for free multi-agent builders</sub>
</p>
