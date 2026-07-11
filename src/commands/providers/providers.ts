import type { LocalCommandCall } from '../../types/command.js'
import {
  formatProvidersTable,
  FREE_PROVIDER_CONFIGS,
} from '../../utils/model/freeModels.js'
import {
  formatUnlimitedStatus,
  UNLIMITED_PROVIDER_CHAIN,
  configuredProviders,
} from '../../utils/model/freeRouter.js'
import { getFreeProviderStatusText } from '../../utils/model/freeProviderBootstrap.js'
import { BRAND } from '../../branding.js'

export const call: LocalCommandCall = async args => {
  const arg = (args ?? '').trim().toLowerCase()

  if (arg === 'status' || arg === 'active') {
    return {
      type: 'text',
      value:
        `${BRAND.fullName}\n\n` +
        getFreeProviderStatusText() +
        '\n\n' +
        formatProvidersTable(),
    }
  }

  if (arg === 'chain' || arg === 'failover' || arg === 'unlimited') {
    return { type: 'text', value: formatUnlimitedStatus() }
  }

  if (arg === 'keys' || arg === 'env') {
    const lines = FREE_PROVIDER_CONFIGS.map(p => {
      const has = p.apiKeyEnvs.filter(e => process.env[e]?.trim())
      return `  ${p.id.padEnd(14)} envs=${p.apiKeyEnvs.join('|')}  set=[${has.join(', ') || 'none'}]`
    })
    return {
      type: 'text',
      value: ['PROVIDER KEY ENV VARS', '=====================', ...lines].join(
        '\n',
      ),
    }
  }

  const configured = configuredProviders()
  return {
    type: 'text',
    value: [
      formatProvidersTable(),
      '',
      `Configured now: ${configured.join(', ') || 'none — add OPENROUTER_API_KEY etc.'}`,
      `Failover order: ${UNLIMITED_PROVIDER_CHAIN.slice(0, 8).join(' → ')}…`,
      '',
      'Usage: /providers status | /providers chain | /providers keys',
      'Also:  /free-models   /multi-agent',
    ].join('\n'),
  }
}
