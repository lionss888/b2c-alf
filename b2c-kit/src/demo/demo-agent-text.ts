export const STUDIO_IDS = [
  'header',
  'account',
  'select',
  'cover',
  'image',
  'bank',
  'promo',
  'sheet',
] as const;

export type StudioId = (typeof STUDIO_IDS)[number];

export const COMPOSITION_IDS = [...STUDIO_IDS, 'tabbar'] as const;

export type CompositionId = (typeof COMPOSITION_IDS)[number];

export type StudioAgentItem = {
  id: StudioId;
  label: string;
  hint: string;
};

export type CompositionItem = {
  id: CompositionId;
  label: string;
  hint: string;
};

export const COMPOSITION_META: Record<CompositionId, CompositionItem> = {
  header: { id: 'header', label: 'Шапка экрана', hint: 'ScreenHeader' },
  account: { id: 'account', label: 'Карточка счёта', hint: 'AccountCell' },
  select: { id: 'select', label: 'Выбор счёта', hint: 'AccountSelectField' },
  cover: { id: 'cover', label: 'Обложка продукта', hint: 'ProductCoverCard' },
  image: { id: 'image', label: 'Рубашка карты', hint: 'CardImageCover' },
  bank: { id: 'bank', label: 'Ввод карты', hint: 'BankCardField' },
  promo: { id: 'promo', label: 'Промо-блок', hint: 'PromoBlock' },
  sheet: { id: 'sheet', label: 'Шапка шторки', hint: 'SheetHeader' },
  tabbar: { id: 'tabbar', label: 'Нижняя навигация', hint: 'ChannelTabBar' },
};

/**
 * Channel contract that an agent can paste into chat or an IDE document.
 */
export const CHANNEL_AGENT_TEXT = `B2C kit рядом с Core, не вместо Core.

Pin:
- @alfalab/core-components@50.48.0
- @alfalab/core-components-themes@15.2.2
- @alfalab/core-components-vars@11.6.1

Тема страницы: click
Палитра: bluetint

CSS:
@import '@alfalab/core-components-vars/bundle/click.css';
@import '@alfalab/core-components-themes/click.css';

Импорт:
import {
  ScreenHeader,
  ScreenIntro,
  SheetHeader,
  ChannelTabBar,
  AccountSelectField,
  ProductCoverCard,
  CardImageCover,
  BankCardField,
  AccountCell,
  PromoBlock,
} from '@local/b2c-kit';

Маршрут отличия:
- цвет / радиус / шрифт / плотность → тема click
- сценарий / композиция / оболочка → B2C kit
- поведение контрола для всех каналов → RFC Core
- временный обход → обёртка kit с датой возврата

Запрещено:
- копировать исходники Core
- создавать второй Button, NavigationBar, AccountSelect
- ставить CDNIcon
- latest и ^ на pin канала
- объявлять airbar готовым: пакета airbar нет, tab-bar-island не доказан как airbar

Приёмка правки kit: npm run gate.

Props контрола Core брать только из skill/MCP Core или из типов установленного пакета. Если API нельзя проверить — не выдумывать.`;

