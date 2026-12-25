import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DemoApp } from './demo-app';

describe('DemoApp', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
  });

  it('switches the five kit demo layouts from the gallery tabs', async () => {
    render(<DemoApp />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs[0]).toHaveAccessibleName('Студия превью');
    expect(
      screen.getByRole('heading', { name: 'демонстрационная версия B2C Kit for Core.' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Композиции')).toBeInTheDocument();
    expect(tabs[0]?.querySelector('svg')).not.toBeNull();
    expect(screen.getByRole('heading', { name: 'Правила канала' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Обложка продукта' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('tab', { name: 'Розничный телефон' }));
    expect(
      screen.getByRole('heading', { name: 'демонстрационная версия B2C Kit for Core.' }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Главная').length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: 'Правила канала' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'На экране: Главная' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Нижняя навигация' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('tab', { name: 'Один блок за раз' }));
    expect(
      screen.getByRole('heading', { name: 'демонстрационная версия B2C Kit for Core.' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Правила канала' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'На экране: Карта' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('tab', { name: 'Главная и шторки' }));
    expect(screen.getByRole('button', { name: 'Оплатить' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Правила канала' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'На экране: Главная' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('tab', { name: 'Сценарий шагами' }));
    expect(screen.getByRole('button', { name: 'Перейти к платежу' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Правила канала' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'На экране: Продукт' })).toBeInTheDocument();
  });

  it('copies studio agent text from icon-only buttons without a visible caption', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    render(<DemoApp />);
    expect(screen.getByRole('heading', { name: 'Правила канала' })).toBeInTheDocument();
    expect(
      screen.getByText('Нужны агенту на любом экране: какой pin держать и куда класть отличие.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Обложка продукта' })).toBeInTheDocument();
    const channelCopy = screen.getByRole('button', { name: 'Скопировать правила канала' });
    const compositionCopy = screen.getByRole('button', { name: 'Скопировать: Обложка продукта' });
    expect(channelCopy).toHaveTextContent('');
    expect(compositionCopy).toHaveTextContent('');
    expect(channelCopy.querySelector('svg')).not.toBeNull();
    expect(compositionCopy.querySelector('svg')).not.toBeNull();
    expect(screen.queryByText('Скопировать')).not.toBeInTheDocument();
    await userEvent.click(channelCopy);
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining('@alfalab/core-components@50.48.0'),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Карточка счёта AccountCell' }));
    expect(screen.getByRole('heading', { name: 'Карточка счёта' })).toBeInTheDocument();
    expect(screen.getByText('Этот блок сейчас в телефоне. Агенту нужен вызов AccountCell.')).toBeInTheDocument();
    const accountCopy = screen.getByRole('button', { name: 'Скопировать: Карточка счёта' });
    expect(accountCopy).toHaveTextContent('');
    await userEvent.click(accountCopy);
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('amountMinor={150000}'));
  });

  it('keeps both work blocks on the retail tab and copies the visible screen', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    window.history.replaceState(null, '', '/?variant=retail');
    render(<DemoApp />);
    expect(screen.getByRole('heading', { name: 'Правила канала' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'На экране: Главная' })).toBeInTheDocument();
    const channelCopy = screen.getByRole('button', { name: 'Скопировать правила канала' });
    const screenCopy = screen.getByRole('button', { name: 'Скопировать: Главная' });
    expect(channelCopy).toHaveTextContent('');
    expect(screenCopy).toHaveTextContent('');
    await userEvent.click(screenCopy);
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('ProductCoverCard'));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('ChannelTabBar'));
  });

  it('opens a known gallery tab from the query string', () => {
    window.history.replaceState(null, '', '/?variant=focus');
    render(<DemoApp />);
    expect(screen.getByRole('tab', { name: 'Один блок за раз' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('heading', { name: 'На экране: Карта' })).toBeInTheDocument();
  });

  it('falls back to the studio tab when the query variant is unknown', () => {
    window.history.replaceState(null, '', '/?variant=unknown');
    render(<DemoApp />);
    expect(screen.getByRole('tab', { name: 'Студия превью' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('heading', { name: 'Обложка продукта' })).toBeInTheDocument();
  });

  it('writes the selected gallery tab into the address bar', async () => {
    render(<DemoApp />);
    await userEvent.click(screen.getByRole('tab', { name: 'Сценарий шагами' }));
    expect(window.location.search).toContain('variant=steps');
  });

  it('stretches the phone shell to fill its parent instead of a fixed width', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/demo/demo.css'), 'utf8');
    expect(css).toContain('.phone {\n  flex: 1 1 auto;\n  width: 100%;\n  height: 100%;');
    expect(css).not.toContain('max-width: 420px');
    expect(css).not.toContain('width: min(420px, 100%)');
  });
});
