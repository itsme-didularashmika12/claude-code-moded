# Claude Code Moded by Didula Rashmika

**Free multi-provider multi-agent coding platform**

> All free models. All agents. Zero lock-in.

Built for the **Innovation Sri Lanka** community — stacking every free LLM tier so your agents keep working when one provider rate-limits you.

---

## Honest “unlimited free”

No cloud API is truly 100% unlimited free forever. This platform gets as close as possible by:

1. **Stacking free tiers** — OpenRouter `:free`, Gemini, Groq, Cerebras, GitHub Models, Cloudflare, HF, NVIDIA NIM, Mistral, DeepSeek, …
2. **Multi-agent role routing** — explore/plan/code/verify on different free models
3. **Failover chain** — when one provider returns 429, rotate to the next
4. **Local Ollama** — true unlimited on your hardware (last resort / privacy mode)
5. **Arena.ai BYOK** — optional quality models when you have credits

---

## Providers included

| Provider | Free surface | Env key |
|----------|--------------|---------|
| **OpenRouter** | 20+ `:free` models | `OPENROUTER_API_KEY` |
| **Arena.ai** | Multi-model gateway (credits) | `ARENA_API_KEY` |
| **Google AI Studio** | Gemini Flash/Pro free | `GOOGLE_API_KEY` |
| **Groq** | Fast Llama/Gemma free | `GROQ_API_KEY` |
| **Cerebras** | High token free tier | `CEREBRAS_API_KEY` |
| **GitHub Models** | Free rate-limited frontier | `GITHUB_TOKEN` |
| **Mistral** | Experiment free mode | `MISTRAL_API_KEY` |
| **DeepSeek** | Credits / cheap coding | `DEEPSEEK_API_KEY` |
| **Cloudflare Workers AI** | ~10k neurons/day | `CLOUDFLARE_API_TOKEN` |
| **Hugging Face** | Free inference | `HF_TOKEN` |
| **NVIDIA NIM** | Free prototyping | `NVIDIA_API_KEY` |
| **Chutes** | Community free OSS | `CHUTES_API_KEY` |
| **SambaNova / Together / Fireworks / Cohere** | Trial credits | respective keys |
| **Ollama** | Unlimited local | `CLAUDE_CODE_USE_OLLAMA=1` |
| **Custom LiteLLM proxy** | Your stack | `ANTHROPIC_BASE_URL` |

---

## Quick start

```bash
cd /home/user/claude-code

# 1. Add keys (at least OpenRouter recommended)
cp config/unlimited.env.example config/unlimited.env
# edit OPENROUTER_API_KEY=...

# 2. Launch unlimited free multi-agent
./scripts/run-unlimited.sh

# 3. In session
/free-models          # full free catalog
/providers            # all providers + key status
/providers chain      # failover order
/multi-agent          # role → model map
/agents               # specialist agents
```

One-shot:

```bash
./scripts/run-unlimited.sh -p "say hello" --print --output-format stream-json --verbose \
  --dangerously-skip-permissions --model openrouter/free
```

Arena quality mode:

```bash
./scripts/run-arena.sh
```

---

## Multi-agent defaults (free)

| Role | Default free model |
|------|--------------------|
| lead | `openrouter/free` |
| explore | `openai/gpt-oss-20b:free` |
| plan | `nvidia/nemotron-3-super-120b-a12b:free` |
| code | `nvidia/nemotron-3-nano-30b-a3b:free` |
| verify | `openrouter/free` |

Override: `CLAUDE_CODE_AGENT_MODEL_CODE=qwen/qwen3-coder:free`

---

## Ideas from Innovation Sri Lanka group

Pulled from community chat themes:

- Stack free providers so limits hurt less (OpenRouter + Gemini + Groq)
- Multi-agent workspace (explore / plan / code / verify)
- Cost & usage awareness (`/usage`, provider breakdown)
- Local Ollama on free VPS (Oracle free tier) as backup
- Green markers for free models in `/model` picker
- Don’t rely on one paid sub — route across free tiers
- Sinhala-friendly docs & community branding

---

## Commands

| Command | What it does |
|---------|----------------|
| `/free-models` | Free model catalog |
| `/free-models unlimited` | Failover stack status |
| `/providers` | Provider table |
| `/providers chain` | Unlimited failover chain |
| `/multi-agent` | Role map / enable |
| `/model` | Picker (includes 🆓 free models) |
| `/agents` | Agent definitions |

---

## Brand

**Claude Code Moded by Didula Rashmika**  
Community: Innovation Sri Lanka  

```bash
./cli-dev --version
```

---

## Legal / honesty

- Original Claude Code source is Anthropic’s; this is a community research fork of publicly exposed source + free-provider extensions.
- Free cloud tiers change and rate-limit — keep multiple keys + Ollama for resilience.
- Do not commit API keys (`config/*.env` gitignored).
