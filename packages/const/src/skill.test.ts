import { describe, expect, it } from 'vitest';

import {
  AGENT_DOC_SKILL_PREFIX,
  buildAgentDocSkillIdentifier,
  parseAgentDocSkillIdentifier,
} from './skill';

describe('agentDoc skill identifier', () => {
  it('builds a prefixed identifier from a documentId', () => {
    expect(buildAgentDocSkillIdentifier('doc-1')).toBe(`${AGENT_DOC_SKILL_PREFIX}doc-1`);
  });

  it('parses the documentId back from a prefixed identifier', () => {
    expect(parseAgentDocSkillIdentifier('agentDoc:doc-1')).toBe('doc-1');
  });

  it('returns undefined for non-agent-document identifiers', () => {
    expect(parseAgentDocSkillIdentifier('lobe-skills')).toBeUndefined();
    expect(parseAgentDocSkillIdentifier('translate')).toBeUndefined();
  });

  it('round-trips', () => {
    const id = buildAgentDocSkillIdentifier('doc_abc123');
    expect(parseAgentDocSkillIdentifier(id)).toBe('doc_abc123');
  });
});
