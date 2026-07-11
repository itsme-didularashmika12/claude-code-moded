/**
 * Free multi-provider catalog — Claude Code Moded by Didula Rashmika
 *
 * Aggregates free / freemium model routes across OpenRouter, Arena, Groq,
 * Gemini, Cerebras, GitHub Models, Cloudflare, Hugging Face, NVIDIA, Mistral,
 * DeepSeek, Chutes, SambaNova, Ollama, and custom Anthropic-compatible proxies.
 *
 * "Unlimited" = multi-provider failover + local Ollama (true uncapped).
 * Cloud free tiers always have rate limits; we stack them.
 */

export type FreeProviderId =
  | 'arena'
  | 'openrouter'
  | 'groq'
  | 'google'
  | 'cerebras'
  | 'mistral'
  | 'github'
  | 'cloudflare'
  | 'huggingface'
  | 'nvidia'
  | 'chutes'
  | 'ollama'
  | 'deepseek'
  | 'sambanova'
  | 'together'
  | 'fireworks'
  | 'cohere'
  | 'custom'

export type FreeModelEntry = {
  id: string
  label: string
  description: string
  providers: FreeProviderId[]
  roles?: Array<'lead' | 'explore' | 'plan' | 'code' | 'verify' | 'fast'>
  contextWindow?: number
  free: boolean
}

export type MultiAgentRole =
  | 'lead'
  | 'explore'
  | 'plan'
  | 'code'
  | 'verify'
  | 'general'

