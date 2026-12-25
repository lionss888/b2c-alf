import { describe, expect, it } from 'vitest';
import {
  CHANNEL_AGENT_TEXT,
  COMPOSITION_IDS,
  STUDIO_IDS,
  getCompositionAgentText,
  getCompositionAgentView,
  getScreenAgentText,
  getStudioAgentText,
  getStudioAgentView,
} from './demo-agent-text';

describe('demo agent text', () => {
  it('returns paste-ready studio text and views for every studio composition', () => {
    for (const studioId of STUDIO_IDS) {
      expect(getStudioAgentText(studioId)).toContain('B2C kit');
      expect(getStudioAgentView(studioId).fields.length).toBeGreaterThan(0);
    }
  });

  it('returns tab bar copy and joins every composition currently on screen', () => {
    expect(getCompositionAgentText('tabbar')).toContain('ChannelTabBar');
    expect(getCompositionAgentView('tabbar').fields).toContain('items');
    expect(getCompositionAgentText('cover')).toContain('ProductCoverCard');
    expect(getCompositionAgentView('cover').inner).toContain('ProductCover');
    const screenText = getScreenAgentText(COMPOSITION_IDS);
    expect(screenText).toContain('ScreenHeader');
    expect(screenText).toContain('ChannelTabBar');
    expect(CHANNEL_AGENT_TEXT).toContain('npm run gate');
  });
});
