import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DemoAgentPanel } from './demo-agent-panel';

describe('DemoAgentPanel', () => {
  it('keeps channel, screen, and composition cards together on the desktop stack', () => {
    render(
      <DemoAgentPanel
        screenTitle="Главная"
        compositionIds={['cover', 'account']}
        contentLines={['Главная', 'Текущий счёт']}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Правила канала' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'На экране: Главная' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Обложка продукта' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Карточка счёта' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Скопировать код: Обложка продукта' }),
    ).toBeInTheDocument();
  });

  it('opens one copy card at a time on the phone and returns to the list', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    const { rerender } = render(
      <DemoAgentPanel
        focused
        screenTitle="Главная"
        compositionIds={['cover', 'account']}
        contentLines={['Главная', 'Текущий счёт']}
      />,
    );
    expect(
      screen.getByText('Выберите одну карточку. Код и тексты копируются отдельно.'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Правила канала' })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Правила канала' }));
    expect(screen.getByRole('heading', { name: 'Правила канала' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Скопировать код: Правила канала' }));
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining('@alfalab/core-components@50.48.0'),
    );
    await userEvent.click(screen.getByRole('button', { name: 'К списку' }));
    await userEvent.click(screen.getByRole('button', { name: 'Карточка счёта' }));
    expect(screen.getByRole('heading', { name: 'Карточка счёта' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Скопировать код: Карточка счёта' }));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('amountMinor={150000}'));
    rerender(
      <DemoAgentPanel
        focused
        screenTitle="Обложка продукта"
        compositionIds={['cover']}
        contentLines={['Обложка продукта']}
      />,
    );
    expect(screen.getByRole('button', { name: 'Обложка продукта' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Карточка счёта' })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Обложка продукта' }));
    expect(screen.getByRole('heading', { name: 'Обложка продукта' })).toBeInTheDocument();
    expect(
      screen.getByText('Этот блок сейчас в телефоне. Для вёрстки: вызов ProductCoverCard.'),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'На экране: Обложка продукта' }),
    ).not.toBeInTheDocument();
  });
});
