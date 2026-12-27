import { describe, expect, it } from 'vitest';
import {
  AIRBAR_OPEN_QUESTION,
  AccountCell,
  AccountSelectField,
  BankCardField,
  CLICK_PALETTE_NAME,
  CLICK_THEME_IMPORT,
  CLICK_THEME_NAME,
  CLICK_VARS_IMPORT,
  CORE_COMPONENTS_PIN,
  CORE_CONFIG_PIN,
  CORE_STACK_CONTEXT_PIN,
  CORE_THEMES_PIN,
  CORE_VARS_PIN,
  CardImageCover,
  ChannelTabBar,
  ProductCoverCard,
  PromoBlock,
  ScreenHeader,
  ScreenIntro,
  SheetHeader,
  sanitizeSvgMarkup,
} from './index';

describe('public kit contract', () => {
  it('exports channel pins, compositions, and the airbar open question', () => {
    expect(CLICK_THEME_NAME).toBe('click');
    expect(CLICK_PALETTE_NAME).toBe('bluetint');
    expect(CORE_COMPONENTS_PIN).toBe('50.48.0');
    expect(CORE_THEMES_PIN).toBe('15.2.2');
    expect(CORE_VARS_PIN).toBe('11.6.1');
    expect(CORE_CONFIG_PIN).toBe('1.1.0');
    expect(CORE_STACK_CONTEXT_PIN).toBe('1.0.1');
    expect(CLICK_VARS_IMPORT).toContain('click.css');
    expect(CLICK_THEME_IMPORT).toContain('click.css');
    expect(AIRBAR_OPEN_QUESTION).toContain('airbar');
    expect(ScreenHeader).toBeTypeOf('function');
    expect(ScreenIntro).toBeTypeOf('function');
    expect(SheetHeader).toBeTypeOf('function');
    expect(ChannelTabBar).toBeTypeOf('function');
    expect(AccountSelectField).toBeTypeOf('function');
    expect(ProductCoverCard).toBeTypeOf('function');
    expect(CardImageCover).toBeTypeOf('function');
    expect(BankCardField).toBeTypeOf('function');
    expect(AccountCell).toBeTypeOf('function');
    expect(PromoBlock).toBeTypeOf('function');
    expect(sanitizeSvgMarkup).toBeTypeOf('function');
  });
});
