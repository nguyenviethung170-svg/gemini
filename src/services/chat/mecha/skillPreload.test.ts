import { buildAgentDocSkillIdentifier } from '@lobechat/const';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { agentDocumentService } from '@/services/agentDocument';
import * as agentStore from '@/store/agent';

import { resolveSelectedSkillsWithContent } from './skillPreload';

const mockAgent = (activeAgentId: string | undefined) =>
  vi.spyOn(agentStore, 'getAgentStoreState').mockReturnValue({ activeAgentId } as any);

const skillTag = (identifier: string, label: string) =>
  `<skill name="${identifier}" label="${label}" />`;

describe('resolveSelectedSkillsWithContent — agent-document skills', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('loads content from the SKILL.md index child of the bundle', async () => {
    mockAgent('agent-1');
    vi.spyOn(agentDocumentService, 'getDocuments').mockResolvedValue([
      {
        content: '',
        documentId: 'doc-1',
        filename: 'daily-brief',
        isSkillBundle: true,
        title: 'Daily Brief',
      },
      { content: 'SKILL BODY', documentId: 'doc-1-idx', isSkillIndex: true, parentId: 'doc-1' },
    ] as any);

    const result = await resolveSelectedSkillsWithContent({
      message: skillTag(buildAgentDocSkillIdentifier('doc-1'), 'Daily Brief'),
    });

    expect(result).toHaveLength(1);
    expect(result[0].identifier).toBe('agentDoc:doc-1');
    expect(result[0].content).toBe('SKILL BODY');
  });

  it('falls back to the bundle content when no index child exists', async () => {
    mockAgent('agent-1');
    vi.spyOn(agentDocumentService, 'getDocuments').mockResolvedValue([
      {
        content: 'BUNDLE BODY',
        documentId: 'doc-2',
        filename: 'orphan',
        isSkillBundle: true,
        title: 'Orphan',
      },
    ] as any);

    const result = await resolveSelectedSkillsWithContent({
      message: '',
      selectedSkills: [{ identifier: buildAgentDocSkillIdentifier('doc-2'), name: 'Orphan' }],
    });

    expect(result[0].content).toBe('BUNDLE BODY');
  });

  it('leaves the skill un-enriched when the bundle is missing', async () => {
    mockAgent('agent-1');
    vi.spyOn(agentDocumentService, 'getDocuments').mockResolvedValue([] as any);

    const result = await resolveSelectedSkillsWithContent({
      message: '',
      selectedSkills: [{ identifier: buildAgentDocSkillIdentifier('ghost'), name: 'Ghost' }],
    });

    expect(result[0].content).toBeUndefined();
  });

  it('does not query agent documents when there is no active agent', async () => {
    mockAgent(undefined);
    const getDocuments = vi.spyOn(agentDocumentService, 'getDocuments');

    const result = await resolveSelectedSkillsWithContent({
      message: '',
      selectedSkills: [{ identifier: buildAgentDocSkillIdentifier('doc-1'), name: 'X' }],
    });

    expect(getDocuments).not.toHaveBeenCalled();
    expect(result[0].content).toBeUndefined();
  });
});
