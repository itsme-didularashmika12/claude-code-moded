import type { Command } from '../../commands.js'

export default {
  type: 'local',
  name: 'multi-agent',
  description:
    'Show or configure free multi-agent mode (role → model map, enable flags)',
  argumentHint: '[status|enable|plan]',
  supportsNonInteractive: true,
  load: () => import('./multi-agent.js'),
} satisfies Command
