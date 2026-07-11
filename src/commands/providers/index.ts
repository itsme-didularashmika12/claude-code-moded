import type { Command } from '../../commands.js'

export default {
  type: 'local',
  name: 'providers',
  description:
    'List free AI providers (OpenRouter, Arena, Groq, Gemini, …) and key status',
  argumentHint: '[status|chain]',
  supportsNonInteractive: true,
  load: () => import('./providers.js'),
} satisfies Command
