import type { LocalCommandCall } from '../../types/command.js'
import {
  formatMultiAgentPlan,
  getMultiAgentModel,
  type MultiAgentRole,
} from '../../utils/model/freeModels.js'
import {
  bootstrapFreeProviders,
  getFreeProviderStatusText,
} from '../../utils/model/freeProviderBootstrap.js'

export const call: LocalCommandCall = async args => {
  const arg = (args ?? '').trim().toLowerCase()

  if (arg === 'enable' || arg === 'on') {
    process.env.CLAUDE_CODE_MULTI_AGENT = '1'
    process.env.CLAUDE_CODE_FREE_MODE = '1'
    const result = bootstrapFreeProviders()
    return {
      type: 'text',
      value: [
        'Multi-agent FREE mode enabled for this process.',
        formatMultiAgentPlan(),
        '',
        getFreeProviderStatusText(),
        '',
        result.active
          ? `Active free provider: ${result.active.name}`
          : 'No free provider key detected — set OPENROUTER_API_KEY (recommended) or another free provider key.',
        '',
        'Restart is not required for env flags set here, but new subagents will pick up models on next spawn.',
        'Use the Agent tool or TeamCreate to spawn Explore / Plan / Code / Verify workers.',
      ].join('\n'),
    }
  }

  if (arg === 'coordinator' || arg === 'coord') {
    process.env.CLAUDE_CODE_MULTI_AGENT = '1'
    process.env.CLAUDE_CODE_COORDINATOR_MODE = '1'
    bootstrapFreeProviders()
    return {
      type: 'text',
      value: [
        'Coordinator mode ON (CLAUDE_CODE_COORDINATOR_MODE=1).',
        'Lead agent will orchestrate workers.',
        formatMultiAgentPlan(),
      ].join('\n'),
    }
  }

  if (arg === 'plan' || arg === 'roles') {
    return { type: 'text', value: formatMultiAgentPlan() }
  }

  // default status
  const roles: MultiAgentRole[] = [
    'lead',
    'explore',
    'plan',
    'code',
    'verify',
    'general',
  ]
  const map = roles.map(r => `  ${r}: ${getMultiAgentModel(r)}`).join('\n')
  return {
    type: 'text',
    value: [
      'MULTI-AGENT STATUS',
      '==================',
      `CLAUDE_CODE_MULTI_AGENT=${process.env.CLAUDE_CODE_MULTI_AGENT ?? ''}`,
      `CLAUDE_CODE_FREE_MODE=${process.env.CLAUDE_CODE_FREE_MODE ?? ''}`,
      `CLAUDE_CODE_COORDINATOR_MODE=${process.env.CLAUDE_CODE_COORDINATOR_MODE ?? ''}`,
      '',
      'Role models:',
      map,
      '',
      formatMultiAgentPlan(),
      '',
      'Commands: /multi-agent enable | /multi-agent coordinator | /multi-agent plan',
      'Models:   /free-models',
    ].join('\n'),
  }
}
