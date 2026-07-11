import type { LocalCommandCall } from '../../types/command.js'
import {
  formatFreeModelsTable,
  formatMultiAgentPlan,
  listFreeModels,
  type FreeProviderId,
  type MultiAgentRole,
} from '../../utils/model/freeModels.js'
import { getFreeProviderStatusText } from '../../utils/model/freeProviderBootstrap.js'
import { formatUnlimitedStatus } from '../../utils/model/freeRouter.js'
import { BRAND } from '../../branding.js'

const PROVIDERS: FreeProviderId[] = [
  'openrouter',
  'groq',
  'google',
  'cerebras',
  'mistral',
  'github',
  'cloudflare',
  'ollama',
  'deepseek',
  'sambanova',
  'custom',
]

const ROLES: Array<MultiAgentRole | 'fast'> = [
  'lead',
  'explore',
  'plan',
  'code',
  'verify',
  'general',
  'fast',
]

export const call: LocalCommandCall = async args => {
  const arg = (args ?? '').trim().toLowerCase()

  if (!arg || arg === 'list' || arg === 'all') {
    return {
      type: 'text',
      value:
        `${BRAND.fullName}\n` +
        formatFreeModelsTable(listFreeModels()) +
        '\n\n' +
        formatMultiAgentPlan() +
        '\n\nTip: /free-models status | /providers | /multi-agent',
    }
  }

  if (arg === 'unlimited' || arg === 'stack') {
    return { type: 'text', value: formatUnlimitedStatus() }
  }

  if (arg === 'status' || arg === 'providers') {
    return { type: 'text', value: getFreeProviderStatusText() }
  }

  if (arg === 'roles' || arg === 'agents' || arg === 'multi') {
    return { type: 'text', value: formatMultiAgentPlan() }
  }

  if (PROVIDERS.includes(arg as FreeProviderId)) {
    return {
      type: 'text',
      value: formatFreeModelsTable(
        listFreeModels({ provider: arg as FreeProviderId }),
      ),
    }
  }

  if (ROLES.includes(arg as MultiAgentRole | 'fast')) {
    return {
      type: 'text',
      value: formatFreeModelsTable(
        listFreeModels({ role: arg as MultiAgentRole | 'fast' }),
      ),
    }
  }

  return {
    type: 'text',
    value: `Unknown filter "${args}".\nUsage: /free-models [list|status|roles|openrouter|groq|google|code|explore|…]`,
  }
}
