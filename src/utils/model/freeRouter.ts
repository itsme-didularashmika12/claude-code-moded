/**
 * Free multi-provider failover router.
 *
 * Goal: feel "unlimited" by rotating across free tiers + local Ollama when
 * one provider is rate-limited (429/503). True infinite cloud free does not
 * exist — this stacks free quotas and falls back to local models.
 */

import {
  FREE_MODEL_CATALOG,
  FREE_PROVIDER_CONFIGS,
  type FreeModelEntry,
  type FreeProviderId,
  type MultiAgentRole,
  getMultiAgentModel,
} from './freeModels.js'
import { isEnvTruthy } from '../envUtils.js'

export type RouterDecision = {
  provider: FreeProviderId
  model: string
  baseUrl?: string
  apiKeyEnv?: string
  reason: string
}

/** Ordered failover chain for "unlimited free" mode */
export const UNLIMITED_PROVIDER_CHAIN: FreeProviderId[] = [
  'openrouter', // many free routes
  'google', // generous Gemini free tier
  'groq', // high RPM free
  'cerebras', // high token free tier
  'github', // free frontier playground models
  'mistral', // free experiment tier
  'cloudflare', // free neurons/day
  'huggingface', // free inference
  'nvidia', // NIM free prototyping
  'chutes', // community free OSS
  'deepseek', // free credits / very cheap
  'sambanova', // trial credits
  'ollama', // true unlimited local
  'arena', // paid/credits gateway (optional BYOK)
  'custom',
]

/** Role-aware free model preferences (first match that is free wins) */
export const ROLE_FREE_PREFERENCES: Record<MultiAgentRole, string[]> = {
  lead: [
    'openrouter/free',
    'nvidia/nemotron-3-nano-30b-a3b:free',
    'openai/gpt-oss-20b:free',
    'gemini-2.5-flash',
    'llama-3.3-70b-versatile',
    'claude-sonnet-4-6',
  ],
  explore: [
    'openai/gpt-oss-20b:free',
    'meta-llama/llama-3.2-3b-instruct:free',
    'llama-3.1-8b-instant',
    'gemini-2.0-flash',
    'claude-haiku-4-5-20251001',
  ],
  plan: [
    'nvidia/nemotron-3-super-120b-a12b:free',
    'qwen/qwen3-next-80b-a3b-instruct:free',
    'deepseek-reasoner',
    'gemini-2.5-pro',
    'claude-opus-4-6',
  ],
  code: [
    'qwen/qwen3-coder:free',
    'nvidia/nemotron-3-nano-30b-a3b:free',
    'cohere/north-mini-code:free',
    'deepseek-chat',
    'codestral-latest',
    'claude-sonnet-4-6',
  ],
  verify: [
    'openrouter/free',
    'openai/gpt-oss-20b:free',
    'gemini-2.5-flash',
    'claude-sonnet-4-6',
  ],
  general: [
    'openrouter/free',
    'nvidia/nemotron-3-nano-30b-a3b:free',
    'gemini-2.5-flash',
    'llama-3.3-70b-versatile',
  ],
}

function hasKey(envs: string[]): string | undefined {
  for (const e of envs) {
    const v = process.env[e]?.trim()
    if (v) return e
  }
  return undefined
}

export function configuredProviders(): FreeProviderId[] {
  const out: FreeProviderId[] = []
  for (const p of FREE_PROVIDER_CONFIGS) {
    if (p.enableEnv && isEnvTruthy(process.env[p.enableEnv])) {
      out.push(p.id)
      continue
    }
    if (hasKey(p.apiKeyEnvs)) out.push(p.id)
  }
  // Ollama always available as last resort if enabled or local assumed
  if (isEnvTruthy(process.env.CLAUDE_CODE_USE_OLLAMA) && !out.includes('ollama')) {
    out.push('ollama')
  }
  return out
}

