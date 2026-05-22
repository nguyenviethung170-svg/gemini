/**
 * Identifier convention for agent-document skill bundles (the "智能体 Skills"
 * group, sourced from `agentDocumentService`).
 *
 * These skills are not registered tools, so they cannot be addressed by a plain
 * tool identifier. We prefix the bundle's `documentId` with `agentDoc:` so the
 * skill-preload resolver can detect them and load content from the
 * agent-document store instead of the tool store.
 */
export const AGENT_DOC_SKILL_PREFIX = 'agentDoc:';

export const buildAgentDocSkillIdentifier = (documentId: string): string =>
  `${AGENT_DOC_SKILL_PREFIX}${documentId}`;

export const parseAgentDocSkillIdentifier = (identifier: string): string | undefined =>
  identifier.startsWith(AGENT_DOC_SKILL_PREFIX)
    ? identifier.slice(AGENT_DOC_SKILL_PREFIX.length)
    : undefined;

/**
 * DataTransfer MIME type used when dragging a skill chip from the working
 * sidebar into the chat input. A custom (non-`Files`) type so the file-upload
 * drop zone ignores it — it only reacts to `Files`.
 */
export const SKILL_DRAG_MIME = 'application/x-lobe-skill';
