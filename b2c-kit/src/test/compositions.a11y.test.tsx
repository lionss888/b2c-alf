import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AccountCell } from '../account-cell/account-cell';
import { AccountSelectField } from '../account-select-field/account-select-field';
import { BankCardField } from '../bank-card-field/bank-card-field';
import { CardImageCover } from '../card-image-cover/card-image-cover';
import { buildCardCoverSrc } from '../channel-theme/b2c-card-colors';
import { ChannelTabBar } from '../channel-tab-bar/channel-tab-bar';
import { ProductCoverCard } from '../product-cover-card/product-cover-card';
import { PromoBlock } from '../promo-block/promo-block';
import { ScreenHeader } from '../screen-header/screen-header';
import { ScreenIntro } from '../screen-intro/screen-intro';
import { SheetHeader } from '../sheet-header/sheet-header';
import { assertNoSeriousAxeViolations } from './assert-no-serious-axe';

const ACCOUNT_OPTIONS = [
  { id: 'acc-1', type: 'account' as const, text: 'Текущий счёт', amount: 150000 },
  { id: 'card-1', type: 'card' as const, text: 'Дебетовая карта', amount: 32000 },
];

describe('kit composition accessibility', () => {
  it('keeps ScreenHeader accessible and names the back button', async () => {
    const { container } = render(<ScreenHeader title="Счета" onBack={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Назад' })).toBeInTheDocument();
    await assertNoSeriousAxeViolations(container);
  });

  it('keeps ScreenIntro accessible', async () => {
    const { container } = render(
      <ScreenIntro title="Текущий счёт" subtitle="Основной" amountMinor={150000} />,
    );
    expect(screen.getByText('Текущий счёт')).toBeInTheDocument();
    await assertNoSeriousAxeViolations(container);
  });

  it('keeps SheetHeader accessible and names closer controls', async () => {
    const { container } = render(
      <SheetHeader title="Перевод" onBack={vi.fn()} onClose={vi.fn()} />,
    );
    expect(screen.getByRole('button', { name: 'назад' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'закрыть' })).toBeInTheDocument();
    await assertNoSeriousAxeViolations(container);
  });

  it('keeps ChannelTabBar accessible and names the tabs', async () => {
    const { container } = render(
      <ChannelTabBar
        items={[
          { id: 'home', label: 'Главная', mark: 'Г' },
          { id: 'pay', label: 'Платежи', mark: 'П' },
        ]}
        selectedId="home"
        onChange={vi.fn()}
      />,
    );
    expect(screen.getByText('Главная')).toBeInTheDocument();
    expect(screen.getByText('Платежи')).toBeInTheDocument();
    await assertNoSeriousAxeViolations(container);
  });

  it('keeps AccountSelectField accessible and names the picker', async () => {
    const { container } = render(
      <AccountSelectField options={ACCOUNT_OPTIONS} selected="acc-1" onChange={vi.fn()} />,
    );
    expect(screen.getAllByText('Счёт или карта').length).toBeGreaterThan(0);
    await assertNoSeriousAxeViolations(container);
  });

  it('keeps ProductCoverCard accessible', async () => {
    const { container } = render(
      <ProductCoverCard
        cardholderName="IVAN IVANOV"
        cardNumber={1234000000001234}
        imageSrc={buildCardCoverSrc()}
      />,
    );
    await assertNoSeriousAxeViolations(container);
  });

  it('keeps CardImageCover accessible', async () => {
    const { container } = render(<CardImageCover />);
    await assertNoSeriousAxeViolations(container);
  });

  it('keeps BankCardField accessible', async () => {
    const { container } = render(<BankCardField value="" onChange={vi.fn()} />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    await assertNoSeriousAxeViolations(container);
  });

  it('keeps AccountCell accessible', async () => {
    const { container } = render(
      <AccountCell title="Текущий счёт" subtitle="Основной" amountMinor={150000} />,
    );
    expect(screen.getByText('Текущий счёт')).toBeInTheDocument();
    await assertNoSeriousAxeViolations(container);
  });

  it('keeps PromoBlock accessible and names the action', async () => {
    const { container } = render(
      <PromoBlock
        title="Кэшбэк"
        description="Вернём часть трат"
        actionLabel="Подключить"
        onAction={vi.fn()}
      />,
    );
    expect(screen.getByRole('button', { name: 'Подключить' })).toBeInTheDocument();
    await assertNoSeriousAxeViolations(container);
  });
});