/** Live free model catalog (OpenRouter free list refreshed 2026-07 + other free tiers). */
export const FREE_MODEL_CATALOG: FreeModelEntry[] = [
  // ── OpenRouter free router ─────────────────────────────────────────
  {
    id: 'openrouter/free',
    label: 'OpenRouter Free Auto',
    description: 'Auto-picks an available free model — most reliable free entry',
    providers: ['openrouter'],
    roles: ['lead', 'general', 'code', 'explore', 'plan', 'verify', 'fast'],
    free: true,
  },
  {
    id: 'nvidia/nemotron-3-nano-30b-a3b:free',
    label: 'Nemotron 3 Nano 30B',
    description: 'Strong free NVIDIA model — great lead/code default',
    providers: ['openrouter'],
    roles: ['lead', 'code', 'general'],
    free: true,
  },
  {
    id: 'nvidia/nemotron-3-super-120b-a12b:free',
    label: 'Nemotron 3 Super 120B',
    description: 'Large free NVIDIA model for planning/coding',
    providers: ['openrouter'],
    roles: ['lead', 'plan', 'code'],
    free: true,
  },
  {
    id: 'nvidia/nemotron-3-ultra-550b-a55b:free',
    label: 'Nemotron 3 Ultra 550B',
    description: 'Largest free Nemotron (may be slow / rate limited)',
    providers: ['openrouter'],
    roles: ['plan', 'verify', 'lead'],
    free: true,
  },
  {
    id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',
    label: 'Nemotron Omni Reasoning',
    description: 'Free reasoning-oriented Nemotron route',
    providers: ['openrouter'],
    roles: ['plan', 'verify'],
    free: true,
  },
  {
    id: 'nvidia/nemotron-nano-9b-v2:free',
    label: 'Nemotron Nano 9B',
    description: 'Tiny free Nemotron for explore/fast',
    providers: ['openrouter'],
    roles: ['explore', 'fast'],
    free: true,
  },
  {
    id: 'openai/gpt-oss-20b:free',
    label: 'GPT-OSS 20B',
    description: 'OpenAI open-weight free route — fast explore/code',
    providers: ['openrouter'],
    roles: ['explore', 'code', 'fast', 'lead'],
    free: true,
  },
  {
    id: 'openai/gpt-oss-120b:free',
    label: 'GPT-OSS 120B',
    description: 'Larger open GPT free route (often rate limited)',
    providers: ['openrouter'],
    roles: ['lead', 'code', 'plan'],
    free: true,
  },
  {
    id: 'qwen/qwen3-coder:free',
    label: 'Qwen3 Coder',
    description: 'Coding-focused free Qwen route',
    providers: ['openrouter'],
    roles: ['code', 'verify'],
    free: true,
  },
  {
    id: 'qwen/qwen3-next-80b-a3b-instruct:free',
    label: 'Qwen3 Next 80B',
    description: 'Large Qwen instruct free route',
    providers: ['openrouter'],
    roles: ['lead', 'code', 'plan'],
    free: true,
  },
  {
    id: 'cohere/north-mini-code:free',
    label: 'Cohere North Mini Code',
    description: 'Small free coding model',
    providers: ['openrouter'],
    roles: ['explore', 'fast', 'code'],
    free: true,
  },
  {
    id: 'google/gemma-4-31b-it:free',
    label: 'Gemma 4 31B',
    description: 'Google Gemma 4 free on OpenRouter',
    providers: ['openrouter'],
    roles: ['explore', 'fast', 'general'],
    free: true,
  },
  {
    id: 'google/gemma-4-26b-a4b-it:free',
    label: 'Gemma 4 26B A4B',
    description: 'Gemma 4 MoE free route',
    providers: ['openrouter'],
    roles: ['explore', 'fast'],
    free: true,
  },
  {
    id: 'meta-llama/llama-3.3-70b-instruct:free',
    label: 'Llama 3.3 70B',
    description: 'Classic free Llama (often rate-limited)',
    providers: ['openrouter'],
    roles: ['lead', 'code', 'plan'],
    contextWindow: 128_000,
    free: true,
  },
  {
    id: 'meta-llama/llama-3.2-3b-instruct:free',
    label: 'Llama 3.2 3B',
    description: 'Tiny free Llama for explore',
    providers: ['openrouter'],
    roles: ['explore', 'fast'],
    free: true,
  },
  {
    id: 'nousresearch/hermes-3-llama-3.1-405b:free',
    label: 'Hermes 3 405B',
    description: 'Huge free Hermes route (heavy rate limits)',
    providers: ['openrouter'],
    roles: ['plan', 'lead'],
    free: true,
  },
  {
    id: 'poolside/laguna-m.1:free',
    label: 'Poolside Laguna M',
    description: 'Poolside free coding model',
    providers: ['openrouter'],
    roles: ['code', 'general'],
    free: true,
  },
  {
    id: 'poolside/laguna-xs-2.1:free',
    label: 'Poolside Laguna XS',
    description: 'Small Poolside free model',
    providers: ['openrouter'],
    roles: ['explore', 'fast'],
    free: true,
  },
  {
    id: 'cognitivecomputations/dolphin-mistral-24b-venice-edition:free',
    label: 'Dolphin Mistral 24B',
    description: 'Uncensored-leaning free Mistral finetune',
    providers: ['openrouter'],
    roles: ['general', 'code'],
    free: true,
  },
  {
    id: 'liquid/lfm-2.5-1.2b-instruct:free',
    label: 'Liquid LFM 1.2B',
    description: 'Tiny free instruct model',
    providers: ['openrouter'],
    roles: ['fast', 'explore'],
    free: true,
  },
  {
    id: 'tencent/hy3:free',
    label: 'Tencent HY3',
    description: 'Tencent free route on OpenRouter',
    providers: ['openrouter'],
    roles: ['general', 'fast'],
    free: true,
  },

  // ── Groq free tier ─────────────────────────────────────────────────
  {
    id: 'llama-3.3-70b-versatile',
    label: 'Groq Llama 3.3 70B',
    description: 'Very fast Llama on Groq free tier',
    providers: ['groq'],
    roles: ['lead', 'code', 'fast'],
    contextWindow: 128_000,
    free: true,
  },
  {
    id: 'llama-3.1-8b-instant',
    label: 'Groq Llama 3.1 8B',
    description: 'Ultra-fast small model for explore agents',
    providers: ['groq'],
    roles: ['explore', 'fast'],
    contextWindow: 128_000,
    free: true,
  },
  {
    id: 'qwen/qwen3-32b',
    label: 'Groq Qwen3 32B',
    description: 'Qwen3 on Groq free tier when listed',
    providers: ['groq'],
    roles: ['code', 'plan'],
    free: true,
  },
  {
    id: 'gemma2-9b-it',
    label: 'Groq Gemma2 9B',
    description: 'Small Gemma on Groq free tier',
    providers: ['groq'],
    roles: ['explore', 'fast'],
    free: true,
  },

  // ── Google AI Studio free tier ─────────────────────────────────────
  {
    id: 'gemini-2.5-flash',
    label: 'Gemini 2.5 Flash',
    description: 'Best overall free daily quota / long context',
    providers: ['google'],
    roles: ['lead', 'code', 'explore', 'fast'],
    contextWindow: 1_000_000,
    free: true,
  },
  {
    id: 'gemini-2.5-pro',
    label: 'Gemini 2.5 Pro',
    description: 'Stronger Gemini free tier (tighter limits)',
    providers: ['google'],
    roles: ['lead', 'plan', 'verify'],
    contextWindow: 1_000_000,
    free: true,
  },
  {
    id: 'gemini-2.0-flash',
    label: 'Gemini 2.0 Flash',
    description: 'Stable Gemini Flash free tier',
    providers: ['google'],
    roles: ['explore', 'fast', 'code'],
    free: true,
  },
  {
    id: 'gemma-3-27b-it',
    label: 'Gemma 3 27B (Google)',
    description: 'Open weights Gemma via Google AI Studio',
    providers: ['google'],
    roles: ['explore', 'fast'],
    free: true,
  },

  // ── Cerebras ───────────────────────────────────────────────────────
  {
    id: 'llama-3.3-70b',
    label: 'Cerebras Llama 3.3 70B',
    description: 'High-throughput free tier on Cerebras',
    providers: ['cerebras'],
    roles: ['lead', 'code', 'fast'],
    free: true,
  },

  // ── Mistral free/experiment ────────────────────────────────────────
  {
    id: 'mistral-small-latest',
    label: 'Mistral Small',
    description: 'Mistral free/experiment tier',
    providers: ['mistral'],
    roles: ['code', 'general'],
    free: true,
  },
  {
    id: 'codestral-latest',
    label: 'Codestral',
    description: 'Mistral coding model free tier when available',
    providers: ['mistral'],
    roles: ['code', 'verify'],
    free: true,
  },

  // ── DeepSeek ───────────────────────────────────────────────────────
  {
    id: 'deepseek-chat',
    label: 'DeepSeek Chat',
    description: 'DeepSeek V3 — free credits / very cheap coding',
    providers: ['deepseek'],
    roles: ['lead', 'code'],
    free: true,
  },
  {
    id: 'deepseek-reasoner',
    label: 'DeepSeek Reasoner',
    description: 'DeepSeek R1-class reasoning',
    providers: ['deepseek'],
    roles: ['plan', 'verify'],
    free: true,
  },

  // ── GitHub Models (free rate limited) ──────────────────────────────
  {
    id: 'openai/gpt-4o',
    label: 'GitHub GPT-4o',
    description: 'Rate-limited free via GitHub Models',
    providers: ['github'],
    roles: ['lead', 'code'],
    free: true,
  },
  {
    id: 'openai/gpt-4o-mini',
    label: 'GitHub GPT-4o Mini',
    description: 'Faster free GitHub Models route',
    providers: ['github'],
    roles: ['explore', 'fast'],
    free: true,
  },
  {
    id: 'meta/llama-3.3-70b-instruct',
    label: 'GitHub Llama 3.3 70B',
    description: 'Llama on GitHub Models free tier',
    providers: ['github'],
    roles: ['code', 'general'],
    free: true,
  },

  // ── Cloudflare Workers AI ──────────────────────────────────────────
  {
    id: '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
    label: 'CF Llama 3.3 70B',
    description: 'Cloudflare Workers AI free daily neurons',
    providers: ['cloudflare'],
    roles: ['code', 'fast'],
    free: true,
  },
  {
    id: '@cf/qwen/qwen2.5-coder-32b-instruct',
    label: 'CF Qwen2.5 Coder',
    description: 'Cloudflare coding model',
    providers: ['cloudflare'],
    roles: ['code'],
    free: true,
  },

  // ── Hugging Face ───────────────────────────────────────────────────
  {
    id: 'meta-llama/Meta-Llama-3.1-70B-Instruct',
    label: 'HF Llama 3.1 70B',
    description: 'Hugging Face free Inference API (rate limited)',
    providers: ['huggingface'],
    roles: ['lead', 'code'],
    free: true,
  },
  {
    id: 'Qwen/Qwen2.5-Coder-32B-Instruct',
    label: 'HF Qwen2.5 Coder',
    description: 'HF free coding model',
    providers: ['huggingface'],
    roles: ['code'],
    free: true,
  },

  // ── NVIDIA NIM ─────────────────────────────────────────────────────
  {
    id: 'meta/llama-3.1-70b-instruct',
    label: 'NIM Llama 3.1 70B',
    description: 'NVIDIA NIM free prototyping',
    providers: ['nvidia'],
    roles: ['code', 'lead'],
    free: true,
  },
  {
    id: 'nvidia/llama-3.1-nemotron-70b-instruct',
    label: 'NIM Nemotron 70B',
    description: 'NVIDIA Nemotron on NIM free tier',
    providers: ['nvidia'],
    roles: ['code', 'general'],
    free: true,
  },

  // ── Ollama local (true unlimited) ──────────────────────────────────
  {
    id: 'llama3.3:70b',
    label: 'Ollama Llama 3.3 70B',
    description: 'Local unlimited — requires ollama pull',
    providers: ['ollama'],
    roles: ['lead', 'code'],
    free: true,
  },
  {
    id: 'qwen2.5-coder:32b',
    label: 'Ollama Qwen2.5 Coder',
    description: 'Local coding model',
    providers: ['ollama'],
    roles: ['code', 'verify'],
    free: true,
  },
  {
    id: 'deepseek-r1:32b',
    label: 'Ollama DeepSeek R1 32B',
    description: 'Local reasoning',
    providers: ['ollama'],
    roles: ['plan', 'verify'],
    free: true,
  },
  {
    id: 'gemma3:12b',
    label: 'Ollama Gemma3 12B',
    description: 'Small local explore agent',
    providers: ['ollama'],
    roles: ['explore', 'fast'],
    free: true,
  },
  {
    id: 'llama3.2:3b',
    label: 'Ollama Llama 3.2 3B',
    description: 'Tiny local model — always-on free',
    providers: ['ollama'],
    roles: ['explore', 'fast'],
    free: true,
  },

  // ── Arena (BYOK / credits — not free but first-class) ──────────────
  {
    id: 'claude-sonnet-4-6',
    label: 'Arena Claude Sonnet 4.6',
    description: 'Via Arena.ai gateway (uses Arena credits)',
    providers: ['arena'],
    roles: ['lead', 'code'],
    free: false,
  },
  {
    id: 'claude-haiku-4-5-20251001',
    label: 'Arena Claude Haiku 4.5',
    description: 'Fast Arena Claude',
    providers: ['arena'],
    roles: ['explore', 'fast'],
    free: false,
  },
  {
    id: 'claude-opus-4-6',
    label: 'Arena Claude Opus 4.6',
    description: 'Strongest Arena Claude',
    providers: ['arena'],
    roles: ['plan', 'verify', 'lead'],
    free: false,
  },
]

