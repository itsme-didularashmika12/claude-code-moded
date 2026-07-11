/**
 * Coordinator worker agents (reconstructed stub for free multi-agent builds).
 * The original workerAgent module was feature-gated / missing from the snapshot.
 * This provides a minimal set of worker definitions so COORDINATOR_MODE compiles.
 */

import type { AgentDefinition } from '../tools/AgentTool/loadAgentsDir.js'
import { getFreeMultiAgents, isFreeMultiAgentMode } from '../tools/AgentTool/built-in/freeMultiAgents.js'
import { GENERAL_PURPOSE_AGENT } from '../tools/AgentTool/built-in/generalPurposeAgent.js'
import { EXPLORE_AGENT } from '../tools/AgentTool/built-in/exploreAgent.js'
import { PLAN_AGENT } from '../tools/AgentTool/built-in/planAgent.js'
import { getMultiAgentModel } from '../utils/model/freeModels.js'

/**
 * Agents available when CLAUDE_CODE_COORDINATOR_MODE=1.
 * Prefer free multi-agent specialists when free mode is on.
 */
export function getCoordinatorAgents(): AgentDefinition[] {
  if (isFreeMultiAgentMode()) {
    return getFreeMultiAgents()
  }

  const workerModel = getMultiAgentModel('general')
  const exploreModel = getMultiAgentModel('explore')
  const planModel = getMultiAgentModel('plan')

  const workers: AgentDefinition[] = [
    {
      ...GENERAL_PURPOSE_AGENT,
      agentType: 'worker',
      model: workerModel,
      whenToUse:
        'Coordinator worker — executes a delegated task and reports results.',
    },
    {
      ...EXPLORE_AGENT,
      model: exploreModel,
    },
    {
      ...PLAN_AGENT,
      model: planModel,
    },
  ]

  return workers
}
