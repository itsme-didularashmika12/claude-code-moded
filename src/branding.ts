/**
 * Product branding — Claude Code Moded by Didula Rashmika
 * Free multi-provider multi-agent platform.
 */

export const BRAND = {
  name: 'Claude Code Moded',
  shortName: 'CC-Moded',
  byline: 'by Didula Rashmika',
  fullName: 'Claude Code Moded by Didula Rashmika',
  tagline: 'Free multi-provider multi-agent coding platform',
  slogan: 'All free models. All agents. Zero lock-in.',
  versionSuffix: 'moded-didula',
  author: 'Didula Rashmika',
  community: 'Innovation Sri Lanka',
  homepage: 'https://arena.ai',
  colors: {
    primary: '#d4af37',
    accent: '#7c3aed',
    ok: '#22c55e',
  },
} as const

export function brandBanner(version?: string): string {
  const v = version || (typeof MACRO !== 'undefined' ? MACRO.VERSION : 'dev')
  return [
    '',
    '  ╔══════════════════════════════════════════════════════════╗',
    '  ║                                                          ║',
    `  ║   ${BRAND.name.padEnd(30)} ${BRAND.byline.padEnd(20)}║`,
    `  ║   ${BRAND.tagline.padEnd(52)}║`,
    `  ║   ${('v' + v).padEnd(52)}║`,
    '  ║                                                          ║',
    `  ║   ${BRAND.slogan.padEnd(52)}║`,
    '  ╚══════════════════════════════════════════════════════════╝',
    '',
  ].join('\n')
}

export function brandHelpFooter(): string {
  return [
    '',
    `${BRAND.fullName}`,
    'Providers: Arena · OpenRouter · Groq · Gemini · Cerebras · GitHub Models',
    '           Cloudflare · Hugging Face · NVIDIA · Mistral · DeepSeek · Ollama',
    'Commands:  /free-models  /multi-agent  /providers  /model',
    'Launch:    ./scripts/run-unlimited.sh',
  ].join('\n')
}
