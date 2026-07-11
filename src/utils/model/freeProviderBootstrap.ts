/**
 * Bootstrap free multi-provider configuration before the API client starts.
 *
 * Call early from CLI entry so env vars are rewritten for:
 * - OpenRouter (Anthropic-compatible)
 * - Other free providers via Anthropic-compatible base URLs
 * - Multi-agent role model defaults
 */

import {
  detectConfiguredFreeProviders,
  getMultiAgentModel,
  resolveActiveFreeProvider,
  type FreeProviderConfig,
} from './freeModels.js'
import { isEnvTruthy } from '../envUtils.js'

let bootstrapped = false

function firstKey(envs: string[]): string | undefined {
  for (const e of envs) {
    const v = process.env[e]?.trim()
    if (v) return v
  }
  return undefined
}

/**
 * Apply free-provider env wiring.
 * Safe to call multiple times (idempotent).
 */
export function bootstrapFreeProviders(): {
  active: FreeProviderConfig | null
  multiAgent: boolean
  applied: string[]
} {
  if (bootstrapped) {
    return {
      active: resolveActiveFreeProvider(),
      multiAgent: isEnvTruthy(process.env.CLAUDE_CODE_MULTI_AGENT),
      applied: [],
    }
  }
  bootstrapped = true
  const applied: string[] = []

  const multiAgent =
    isEnvTruthy(process.env.CLAUDE_CODE_MULTI_AGENT) ||
    isEnvTruthy(process.env.CLAUDE_CODE_FREE_MODE) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_ARENA) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_OPENROUTER) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_GROQ) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_GOOGLE) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_DEEPSEEK) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_OLLAMA) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_CEREBRAS) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_MISTRAL) ||
    isEnvTruthy(process.env.CLAUDE_CODE_UNLIMITED_FREE) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_GITHUB_MODELS) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_HUGGINGFACE) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_NVIDIA) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_CHUTES) ||
    isEnvTruthy(process.env.CLAUDE_CODE_USE_CLOUDFLARE)

  if (multiAgent && !isEnvTruthy(process.env.CLAUDE_CODE_MULTI_AGENT)) {
    process.env.CLAUDE_CODE_MULTI_AGENT = '1'
    applied.push('CLAUDE_CODE_MULTI_AGENT=1')
  }

  // Auto-enable built-in explore/plan agents when multi-agent free mode is on
  if (
    multiAgent &&
    !isEnvTruthy(process.env.CLAUDE_CODE_DISABLE_BUILTIN_AGENTS)
  ) {
    // Coordinator is optional — user can set CLAUDE_CODE_COORDINATOR_MODE=1
    if (
      isEnvTruthy(process.env.CLAUDE_CODE_FREE_MODE) &&
      process.env.CLAUDE_CODE_COORDINATOR_MODE === undefined
    ) {
      // Prefer in-process multi-agent tools over full coordinator by default
      applied.push('multi-agent tools (Agent/Team) preferred over coordinator')
    }
  }

  // Resolve provider first so Arena can set proper model defaults before
  // free OpenRouter multi-agent seeds overwrite them.
  const active = resolveActiveFreeProvider()
  if (active) {
    applyProvider(active, applied)
  } else if (isEnvTruthy(process.env.CLAUDE_CODE_FREE_MODE)) {
    applied.push(
      'WARN: CLAUDE_CODE_FREE_MODE set but no free provider key found. Set OPENROUTER_API_KEY or GROQ_API_KEY or GOOGLE_API_KEY etc.',
    )
  }

  // Seed role default models into Anthropic tier env overrides so
  // haiku/sonnet/opus aliases map onto free models for subagents.
  // Skip OpenRouter free defaults when Arena (or another non-free gateway) is active.
  const skipFreeModelSeed =
    active?.id === 'arena' || isEnvTruthy(process.env.CLAUDE_CODE_USE_ARENA)

  if (
    (multiAgent || isEnvTruthy(process.env.CLAUDE_CODE_FREE_MODE)) &&
    !skipFreeModelSeed
  ) {
    const explore = getMultiAgentModel('explore')
    const plan = getMultiAgentModel('plan')
    const code = getMultiAgentModel('code')
    const lead = getMultiAgentModel('lead')

    if (!process.env.ANTHROPIC_DEFAULT_HAIKU_MODEL) {
      process.env.ANTHROPIC_DEFAULT_HAIKU_MODEL = explore
      applied.push(`ANTHROPIC_DEFAULT_HAIKU_MODEL=${explore}`)
    }
    if (!process.env.ANTHROPIC_DEFAULT_SONNET_MODEL) {
      process.env.ANTHROPIC_DEFAULT_SONNET_MODEL = code
      applied.push(`ANTHROPIC_DEFAULT_SONNET_MODEL=${code}`)
    }
    if (!process.env.ANTHROPIC_DEFAULT_OPUS_MODEL) {
      process.env.ANTHROPIC_DEFAULT_OPUS_MODEL = plan
      applied.push(`ANTHROPIC_DEFAULT_OPUS_MODEL=${plan}`)
    }
    if (!process.env.ANTHROPIC_MODEL && !process.env.CLAUDE_CODE_SUBAGENT_MODEL) {
      process.env.ANTHROPIC_MODEL = lead
      applied.push(`ANTHROPIC_MODEL=${lead}`)
    }
  }

  // OpenRouter-specific headers (optional ranking)
  if (
    active?.id === 'openrouter' ||
    process.env.ANTHROPIC_BASE_URL?.includes('openrouter.ai')
  ) {
    const extra: string[] = []
    if (process.env.OR_SITE_URL) {
      extra.push(`HTTP-Referer: ${process.env.OR_SITE_URL}`)
    } else {
      extra.push('HTTP-Referer: https://github.com/freecodexyz/free-code')
    }
    if (process.env.OR_APP_NAME) {
      extra.push(`X-Title: ${process.env.OR_APP_NAME}`)
    } else {
      extra.push('X-Title: free-code multi-agent')
    }
    const existing = process.env.ANTHROPIC_CUSTOM_HEADERS
    const block = extra.join('\n')
    if (!existing) {
      process.env.ANTHROPIC_CUSTOM_HEADERS = block
      applied.push('ANTHROPIC_CUSTOM_HEADERS (OpenRouter)')
    } else if (!existing.includes('HTTP-Referer')) {
      process.env.ANTHROPIC_CUSTOM_HEADERS = `${existing}\n${block}`
      applied.push('ANTHROPIC_CUSTOM_HEADERS merged (OpenRouter)')
    }
  }

  return { active, multiAgent, applied }
}

