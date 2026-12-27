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
      expect(getStudioAgentText(studioId)).toContain('@local/b2c-kit');
      expect(getStudioAgentText(studioId)).not.toContain('Слой:');
      expect(getStudioAgentText(studioId)).not.toContain('Не копировать');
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
    expect(screenText).not.toContain('Слой:');
    expect(screenText).not.toContain('Не копировать');
    expect(getScreenAgentText(['cover', 'account', 'promo'])).toContain('ProductCoverCard');
    expect(getScreenAgentText(['cover', 'account', 'promo'])).toContain('AccountCell');
    expect(getScreenAgentText(['cover', 'account', 'promo'])).toContain('PromoBlock');
    expect(CHANNEL_AGENT_TEXT).toContain('@alfalab/core-components@50.48.0');
    expect(CHANNEL_AGENT_TEXT).toContain('@alfalab/core-components-config@1.1.0');
    expect(CHANNEL_AGENT_TEXT).toContain('@alfalab/core-components-stack-context@1.0.1');
    expect(CHANNEL_AGENT_TEXT).toContain('@local/b2c-kit/index.css');
    expect(CHANNEL_AGENT_TEXT).not.toContain('npm run gate');
    expect(CHANNEL_AGENT_TEXT).not.toContain('Маршрут отличия');
  });
});
