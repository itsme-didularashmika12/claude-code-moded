import type { Command } from '../../commands.js'

export default {
  type: 'local',
  name: 'free-models',
  description:
    'List free AI models and provider status (OpenRouter, Groq, Gemini, …)',
  argumentHint: '[provider|role|status]',
  supportsNonInteractive: true,
  load: () => import('./free-models.js'),
} satisfies Command
