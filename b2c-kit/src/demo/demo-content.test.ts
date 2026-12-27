import { describe, expect, it } from 'vitest';
import {
  CHANNEL_CONTENT_TEXT,
  getFocusContentLines,
  getRetailContentLines,
  getScreenContentText,
  getSheetsContentLines,
  getStepsContentLines,
  getStudioContentLines,
} from './demo-content';
import { STUDIO_IDS } from './demo-agent-text';

describe('demo content', () => {
  it('returns visible studio texts for every composition and sheet state', () => {
    for (const studioId of STUDIO_IDS) {
      expect(getStudioContentLines(studioId, false, false).length).toBeGreaterThan(0);
    }
    expect(getStudioContentLines('promo', true, false)).toContain('Промо подключено');
    expect(getStudioContentLines('sheet', false, true)).toContain('Частная шапка');
    expect(getStudioContentLines('sheet', false, false)).not.toContain('Частная шапка');
  });

  it('returns visible texts for retail, focus, sheets, and wizard screens', () => {
    expect(getRetailContentLines('home', false, false)).toContain('Подключить');
    expect(getRetailContentLines('home', true, false)).toContain('Промо подключено');
    expect(getRetailContentLines('pay', false, false)).toContain('Откуда списать');
    expect(getRetailContentLines('more', false, false)).toContain('Открыть шторку перевода');
    expect(getRetailContentLines('more', false, true)).toContain('Куда зачислить');
    expect(getFocusContentLines('account', false, false)).toContain('Текущий счёт');
    expect(getFocusContentLines('pay', false, false)).toContain('Откуда списать');
    expect(getFocusContentLines('promo', false, false)).toContain('Подключить');
    expect(getFocusContentLines('promo', true, false)).toContain('Промо подключено');
    expect(getFocusContentLines('sheet', false, false)).toContain('Показать шапку шторки');
    expect(getFocusContentLines('sheet', false, true)).toContain('К зачислению');
    expect(getFocusContentLines('cover', false, false)).toContain('IVAN IVANOV');
    expect(getStudioContentLines('cover', false, false)).toContain('IVAN IVANOV');
    expect(getRetailContentLines('home', false, false)).not.toContain('IVAN IVANOV');
    expect(getSheetsContentLines(null, false)).toContain('Оплатить');
    expect(getSheetsContentLines('pay', false)).toContain('Откуда и куда');
    expect(getSheetsContentLines('card', false)).toContain('Рубашка продукта');
    expect(getSheetsContentLines('promo', false)).toContain('Подключить');
    expect(getSheetsContentLines('promo', true)).toContain('Промо подключено');
    expect(getSheetsContentLines('about', false).join('\n')).toContain('Airbar');
    expect(getStepsContentLines(0, false, false)).toContain('Перейти к платежу');
    expect(getStepsContentLines(0, true, false)).toContain('Промо подключено');
    expect(getStepsContentLines(1, false, false)).toContain('Проверить перевод');
    expect(getStepsContentLines(2, false, false)).toContain('На главную');
    expect(getStepsContentLines(2, false, true)).toContain('Перевод подготовлен');
    expect(getScreenContentText(['Платёж', 'Шаг 2 из 3'])).toBe('Платёж\nШаг 2 из 3');
    expect(CHANNEL_CONTENT_TEXT).toContain('click');
    expect(CHANNEL_CONTENT_TEXT).toContain('bluetint');
  });
});
