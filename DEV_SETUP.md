# Claude Code (Developable) — Local Setup

Downloaded and built for you on **2026-07-11**.

## What this is

Community **buildable fork** of Anthropic’s Claude Code CLI ([freecodexyz/free-code](https://github.com/freecodexyz/free-code)), based on the source snapshot that became public via an npm source map exposure (2026-03-31).

- **Version stamp:** 2.1.87-style snapshot  
- **Source files:** ~1,914 TypeScript/TSX files under `src/`  
- **Runtime:** Bun  
- **Built binary (full experimental flags):** `./cli-dev` (~196 MB)

**Important:** Original Claude Code source is Anthropic’s property. This is a community research/development fork of publicly exposed source — not an official Anthropic product or license grant. Use at your own risk; review code before running untrusted builds.

---

## Location

```
/home/user/claude-code
```

| Path | Purpose |
|------|---------|
| `src/` | Full TypeScript source (edit here) |
| `scripts/build.ts` | Build system |
| `package.json` | Scripts & dependencies |
| `cli-dev` | Built binary (dev + all experimental features) |
| `FEATURES.md` | Feature-flag audit |
| `README.md` | Upstream fork docs |

---

## Prerequisites

Already installed in this environment:

- **Bun** → `~/.bun/bin/bun` (v1.3.14)
- **Git**, **Node/npm** available

Add Bun to your shell if needed:

```bash
export BUN_INSTALL="$HOME/.bun"
export PATH="$BUN_INSTALL/bin:$PATH"
```

---

## Develop

```bash
cd /home/user/claude-code
export PATH="$HOME/.bun/bin:$PATH"

# Install deps (already done once)
bun install

# Run from source (no compile step)
bun run dev

# Or use the prebuilt full-feature binary
./cli-dev --help
./cli-dev -p "say hello" --output-format text
```

### Build variants

| Command | Output | Features |
|---------|--------|----------|
| `bun run build` | `./cli` | Production-like |
| `bun run build:dev` | `./cli-dev` | Dev stamp |
| `bun run build:dev:full` | `./cli-dev` | **All experimental flags** (already built) |
| `bun run compile` | `./dist/cli` | Alternate compile path |

---

## Authentication / providers

You need a model provider. Common options:

```bash
# Anthropic API (default)
export ANTHROPIC_API_KEY="sk-ant-..."

# Or run the binary and use interactive /login
./cli-dev
# then: /login
```

Supported by this fork (see `README.md`):

- Anthropic direct API  
- OpenAI Codex  
- Amazon Bedrock  
- Google Vertex  
- Azure Foundry  

---

## Project map (high level)

```
src/
  entrypoints/     # CLI entry (cli.tsx)
  commands/        # Slash commands (/login, /mcp, /doctor, …)
  tools/           # Agent tools (Bash, Edit, Read, …)
  services/        # API, auth, memory, telemetry stubs, …
  components/      # Ink/React terminal UI
  hooks/           # React hooks
  utils/           # Shared utilities
  cli/             # CLI handlers & transports
```

Edit source under `src/`, then either:

1. `bun run dev` for quick iteration, or  
2. `bun run build:dev:full` to rebuild `./cli-dev`.

---

## Multi-agent + free models (NEW)

This tree is extended for free multi-agent coding. See **`MULTI_AGENT_FREE.md`**.

```bash
# 1. Put your OpenRouter key in config/free-models.env
# 2. Launch
./scripts/run-multi-agent.sh

# In session:
/free-models          # 28 free models catalog
/multi-agent enable   # turn on free multi-agent
/agents               # specialist agents (Explore/Plan/Code/Verify/…)
/model                # includes 🆓 free models
```

Role defaults (OpenRouter free routes):

| Role | Model |
|------|--------|
| lead | `meta-llama/llama-3.3-70b-instruct:free` |
| explore | `google/gemma-3-27b-it:free` |
| plan | `deepseek/deepseek-r1:free` |
| code | `qwen/qwen3-coder:free` |
| verify | `deepseek/deepseek-chat-v3-0324:free` |

## Official (non-source) Claude Code

If you only need the **official** product (not source development):

```bash
npm install -g @anthropic-ai/claude-code
```

---

## Other useful community repos

| Repo | Notes |
|------|--------|
| [freecodexyz/free-code](https://github.com/freecodexyz/free-code) | **This one** — buildable, multi-provider |
| [T-Lab-CUHKSZ/claude-code](https://github.com/T-Lab-CUHKSZ/claude-code) | Research fork + config UI |
| [777genius/claude-code-source-code-full](https://github.com/777genius/claude-code-source-code-full) | Snapshot + explorer MCP |

Reddit note: some clone repos have been malware-laden — stick to well-starred forks and audit before `curl | bash` elsewhere.

## Claude Code Moded by Didula Rashmika

See **PLATFORM.md** for the free multi-provider multi-agent platform.

```bash
./scripts/run-unlimited.sh
/free-models
/providers
/multi-agent
```
