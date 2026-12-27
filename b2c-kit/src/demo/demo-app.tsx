import { useCallback, useMemo, useState, type FC, type ReactNode } from 'react';
import { Typography } from '@alfalab/core-components/typography';
import { DemoAgentPanel } from './demo-agent-panel';
import { VARIANTS, VARIANT_IDS, type VariantId } from './demo-fixtures';
import {
  FocusTabIcon,
  RetailTabIcon,
  SheetsTabIcon,
  StepsTabIcon,
  StudioTabIcon,
} from './demo-icons';
import { DEFAULT_SCREEN, type DemoScreenState } from './demo-screen';
import { VariantFocus } from './variant-focus';
import { VariantRetail } from './variant-retail';
import { VariantSheets } from './variant-sheets';
import { VariantSteps } from './variant-steps';
import { VariantStudio } from './variant-studio';

const GALLERY_TITLE = 'демонстрационная версия B2C Kit for Core.';

const VARIANT_ICONS: Record<VariantId, ReactNode> = {
  studio: <StudioTabIcon />,
  retail: <RetailTabIcon />,
  focus: <FocusTabIcon />,
  sheets: <SheetsTabIcon />,
  steps: <StepsTabIcon />,
};

const readVariantFromUrl = (): VariantId => {
  const raw = new URLSearchParams(window.location.search).get('variant');
  if (raw && VARIANT_IDS.includes(raw as VariantId)) {
    return raw as VariantId;
  }
  return 'studio';
};

const writeVariantToUrl = (variantId: VariantId): void => {
  const url = new URL(window.location.href);
  url.searchParams.set('variant', variantId);
  window.history.replaceState(null, '', url);
};

/**
 * Gallery of five kit demo layouts on theme click and palette bluetint.
 */
export const DemoApp: FC = () => {
  const [variantId, setVariantId] = useState<VariantId>(readVariantFromUrl);
  const [screen, setScreen] = useState<DemoScreenState>(DEFAULT_SCREEN[readVariantFromUrl()]);
  const current = useMemo(
    () => VARIANTS.find((item) => item.id === variantId) as (typeof VARIANTS)[number],
    [variantId],
  );
  const selectVariant = (nextId: VariantId): void => {
    setVariantId(nextId);
    setScreen(DEFAULT_SCREEN[nextId]);
    writeVariantToUrl(nextId);
  };
  const handleScreenChange = useCallback((nextScreen: DemoScreenState): void => {
    setScreen(nextScreen);
  }, []);
  return (
    <div className="gallery">
      <header className="gallery-bar">
        <div className="gallery-copy">
          <Typography.Title
            className="gallery-title"
            tag="h1"
            view="small"
            font="system"
            weight="semibold"
          >
            {GALLERY_TITLE}
          </Typography.Title>
          <p className="gallery-summary">{current.summary}</p>
        </div>
        <div className="gallery-switch" role="tablist" aria-label="Варианты демо">
          {VARIANTS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === variantId}
              className={item.id === variantId ? 'gallery-tab is-active' : 'gallery-tab'}
              onClick={() => selectVariant(item.id)}
            >
              <span className="gallery-tab-icon">{VARIANT_ICONS[item.id]}</span>
              <span className="gallery-tab-label">{item.title}</span>
            </button>
          ))}
        </div>
      </header>
      <div className="gallery-stage">
        <div className={variantId === 'studio' ? 'gallery-layout is-studio' : 'gallery-layout'}>
          <div className="gallery-screen">
            {variantId === 'retail' ? <VariantRetail onScreenChange={handleScreenChange} /> : null}
            {variantId === 'focus' ? <VariantFocus onScreenChange={handleScreenChange} /> : null}
            {variantId === 'sheets' ? <VariantSheets onScreenChange={handleScreenChange} /> : null}
            {variantId === 'studio' ? <VariantStudio onScreenChange={handleScreenChange} /> : null}
            {variantId === 'steps' ? <VariantSteps onScreenChange={handleScreenChange} /> : null}
          </div>
          <DemoAgentPanel
            screenTitle={screen.title}
            compositionIds={screen.compositionIds}
            contentLines={screen.contentLines}
          />
        </div>
      </div>
    </div>
  );
};
