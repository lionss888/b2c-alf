import { useEffect } from 'react';
import type { CompositionId } from './demo-agent-text';
import {
  getFocusContentLines,
  getRetailContentLines,
  getSheetsContentLines,
  getStepsContentLines,
  getStudioContentLines,
} from './demo-content';
import type { VariantId } from './demo-fixtures';

export type DemoScreenState = {
  title: string;
  compositionIds: readonly CompositionId[];
  contentLines: readonly string[];
};

export type DemoScreenReporter = (screen: DemoScreenState) => void;

export type VariantScreenProps = {
  onScreenChange?: DemoScreenReporter;
};

/**
 * Default work-panel content for each gallery tab.
 */
export const DEFAULT_SCREEN: Record<VariantId, DemoScreenState> = {
  studio: {
    title: 'Обложка продукта',
    compositionIds: ['cover'],
    contentLines: getStudioContentLines('cover', false, false),
  },
  retail: {
    title: 'Главная',
    compositionIds: ['cover', 'account', 'promo', 'tabbar'],
    contentLines: getRetailContentLines('home', false, false),
  },
  focus: {
    title: 'Карта',
    compositionIds: ['cover', 'image'],
    contentLines: getFocusContentLines('cover', false, false),
  },
  sheets: {
    title: 'Главная',
    compositionIds: ['cover', 'account'],
    contentLines: getSheetsContentLines(null, false),
  },
  steps: {
    title: 'Продукт',
    compositionIds: ['cover', 'account', 'promo'],
    contentLines: getStepsContentLines(0, false, false),
  },
};

/**
 * Reports the compositions and visible texts currently on a demo tab.
 */
export const useReportScreen = (
  screen: DemoScreenState,
  onScreenChange?: DemoScreenReporter,
): void => {
  const compositionKey = screen.compositionIds.join(',');
  const contentKey = screen.contentLines.join('\n');
  useEffect(() => {
    onScreenChange?.({
      title: screen.title,
      compositionIds: screen.compositionIds,
      contentLines: screen.contentLines,
    });
  }, [
    compositionKey,
    contentKey,
    onScreenChange,
    screen.compositionIds,
    screen.contentLines,
    screen.title,
  ]);
};
