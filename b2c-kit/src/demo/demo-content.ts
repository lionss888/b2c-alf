import { AIRBAR_OPEN_QUESTION } from '../airbar/airbar-open-question';
import type { StudioId } from './demo-agent-text';

const COVER_MASK = '·· 1234';
const COVER_FULL_LINES = ['IVAN IVANOV', COVER_MASK] as const;
const COVER_COMPACT_LINES = [COVER_MASK] as const;
const ACCOUNT_HOME_LINES = ['Текущий счёт', 'Основной', '1 500 ₽'] as const;
const ACCOUNT_OPTION_LINES = ['Текущий счёт', '1 500 ₽', 'Дебетовая карта', '320 ₽'] as const;
const BANK_FIELD_LABEL = 'Номер карты или счёта';
const TAB_LINES = ['Главная', 'Платежи', 'Ещё'] as const;
const FOCUS_CHIP_LINES = ['Карта', 'Счёт', 'Платёж', 'Промо', 'Шторка'] as const;

/**
 * Visible channel texts an operator can paste into a design file.
 */
export const CHANNEL_CONTENT_TEXT = `Тема страницы: click
Палитра: bluetint`;

const promoLines = (promoOn: boolean): string[] => [
  'Кэшбэк',
  'Вернём часть трат по карте',
  promoOn ? 'Подключено' : 'Подключить',
  ...(promoOn ? ['Промо подключено'] : []),
];

/**
 * Joins visible screen lines into one clipboard payload.
 */
export const getScreenContentText = (contentLines: readonly string[]): string =>
  contentLines.join('\n');

/**
 * Visible studio phone texts for the selected composition.
 */
export const getStudioContentLines = (
  itemId: StudioId,
  promoOn: boolean,
  sheetOpen: boolean,
): readonly string[] => {
  if (itemId === 'header') {
    return ['Шапка экрана', 'ScreenHeader', 'Шапка уже стоит сверху этого телефона.'];
  }
  if (itemId === 'account') {
    return ['Карточка счёта', 'AccountCell', ...ACCOUNT_HOME_LINES];
  }
  if (itemId === 'select') {
    return ['Выбор счёта', 'AccountSelectField', 'Счёт или карта', ...ACCOUNT_OPTION_LINES];
  }
  if (itemId === 'cover') {
    return ['Обложка продукта', 'ProductCoverCard', ...COVER_FULL_LINES];
  }
  if (itemId === 'image') {
    return ['Рубашка карты', 'CardImageCover'];
  }
  if (itemId === 'bank') {
    return ['Ввод карты', 'BankCardField', BANK_FIELD_LABEL];
  }
  if (itemId === 'promo') {
    return ['Промо-блок', 'PromoBlock', ...promoLines(promoOn)];
  }
  return [
    'Шапка шторки',
    'SheetHeader',
    'Шторка открывается поверх телефона.',
    ...(sheetOpen ? ['Шторка', 'Частная шапка', ...ACCOUNT_HOME_LINES] : []),
  ];
};

/**
 * Visible retail phone texts for the current tab and sheet.
 */
export const getRetailContentLines = (
  tabId: string,
  promoOn: boolean,
  sheetOpen: boolean,
): readonly string[] => {
  if (tabId === 'pay') {
    return ['Платежи', 'Откуда списать', ...ACCOUNT_OPTION_LINES, BANK_FIELD_LABEL, ...TAB_LINES];
  }
  if (tabId === 'more') {
    return [
      'Ещё',
      'Рубашка карты',
      'Открыть шторку перевода',
      AIRBAR_OPEN_QUESTION,
      ...TAB_LINES,
      ...(sheetOpen ? ['Перевод', 'Куда зачислить', ...ACCOUNT_OPTION_LINES] : []),
    ];
  }
  return [
    'Главная',
    ...COVER_COMPACT_LINES,
    ...ACCOUNT_HOME_LINES,
    ...promoLines(promoOn),
    ...TAB_LINES,
  ];
};

/**
 * Visible focus phone texts for the current specimen.
 */
export const getFocusContentLines = (
  focusId: 'cover' | 'account' | 'pay' | 'promo' | 'sheet',
  promoOn: boolean,
  sheetOpen: boolean,
): readonly string[] => {
  const chrome = (title: string): string[] => [title, 'По одному образцу', ...FOCUS_CHIP_LINES];
  if (focusId === 'account') {
    return [...chrome('Счёт'), ...ACCOUNT_HOME_LINES];
  }
  if (focusId === 'pay') {
    return [...chrome('Платёж'), 'Откуда списать', ...ACCOUNT_OPTION_LINES, BANK_FIELD_LABEL];
  }
  if (focusId === 'promo') {
    return [...chrome('Промо'), ...promoLines(promoOn)];
  }
  if (focusId === 'sheet') {
    return [
      ...chrome('Шторка'),
      'Показать шапку шторки',
      AIRBAR_OPEN_QUESTION,
      ...(sheetOpen ? ['Шторка', 'Частная шапка', 'Дебетовая карта', 'К зачислению', '320 ₽'] : []),
    ];
  }
  return [...chrome('Карта'), ...COVER_FULL_LINES];
};

/**
 * Visible sheets-variant texts for the home screen or an open sheet.
 */
export const getSheetsContentLines = (
  sheet: 'pay' | 'card' | 'promo' | 'about' | null,
  promoOn: boolean,
): readonly string[] => {
  const home = [
    'Главная',
    'Детали в шторке',
    ...COVER_COMPACT_LINES,
    ...ACCOUNT_HOME_LINES,
    'Оплатить',
    'Карта',
    'Кэшбэк',
    'О kit',
  ];
  if (sheet === 'pay') {
    return [
      ...home,
      'Платёж',
      'Откуда и куда',
      'Откуда списать',
      ...ACCOUNT_OPTION_LINES,
      BANK_FIELD_LABEL,
    ];
  }
  if (sheet === 'card') {
    return [...home, 'Карта', 'Рубашка продукта'];
  }
  if (sheet === 'promo') {
    return [...home, 'Кэшбэк', ...promoLines(promoOn)];
  }
  if (sheet === 'about') {
    return [...home, 'Открытый вопрос', AIRBAR_OPEN_QUESTION];
  }
  return home;
};

/**
 * Visible wizard texts for the current step and receipt sheet.
 */
export const getStepsContentLines = (
  step: 0 | 1 | 2,
  promoOn: boolean,
  sheetOpen: boolean,
): readonly string[] => {
  if (step === 1) {
    return [
      'Платёж',
      'Шаг 2 из 3',
      'Откуда списать',
      ...ACCOUNT_OPTION_LINES,
      BANK_FIELD_LABEL,
      'Проверить перевод',
    ];
  }
  if (step === 2) {
    return [
      'Готово',
      'Шаг 3 из 3',
      'Текущий счёт',
      'Списание',
      '1 500 ₽',
      'Открыть квитанцию',
      AIRBAR_OPEN_QUESTION,
      'На главную',
      ...(sheetOpen
        ? ['Квитанция', 'Перевод подготовлен', 'Дебетовая карта', 'Получатель', '320 ₽']
        : []),
    ];
  }
  return [
    'Продукт',
    'Шаг 1 из 3',
    ...COVER_COMPACT_LINES,
    ...ACCOUNT_HOME_LINES,
    ...promoLines(promoOn),
    'Перейти к платежу',
  ];
};
