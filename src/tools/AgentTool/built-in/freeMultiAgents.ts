/**
 * Free multi-agent built-in definitions.
 * These pin each specialist role to a free-tier model from the catalog.
 */

import type { BuiltInAgentDefinition } from '../loadAgentsDir.js'
import { getMultiAgentModel } from '../../../utils/model/freeModels.js'
import { isEnvTruthy } from '../../../utils/envUtils.js'
import { GENERAL_PURPOSE_AGENT } from './generalPurposeAgent.js'
import { EXPLORE_AGENT } from './exploreAgent.js'
import { PLAN_AGENT } from './planAgent.js'
import { VERIFICATION_AGENT } from './verificationAgent.js'
import { AGENT_TOOL_NAME } from '../constants.js'
import { EXIT_PLAN_MODE_TOOL_NAME } from '../../ExitPlanModeTool/constants.js'
import { FILE_EDIT_TOOL_NAME } from '../../FileEditTool/constants.js'
import { FILE_WRITE_TOOL_NAME } from '../../FileWriteTool/prompt.js'
import { NOTEBOOK_EDIT_TOOL_NAME } from '../../NotebookEditTool/constants.js'

export function isFreeMultiAgentMode(): boolean {
  return (
    isEnvTruthy(process.env.CLAUDE_CODE_MULTI_AGENT) ||
    isEnvTruthy(process.env.CLAUDE_CODE_FREE_MODE)
  )
}

const CODE_PROMPT = `You are a coding implementation agent for free-code multi-agent mode.
Focus on writing correct, minimal diffs. Prefer editing existing files over creating new ones.
Do not invent requirements. Complete the assigned task fully, then report:
- files changed
- how to test
- residual risks
Use tools efficiently; batch reads when possible.`

const RESEARCH_PROMPT = `You are a research agent. Gather facts from the codebase with search tools.
Return structured findings: paths, symbols, behaviors, open questions.
Do NOT modify files. Do NOT run write commands.`

export function getFreeMultiAgents(): BuiltInAgentDefinition[] {
  if (!isFreeMultiAgentMode()) return []

  const exploreModel = getMultiAgentModel('explore')
  const planModel = getMultiAgentModel('plan')
  const codeModel = getMultiAgentModel('code')
  const verifyModel = getMultiAgentModel('verify')
  const generalModel = getMultiAgentModel('general')

  const freeExplore: BuiltInAgentDefinition = {
    ...EXPLORE_AGENT,
    agentType: 'Explore',
    model: exploreModel,
    whenToUse:
      EXPLORE_AGENT.whenToUse +
      ` [free multi-agent: model=${exploreModel}]`,
  }

  const freePlan: BuiltInAgentDefinition = {
    ...PLAN_AGENT,
    agentType: 'Plan',
    model: planModel,
    whenToUse:
      PLAN_AGENT.whenToUse + ` [free multi-agent: model=${planModel}]`,
  }

  const freeGeneral: BuiltInAgentDefinition = {
    ...GENERAL_PURPOSE_AGENT,
    agentType: 'general-purpose',
    model: generalModel,
    whenToUse:
      GENERAL_PURPOSE_AGENT.whenToUse +
      ` [free multi-agent: model=${generalModel}]`,
  }

  const freeVerify: BuiltInAgentDefinition = {
    ...VERIFICATION_AGENT,
    agentType: 'verification',
    model: verifyModel,
    whenToUse:
      VERIFICATION_AGENT.whenToUse +
      ` [free multi-agent: model=${verifyModel}]`,
  }

  const freeCode: BuiltInAgentDefinition = {
    agentType: 'Code',
    whenToUse: `Implementation agent for writing/editing code. Use after Explore/Plan. Model: ${codeModel}`,
    tools: ['*'],
    source: 'built-in',
    baseDir: 'built-in',
    model: codeModel,
    getSystemPrompt: () => CODE_PROMPT,
    color: 'green',
  }

  const freeResearch: BuiltInAgentDefinition = {
    agentType: 'Research',
    whenToUse: `Read-only research specialist for deep dives. Model: ${exploreModel}`,
    disallowedTools: [
      AGENT_TOOL_NAME,
      EXIT_PLAN_MODE_TOOL_NAME,
      FILE_EDIT_TOOL_NAME,
      FILE_WRITE_TOOL_NAME,
      NOTEBOOK_EDIT_TOOL_NAME,
    ],
    source: 'built-in',
    baseDir: 'built-in',
    model: exploreModel,
    getSystemPrompt: () => RESEARCH_PROMPT,
    color: 'cyan',
    omitClaudeMd: true,
  }

  return [
    freeGeneral,
    freeExplore,
    freePlan,
    freeCode,
    freeResearch,
    freeVerify,
  ]
}
