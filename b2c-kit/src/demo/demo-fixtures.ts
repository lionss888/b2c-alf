export const COVER_SRC =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" rx="20" fill="#1B1F3B"/><rect x="24" y="28" width="44" height="32" rx="6" fill="#D4B46A"/><circle cx="248" cy="148" r="22" fill="#EF3124"/><circle cx="276" cy="148" r="22" fill="#FF6B4A" fill-opacity="0.85"/></svg>',
  );

export const ACCOUNT_OPTIONS = [
  { id: 'acc-1', type: 'account' as const, text: 'Текущий счёт', amount: 150000 },
  { id: 'card-1', type: 'card' as const, text: 'Дебетовая карта', amount: 32000 },
];

export const VARIANT_IDS = ['studio', 'retail', 'focus', 'sheets', 'steps'] as const;

export type VariantId = (typeof VARIANT_IDS)[number];

export type VariantMeta = {
  id: VariantId;
  title: string;
  summary: string;
};

export const VARIANTS: VariantMeta[] = [
  {
    id: 'studio',
    title: 'Студия превью',
    summary: 'Слева список, в центре телефон, справа правила канала и блок с экрана.',
  },
  {
    id: 'retail',
    title: 'Розничный телефон',
    summary: 'Три вкладки, как в приложении. Справа правила канала и блоки экрана.',
  },
  {
    id: 'focus',
    title: 'Один блок за раз',
    summary: 'Сверху выбор композиции. Справа правила канала и выбранный блок.',
  },
  {
    id: 'sheets',
    title: 'Главная и шторки',
    summary: 'Короткий главный экран. Справа правила канала и блоки экрана.',
  },
  {
    id: 'steps',
    title: 'Сценарий шагами',
    summary: 'Один шаг на экран. Справа правила канала и блоки этого шага.',
  },
];