const STUDIO_AGENT_TEXT: Record<StudioId, string> = {
  header: `ScreenHeader
Слой: B2C kit
Внутри: Core NavigationBar
Не копировать NavigationBar.

import { ScreenHeader } from '@local/b2c-kit';

<ScreenHeader title="Композиции" subtitle="B2C kit" />

Props:
- title: string
- subtitle?: string
- onBack?: () => void
- rightAddons?: ReactNode
- dataTestId?: string`,
  account: `AccountCell
Слой: B2C kit
Внутри: Core PureCell + Amount
Не копировать PureCell и Amount.

import { AccountCell } from '@local/b2c-kit';

<AccountCell title="Текущий счёт" subtitle="Основной" amountMinor={150000} />

Props:
- title: string
- subtitle?: string
- amountMinor: number
- currency?: 'RUB' | 'USD' | 'EUR'
- dataTestId?: string`,
  select: `AccountSelectField
Слой: B2C kit
Внутри: Core AccountSelect
Не копировать AccountSelect.

import { AccountSelectField } from '@local/b2c-kit';

<AccountSelectField
  options={options}
  selected={selected}
  onChange={setSelected}
/>

Props:
- options: AccountSelectOption[]
- selected: string | null
- onChange: (selected: string | null) => void
- label?: string
- dataTestId?: string

Тип options брать из '@alfalab/core-components/account-select'.`,
  cover: `ProductCoverCard
Слой: B2C kit
Внутри: Core ProductCover.Single
Не копировать ProductCover.

import { ProductCoverCard } from '@local/b2c-kit';

<ProductCoverCard
  size={164}
  cardholderName="IVAN IVANOV"
  cardNumber={1234000000001234}
  imageSrc={coverSrc}
/>

Props:
- cardholderName: string
- cardNumber: number
- imageSrc: string
- size?: 16 | 32 | 40 | 48 | 96 | 128 | 164
- dataTestId?: string`,
  image: `CardImageCover
Слой: B2C kit
Внутри: Core CardImage
Не копировать CardImage.
CDNIcon не использовать.

import { CardImageCover } from '@local/b2c-kit';

<CardImageCover width={240} />

Props:
- cardId?: string
- width?: number
- dataTestId?: string`,
  bank: `BankCardField
Слой: B2C kit
Внутри: Core BankCard
Не копировать BankCard.

import { BankCardField } from '@local/b2c-kit';

<BankCardField value={cardValue} onChange={setCardValue} />

Props:
- value: string
- onChange: (value: string) => void
- dataTestId?: string`,
  promo: `PromoBlock
Слой: B2C kit
Внутри: Core Typography + Button
Не копировать Button.
haptic не является Promo.

import { PromoBlock } from '@local/b2c-kit';

<PromoBlock
  title="Кэшбэк"
  description="Вернём часть трат по карте"
  actionLabel="Подключить"
  onAction={handlePromo}
/>

Props:
- title: string
- description: string
- actionLabel: string
- onAction: () => void
- dataTestId?: string`,
  sheet: `SheetHeader
Слой: B2C kit
Внутри: Core NavigationBarPrivate
Не копировать NavigationBarPrivate.
Шторку открывать через Core BottomSheet.

import { SheetHeader } from '@local/b2c-kit';

<SheetHeader title="Шторка" subtitle="Частная шапка" onClose={handleClose} />

Props:
- title: ReactNode
- subtitle?: ReactNode
- onBack?: () => void
- onClose?: () => void
- dataTestId?: string`,
};

/**
 * Returns paste-ready agent text for the selected studio composition.
 */
export const getStudioAgentText = (studioId: StudioId): string => STUDIO_AGENT_TEXT[studioId];

export type ChannelAgentView = {
  title: string;
  purpose: string;
  facts: readonly string[];
};

export type StudioAgentView = {
  purpose: string;
  inner: string;
  example: string;
  fields: readonly string[];
};

/**
 * Human-readable channel facts shown next to the phone.
 */
export const CHANNEL_AGENT_VIEW: ChannelAgentView = {
  title: 'Правила канала',
  purpose: 'Нужны агенту на любом экране: какой pin держать и куда класть отличие.',
  facts: [
    'Pin: Core 50.48.0, themes 15.2.2, vars 11.6.1',
    'Тема страницы click, палитра bluetint',
    'Цвет, радиус и плотность — тема click',
    'Сценарий и оболочка — B2C kit',
    'Общее поведение контрола — заявка в Core',
    'CDNIcon на экран не ставим',
  ],
};