/** Default multi-agent role → free model mapping */
export const DEFAULT_MULTI_AGENT_MODELS: Record<MultiAgentRole, string> = {
  lead: 'openrouter/free',
  explore: 'openai/gpt-oss-20b:free',
  plan: 'nvidia/nemotron-3-super-120b-a12b:free',
  code: 'nvidia/nemotron-3-nano-30b-a3b:free',
  verify: 'openrouter/free',
  general: 'openrouter/free',
}

export type FreeProviderConfig = {
  id: FreeProviderId
  name: string
  anthropicBaseUrl?: string
  openaiBaseUrl?: string
  apiKeyEnvs: string[]
  enableEnv?: string
  notes: string
  freeTier?: string
}

/**
 * All free / freemium providers. Anthropic Messages API preferred when base set.
 * OpenAI-compat providers need LiteLLM/proxy for native Claude Code protocol,
 * OR use OpenRouter free routes that already speak Anthropic format.
 */
export const FREE_PROVIDER_CONFIGS: FreeProviderConfig[] = [
  {
    id: 'arena',
    name: 'Arena.ai',
    anthropicBaseUrl: 'https://api.preview.arena.ai',
    openaiBaseUrl: 'https://api.preview.arena.ai/v1',
    apiKeyEnvs: ['ARENA_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'ANTHROPIC_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_ARENA',
    freeTier: 'Credits / plan based',
    notes: 'Official multi-model gateway. Keys: portal.api.preview.arena.ai/dashboard/keys',
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    anthropicBaseUrl: 'https://openrouter.ai/api',
    openaiBaseUrl: 'https://openrouter.ai/api/v1',
    apiKeyEnvs: ['OPENROUTER_API_KEY', 'ANTHROPIC_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_OPENROUTER',
    freeTier: '20+ :free models, rate limited',
    notes: 'Best multi free model hub. Use :free model ids.',
  },
  {
    id: 'google',
    name: 'Google AI Studio (Gemini)',
    openaiBaseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    anthropicBaseUrl: process.env.GEMINI_ANTHROPIC_BASE_URL,
    apiKeyEnvs: ['GOOGLE_API_KEY', 'GEMINI_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_GOOGLE',
    freeTier: 'Flash ~1.5k RPD class',
    notes: 'Best free long-context. Use LiteLLM Anthropic proxy or OpenRouter Gemini free.',
  },
  {
    id: 'groq',
    name: 'Groq',
    openaiBaseUrl: 'https://api.groq.com/openai/v1',
    anthropicBaseUrl: process.env.GROQ_ANTHROPIC_BASE_URL,
    apiKeyEnvs: ['GROQ_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_GROQ',
    freeTier: '~1k RPD / 30 RPM class',
    notes: 'Fastest free OSS inference. OpenAI-compat; proxy for Anthropic protocol.',
  },
  {
    id: 'cerebras',
    name: 'Cerebras',
    openaiBaseUrl: 'https://api.cerebras.ai/v1',
    anthropicBaseUrl: process.env.CEREBRAS_ANTHROPIC_BASE_URL,
    apiKeyEnvs: ['CEREBRAS_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_CEREBRAS',
    freeTier: 'High token free tier',
    notes: 'High throughput free OSS models.',
  },
  {
    id: 'mistral',
    name: 'Mistral',
    openaiBaseUrl: 'https://api.mistral.ai/v1',
    anthropicBaseUrl: process.env.MISTRAL_ANTHROPIC_BASE_URL,
    apiKeyEnvs: ['MISTRAL_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_MISTRAL',
    freeTier: 'Experiment / free mode',
    notes: 'Codestral + Small free experiment tiers.',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    openaiBaseUrl: 'https://api.deepseek.com',
    anthropicBaseUrl: process.env.DEEPSEEK_ANTHROPIC_BASE_URL,
    apiKeyEnvs: ['DEEPSEEK_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_DEEPSEEK',
    freeTier: 'Signup credits / cheap',
    notes: 'Excellent coding models.',
  },
  {
    id: 'github',
    name: 'GitHub Models',
    openaiBaseUrl: 'https://models.inference.ai.azure.com',
    anthropicBaseUrl: process.env.GITHUB_MODELS_ANTHROPIC_BASE_URL,
    apiKeyEnvs: ['GITHUB_TOKEN', 'GITHUB_MODELS_TOKEN'],
    enableEnv: 'CLAUDE_CODE_USE_GITHUB_MODELS',
    freeTier: '50–150 RPD class',
    notes: 'Free rate-limited frontier models with GitHub account.',
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare Workers AI',
    openaiBaseUrl:
      process.env.CLOUDFLARE_AI_BASE_URL ||
      'https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/ai/v1',
    apiKeyEnvs: ['CLOUDFLARE_API_TOKEN'],
    enableEnv: 'CLAUDE_CODE_USE_CLOUDFLARE',
    freeTier: '~10K neurons/day',
    notes: 'Edge free tier. Set CLOUDFLARE_ACCOUNT_ID / CLOUDFLARE_AI_BASE_URL.',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    openaiBaseUrl: 'https://router.huggingface.co/v1',
    apiKeyEnvs: ['HF_TOKEN', 'HUGGINGFACE_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_HUGGINGFACE',
    freeTier: 'Rate limited / small credits',
    notes: 'Huge OSS catalog. Inference providers free tier.',
  },
  {
    id: 'nvidia',
    name: 'NVIDIA NIM',
    openaiBaseUrl: 'https://integrate.api.nvidia.com/v1',
    apiKeyEnvs: ['NVIDIA_API_KEY', 'NGC_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_NVIDIA',
    freeTier: 'Free prototyping credits',
    notes: 'build.nvidia.com free NIM endpoints.',
  },
  {
    id: 'chutes',
    name: 'Chutes',
    openaiBaseUrl: process.env.CHUTES_BASE_URL || 'https://llm.chutes.ai/v1',
    apiKeyEnvs: ['CHUTES_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_CHUTES',
    freeTier: 'Community free tier',
    notes: 'Community OSS inference (OpenAI-compat).',
  },
  {
    id: 'sambanova',
    name: 'SambaNova',
    openaiBaseUrl: 'https://api.sambanova.ai/v1',
    apiKeyEnvs: ['SAMBANOVA_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_SAMBANOVA',
    freeTier: 'Trial credits',
    notes: 'Fast large Llama free trial.',
  },
  {
    id: 'together',
    name: 'Together AI',
    openaiBaseUrl: 'https://api.together.xyz/v1',
    apiKeyEnvs: ['TOGETHER_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_TOGETHER',
    freeTier: 'Occasional credits',
    notes: 'Open model hosting.',
  },
  {
    id: 'fireworks',
    name: 'Fireworks AI',
    openaiBaseUrl: 'https://api.fireworks.ai/inference/v1',
    apiKeyEnvs: ['FIREWORKS_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_FIREWORKS',
    freeTier: 'New-user credits',
    notes: 'Serverless OSS inference.',
  },
  {
    id: 'cohere',
    name: 'Cohere',
    openaiBaseUrl: 'https://api.cohere.com/compatibility/v1',
    apiKeyEnvs: ['COHERE_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_COHERE',
    freeTier: 'Trial / limited free',
    notes: 'Command R+ for RAG prototypes.',
  },
  {
    id: 'ollama',
    name: 'Ollama (local unlimited)',
    openaiBaseUrl: 'http://127.0.0.1:11434/v1',
    anthropicBaseUrl:
      process.env.OLLAMA_ANTHROPIC_BASE_URL || process.env.ANTHROPIC_BASE_URL,
    apiKeyEnvs: ['OLLAMA_API_KEY', 'ANTHROPIC_API_KEY'],
    enableEnv: 'CLAUDE_CODE_USE_OLLAMA',
    freeTier: 'Unlimited on your hardware',
    notes: 'True unlimited free. Pull models with ollama pull. Use Anthropic proxy if needed.',
  },
  {
    id: 'custom',
    name: 'Custom Anthropic-compatible proxy',
    anthropicBaseUrl: process.env.ANTHROPIC_BASE_URL,
    apiKeyEnvs: ['ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN'],
    freeTier: 'Depends on backend',
    notes: 'LiteLLM / New-API / One-API / OpenWebUI gateways.',
  },
]

export function listFreeModels(filter?: {
  provider?: FreeProviderId
  role?: MultiAgentRole | 'fast'
  includePaid?: boolean
}): FreeModelEntry[] {
  return FREE_MODEL_CATALOG.filter(m => {
    if (!filter?.includePaid && !m.free) return false
    if (filter?.provider && !m.providers.includes(filter.provider)) return false
    if (filter?.role && !m.roles?.includes(filter.role as never)) return false
    return true
  })
}

export function getFreeModelById(id: string): FreeModelEntry | undefined {
  const needle = id.trim().toLowerCase()
  return FREE_MODEL_CATALOG.find(m => m.id.toLowerCase() === needle)
}

export function getMultiAgentModel(role: MultiAgentRole): string {
  const envKey = `CLAUDE_CODE_AGENT_MODEL_${role.toUpperCase()}`
  const fromEnv = process.env[envKey]
  if (fromEnv && fromEnv.trim()) return fromEnv.trim()
  if (role === 'lead' && process.env.ANTHROPIC_MODEL) {
    return process.env.ANTHROPIC_MODEL
  }
  return DEFAULT_MULTI_AGENT_MODELS[role]
}

export function detectConfiguredFreeProviders(): FreeProviderConfig[] {
  return FREE_PROVIDER_CONFIGS.filter(p => {
    if (p.enableEnv && isTruthy(process.env[p.enableEnv])) return true
    return p.apiKeyEnvs.some(e => !!(process.env[e] && process.env[e]!.trim()))
  })
}

function isTruthy(v: string | undefined): boolean {
  if (!v) return false
  return ['1', 'true', 'yes', 'on'].includes(v.toLowerCase())
}

export function resolveActiveFreeProvider(): FreeProviderConfig | null {
  const ordered: FreeProviderId[] = [
    'arena',
    'openrouter',
    'google',
    'groq',
    'cerebras',
    'deepseek',
    'mistral',
    'github',
    'huggingface',
    'nvidia',
    'chutes',
    'sambanova',
    'together',
    'fireworks',
    'cohere',
    'cloudflare',
    'ollama',
    'custom',
  ]
  for (const id of ordered) {
    const cfg = FREE_PROVIDER_CONFIGS.find(p => p.id === id)
    if (!cfg) continue
    if (cfg.enableEnv && isTruthy(process.env[cfg.enableEnv])) return cfg
  }
  for (const id of ordered) {
    const cfg = FREE_PROVIDER_CONFIGS.find(p => p.id === id)
    if (!cfg) continue
    if (cfg.apiKeyEnvs.some(e => process.env[e]?.trim())) {
      if (id === 'custom') {
        if (process.env.ANTHROPIC_BASE_URL) return cfg
        continue
      }
      if (id === 'openrouter' && process.env.OPENROUTER_API_KEY) return cfg
      if (id === 'arena' && process.env.ARENA_API_KEY) return cfg
      if (cfg.apiKeyEnvs[0] && process.env[cfg.apiKeyEnvs[0]]) return cfg
    }
  }
  return null
}

export function formatFreeModelsTable(models: FreeModelEntry[]): string {
  const rows = models.map(m => {
    const prov = m.providers.join(',')
    const roles = (m.roles ?? []).join(',')
    const free = m.free ? 'FREE' : 'paid'
    return `${m.id.padEnd(52)}  ${m.label.padEnd(28)}  ${free.padEnd(4)}  [${prov}]  ${roles || '-'}`
  })
  return [
    'CLAUDE CODE MODED — FREE MODEL CATALOG',
    'by Didula Rashmika',
    '======================================',
    `${'ID'.padEnd(52)}  ${'LABEL'.padEnd(28)}  TIER  PROVIDERS  ROLES`,
    '-'.repeat(120),
    ...rows,
    '',
    `Total: ${models.length} models (${models.filter(m => m.free).length} free)`,
  ].join('\n')
}

export function formatMultiAgentPlan(): string {
  const roles: MultiAgentRole[] = [
    'lead',
    'explore',
    'plan',
    'code',
    'verify',
    'general',
  ]
  const lines = roles.map(r => {
    const model = getMultiAgentModel(r)
    const env = `CLAUDE_CODE_AGENT_MODEL_${r.toUpperCase()}`
    return `  ${r.padEnd(10)} → ${model}  (override: ${env})`
  })
  return [
    'MULTI-AGENT ROLE → MODEL MAP',
    'Claude Code Moded by Didula Rashmika',
    '====================================',
    ...lines,
    '',
    'Agents: Explore · Plan · Code · Research · verification · general-purpose',
    'Enable: CLAUDE_CODE_MULTI_AGENT=1   Unlimited stack: CLAUDE_CODE_UNLIMITED_FREE=1',
    'Launch: ./scripts/run-unlimited.sh',
  ].join('\n')
}

export function formatProvidersTable(): string {
  const rows = FREE_PROVIDER_CONFIGS.map(p => {
    const key = p.apiKeyEnvs.some(e => process.env[e]?.trim()) ? 'KEY' : '—'
    const flag =
      p.enableEnv && isTruthy(process.env[p.enableEnv]) ? 'ON' : 'off'
    return `${p.id.padEnd(14)} ${p.name.padEnd(28)} ${key.padEnd(3)} ${flag.padEnd(3)} ${(p.freeTier || '').slice(0, 28)}`
  })
  return [
    'PROVIDERS — Claude Code Moded by Didula Rashmika',
    '================================================',
    `${'ID'.padEnd(14)} ${'NAME'.padEnd(28)} KEY FLAG FREE TIER`,
    '-'.repeat(90),
    ...rows,
  ].join('\n')
}