function applyProvider(cfg: FreeProviderConfig, applied: string[]): void {
  const key = firstKey(cfg.apiKeyEnvs)

  // Prefer explicit anthropic base when available
  if (cfg.anthropicBaseUrl && !process.env.ANTHROPIC_BASE_URL) {
    process.env.ANTHROPIC_BASE_URL = cfg.anthropicBaseUrl
    applied.push(`ANTHROPIC_BASE_URL=${cfg.anthropicBaseUrl} (${cfg.name})`)
  }

  // Map provider key → ANTHROPIC_API_KEY / AUTH_TOKEN when missing
  if (key) {
    if (!process.env.ANTHROPIC_API_KEY) {
      if (cfg.id === 'openrouter' || cfg.id === 'arena' || cfg.anthropicBaseUrl) {
        process.env.ANTHROPIC_API_KEY = key
        applied.push(`ANTHROPIC_API_KEY from ${cfg.apiKeyEnvs[0]} (${cfg.name})`)
      }
    }
    // Arena docs recommend ANTHROPIC_AUTH_TOKEN for Claude Code
    if (cfg.id === 'arena' && !process.env.ANTHROPIC_AUTH_TOKEN) {
      process.env.ANTHROPIC_AUTH_TOKEN = key
      applied.push(`ANTHROPIC_AUTH_TOKEN from ${cfg.apiKeyEnvs[0]} (Arena)`)
    }
  }

  // Arena default models if not set
  if (cfg.id === 'arena') {
    if (!process.env.ANTHROPIC_MODEL) {
      process.env.ANTHROPIC_MODEL = 'claude-sonnet-4-6'
      applied.push('ANTHROPIC_MODEL=claude-sonnet-4-6 (Arena default)')
    }
    if (!process.env.ANTHROPIC_DEFAULT_SONNET_MODEL) {
      process.env.ANTHROPIC_DEFAULT_SONNET_MODEL = 'claude-sonnet-4-6'
    }
    if (!process.env.ANTHROPIC_DEFAULT_HAIKU_MODEL) {
      process.env.ANTHROPIC_DEFAULT_HAIKU_MODEL = 'claude-haiku-4-5-20251001'
    }
    if (!process.env.ANTHROPIC_DEFAULT_OPUS_MODEL) {
      process.env.ANTHROPIC_DEFAULT_OPUS_MODEL = 'claude-opus-4-6'
    }
  }

  // If only OpenAI-compat is available, surface a clear note via env for UI
  if (!cfg.anthropicBaseUrl && cfg.openaiBaseUrl) {
    process.env.CLAUDE_CODE_FREE_PROVIDER_OPENAI_URL = cfg.openaiBaseUrl
    process.env.CLAUDE_CODE_FREE_PROVIDER_NAME = cfg.name
    applied.push(
      `NOTE: ${cfg.name} is OpenAI-compatible at ${cfg.openaiBaseUrl}. Use a LiteLLM Anthropic proxy or OpenRouter for native Claude Code protocol.`,
    )
  }
}

export function getFreeProviderStatusText(): string {
  const { active, multiAgent, applied } = bootstrapFreeProviders()
  const detected = detectConfiguredFreeProviders()
  const lines = [
    'FREE PROVIDER STATUS',
    '====================',
    `Multi-agent mode: ${multiAgent ? 'ON' : 'OFF'}`,
    `Active provider:  ${active ? `${active.name} (${active.id})` : 'none'}`,
    `Base URL:         ${process.env.ANTHROPIC_BASE_URL || '(default api.anthropic.com)'}`,
    `Model (main):     ${process.env.ANTHROPIC_MODEL || '(default)'}`,
    `Haiku/explore:    ${process.env.ANTHROPIC_DEFAULT_HAIKU_MODEL || '(default)'}`,
    `Sonnet/code:      ${process.env.ANTHROPIC_DEFAULT_SONNET_MODEL || '(default)'}`,
    `Opus/plan:        ${process.env.ANTHROPIC_DEFAULT_OPUS_MODEL || '(default)'}`,
    '',
    'Keys detected:',
    ...detected.map(p => `  • ${p.name}: ${p.apiKeyEnvs.filter(e => process.env[e]).join(', ') || 'flag only'}`),
    '',
    'Bootstrap applied:',
    ...(applied.length ? applied.map(a => `  • ${a}`) : ['  • (nothing)']),
  ]
  return lines.join('\n')
}