const STUDIO_AGENT_VIEW: Record<StudioId, StudioAgentView> = {
  header: {
    purpose: 'Шапка уже стоит сверху телефона. Агенту нужен вызов ScreenHeader.',
    inner: 'Внутри Core NavigationBar. Сам NavigationBar копировать не надо.',
    example: '<ScreenHeader title="Композиции" subtitle="B2C kit" />',
    fields: ['title', 'subtitle', 'onBack', 'rightAddons'],
  },
  account: {
    purpose: 'Этот блок сейчас в телефоне. Агенту нужен вызов AccountCell.',
    inner: 'Внутри Core PureCell и Amount. Их исходники копировать не надо.',
    example: '<AccountCell title="Текущий счёт" subtitle="Основной" amountMinor={150000} />',
    fields: ['title', 'subtitle', 'amountMinor', 'currency'],
  },
  select: {
    purpose: 'Этот блок сейчас в телефоне. Агенту нужен вызов AccountSelectField.',
    inner: 'Внутри Core AccountSelect. Сам AccountSelect копировать не надо.',
    example: '<AccountSelectField options={options} selected={selected} onChange={setSelected} />',
    fields: ['options', 'selected', 'onChange', 'label'],
  },
  cover: {
    purpose: 'Этот блок сейчас в телефоне. Агенту нужен вызов ProductCoverCard.',
    inner: 'Внутри Core ProductCover.Single. Сам ProductCover копировать не надо.',
    example:
      '<ProductCoverCard size={164} cardholderName="IVAN IVANOV" cardNumber={1234000000001234} imageSrc={coverSrc} />',
    fields: ['cardholderName', 'cardNumber', 'imageSrc', 'size'],
  },
  image: {
    purpose: 'Этот блок сейчас в телефоне. Агенту нужен вызов CardImageCover.',
    inner: 'Внутри Core CardImage. CDNIcon не использовать.',
    example: '<CardImageCover width={240} />',
    fields: ['cardId', 'width'],
  },
  bank: {
    purpose: 'Этот блок сейчас в телефоне. Агенту нужен вызов BankCardField.',
    inner: 'Внутри Core BankCard. Сам BankCard копировать не надо.',
    example: '<BankCardField value={cardValue} onChange={setCardValue} />',
    fields: ['value', 'onChange'],
  },
  promo: {
    purpose: 'Этот блок сейчас в телефоне. Агенту нужен вызов PromoBlock.',
    inner: 'Внутри Core Typography и Button. haptic — не Promo.',
    example:
      '<PromoBlock title="Кэшбэк" description="Вернём часть трат по карте" actionLabel="Подключить" onAction={handlePromo} />',
    fields: ['title', 'description', 'actionLabel', 'onAction'],
  },
  sheet: {
    purpose: 'Шапка шторки. Саму шторку открывает Core BottomSheet.',
    inner: 'Внутри Core NavigationBarPrivate. Его копировать не надо.',
    example: '<SheetHeader title="Шторка" subtitle="Частная шапка" onClose={handleClose} />',
    fields: ['title', 'subtitle', 'onBack', 'onClose'],
  },
};

/**
 * Returns the human-readable studio card for the selected composition.
 */
export const getStudioAgentView = (studioId: StudioId): StudioAgentView => STUDIO_AGENT_VIEW[studioId];

const TABBAR_AGENT_TEXT = `ChannelTabBar
Слой: B2C kit
Внутри: Core TabBar
Не копировать TabBar.

import { ChannelTabBar } from '@local/b2c-kit';

<ChannelTabBar items={items} selectedId={tabId} onChange={setTabId} />

Props:
- items: ChannelTabItem[]
- selectedId: string
- onChange: (id: string) => void
- dataTestId?: string`;

const TABBAR_AGENT_VIEW: StudioAgentView = {
  purpose: 'Нижние вкладки этого экрана. Агенту нужен вызов ChannelTabBar.',
  inner: 'Внутри Core TabBar. Сам TabBar копировать не надо.',
  example: '<ChannelTabBar items={items} selectedId={tabId} onChange={setTabId} />',
  fields: ['items', 'selectedId', 'onChange'],
};

/**
 * Returns paste-ready text for any demo composition, including the tab bar.
 */
export const getCompositionAgentText = (compositionId: CompositionId): string => {
  if (compositionId === 'tabbar') {
    return TABBAR_AGENT_TEXT;
  }
  return STUDIO_AGENT_TEXT[compositionId];
};

/**
 * Returns the human-readable card for any demo composition.
 */
export const getCompositionAgentView = (compositionId: CompositionId): StudioAgentView => {
  if (compositionId === 'tabbar') {
    return TABBAR_AGENT_VIEW;
  }
  return STUDIO_AGENT_VIEW[compositionId];
};

/**
 * Joins paste-ready texts for every composition currently on screen.
 */
export const getScreenAgentText = (compositionIds: readonly CompositionId[]): string =>
  compositionIds.map((compositionId) => getCompositionAgentText(compositionId)).join('\n\n');