export function pickModelForRole(
  role: MultiAgentRole,
  preferProvider?: FreeProviderId,
): RouterDecision {
  const envModel = getMultiAgentModel(role)
  if (envModel && !envModel.includes('undefined')) {
    const entry = FREE_MODEL_CATALOG.find(m => m.id === envModel)
    const provider =
      preferProvider ||
      entry?.providers[0] ||
      (process.env.CLAUDE_CODE_USE_ARENA ? 'arena' : 'openrouter')
    return {
      provider: provider as FreeProviderId,
      model: envModel,
      reason: `env/role default for ${role}`,
    }
  }

  const prefs = ROLE_FREE_PREFERENCES[role] || ROLE_FREE_PREFERENCES.general
  const configured = configuredProviders()
  const chain = [
    ...UNLIMITED_PROVIDER_CHAIN.filter(p => configured.includes(p)),
    ...UNLIMITED_PROVIDER_CHAIN.filter(p => !configured.includes(p)),
  ]

  for (const modelId of prefs) {
    const entry = FREE_MODEL_CATALOG.find(m => m.id === modelId)
    if (!entry) {
      // allow raw ids (Arena Claude models etc.)
      const p = chain[0] || 'openrouter'
      return { provider: p, model: modelId, reason: `preference ${modelId}` }
    }
    for (const p of entry.providers) {
      if (configured.includes(p) || p === 'ollama') {
        const cfg = FREE_PROVIDER_CONFIGS.find(c => c.id === p)
        return {
          provider: p,
          model: entry.id,
          baseUrl: cfg?.anthropicBaseUrl || cfg?.openaiBaseUrl,
          apiKeyEnv: cfg ? hasKey(cfg.apiKeyEnvs) : undefined,
          reason: `role=${role} free catalog match`,
        }
      }
    }
  }

  return {
    provider: 'openrouter',
    model: 'openrouter/free',
    reason: 'ultimate free fallback',
  }
}

export function applyUnlimitedFreeMode(): string[] {
  const applied: string[] = []
  process.env.CLAUDE_CODE_UNLIMITED_FREE = '1'
  process.env.CLAUDE_CODE_MULTI_AGENT = '1'
  process.env.CLAUDE_CODE_FREE_MODE = '1'
  applied.push('CLAUDE_CODE_UNLIMITED_FREE=1')
  applied.push('CLAUDE_CODE_MULTI_AGENT=1')

  // Wire role models if unset
  const roles: MultiAgentRole[] = [
    'lead',
    'explore',
    'plan',
    'code',
    'verify',
    'general',
  ]
  for (const role of roles) {
    const key = `CLAUDE_CODE_AGENT_MODEL_${role.toUpperCase()}`
    if (!process.env[key]) {
      const d = pickModelForRole(role)
      process.env[key] = d.model
      applied.push(`${key}=${d.model}`)
    }
  }

  // Map Anthropic aliases
  if (!process.env.ANTHROPIC_MODEL) {
    process.env.ANTHROPIC_MODEL = process.env.CLAUDE_CODE_AGENT_MODEL_LEAD!
    applied.push(`ANTHROPIC_MODEL=${process.env.ANTHROPIC_MODEL}`)
  }
  if (!process.env.ANTHROPIC_DEFAULT_HAIKU_MODEL) {
    process.env.ANTHROPIC_DEFAULT_HAIKU_MODEL =
      process.env.CLAUDE_CODE_AGENT_MODEL_EXPLORE!
  }
  if (!process.env.ANTHROPIC_DEFAULT_SONNET_MODEL) {
    process.env.ANTHROPIC_DEFAULT_SONNET_MODEL =
      process.env.CLAUDE_CODE_AGENT_MODEL_CODE!
  }
  if (!process.env.ANTHROPIC_DEFAULT_OPUS_MODEL) {
    process.env.ANTHROPIC_DEFAULT_OPUS_MODEL =
      process.env.CLAUDE_CODE_AGENT_MODEL_PLAN!
  }

  return applied
}

export function formatUnlimitedStatus(): string {
  const configured = configuredProviders()
  const lines = [
    'UNLIMITED FREE MULTI-AGENT STATUS',
    '=================================',
    `Brand: Claude Code Moded by Didula Rashmika`,
    `Mode:  ${isEnvTruthy(process.env.CLAUDE_CODE_UNLIMITED_FREE) ? 'ON' : 'off'}`,
    `Configured providers (${configured.length}): ${configured.join(', ') || 'none'}`,
    '',
    'Failover chain:',
    ...UNLIMITED_PROVIDER_CHAIN.map((p, i) => {
      const on = configured.includes(p) ? '✓' : '·'
      return `  ${String(i + 1).padStart(2)}. [${on}] ${p}`
    }),
    '',
    'Role models:',
    ...(['lead', 'explore', 'plan', 'code', 'verify', 'general'] as MultiAgentRole[]).map(
      r => `  ${r.padEnd(10)} → ${pickModelForRole(r).model}`,
    ),
    '',
    'Honesty note:',
    '  Cloud free tiers have rate limits. "Unlimited" = multi-provider failover',
    '  + local Ollama for true uncapped usage on your hardware.',
    '',
    'Add keys to stack more free quota:',
    '  OPENROUTER_API_KEY  GOOGLE_API_KEY  GROQ_API_KEY  CEREBRAS_API_KEY',
    '  GITHUB_TOKEN  MISTRAL_API_KEY  HF_TOKEN  DEEPSEEK_API_KEY  ARENA_API_KEY',
  ]
  return lines.join('\n')
}

export function allFreeModels(): FreeModelEntry[] {
  return FREE_MODEL_CATALOG.filter(m => m.free)
}
