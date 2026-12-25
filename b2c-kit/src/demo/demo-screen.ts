import { useEffect } from 'react';
import type { CompositionId } from './demo-agent-text';
import type { VariantId } from './demo-fixtures';

export type DemoScreenState = {
  title: string;
  compositionIds: readonly CompositionId[];
};

export type DemoScreenReporter = (screen: DemoScreenState) => void;

export type VariantScreenProps = {
  onScreenChange?: DemoScreenReporter;
};

/**
 * Default work-panel content for each gallery tab.
 */
export const DEFAULT_SCREEN: Record<VariantId, DemoScreenState> = {
  studio: { title: 'Обложка продукта', compositionIds: ['cover'] },
  retail: { title: 'Главная', compositionIds: ['cover', 'account', 'promo', 'tabbar'] },
  focus: { title: 'Карта', compositionIds: ['cover', 'image'] },
  sheets: { title: 'Главная', compositionIds: ['cover', 'account'] },
  steps: { title: 'Продукт', compositionIds: ['cover', 'account', 'promo'] },
};

/**
 * Reports the compositions currently visible on a demo tab.
 */
export const useReportScreen = (
  screen: DemoScreenState,
  onScreenChange?: DemoScreenReporter,
): void => {
  const compositionKey = screen.compositionIds.join(',');
  useEffect(() => {
    onScreenChange?.({ title: screen.title, compositionIds: screen.compositionIds });
  }, [compositionKey, onScreenChange, screen.compositionIds, screen.title]);
};
