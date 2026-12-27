import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DESKTOP_VIEWPORT, PHONE_VIEWPORT, setTestViewport } from '../test/viewport';
import { DemoApp } from './demo-app';

describe('DemoApp', () => {
  beforeEach(() => {
    setTestViewport(DESKTOP_VIEWPORT);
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

  it('copies labeled channel and screen payloads for code and texts', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    render(<DemoApp />);
    expect(screen.getByRole('heading', { name: 'Правила канала' })).toBeInTheDocument();
    expect(
      screen.getByText('Для вёрстки любого экрана: pin Core, тема click и импорты kit.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Скопируйте код для вёрстки или тексты экрана.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Обложка продукта' })).toBeInTheDocument();
    const channelCode = screen.getByRole('button', { name: 'Скопировать код: Правила канала' });
    const channelContent = screen.getByRole('button', {
      name: 'Скопировать тексты: Правила канала',
    });
    const compositionCode = screen.getByRole('button', {
      name: 'Скопировать код: Обложка продукта',
    });
    expect(channelCode).toHaveTextContent('Скопировать код');
    expect(channelContent).toHaveTextContent('Скопировать тексты');
    expect(compositionCode.querySelector('svg')).not.toBeNull();
    await userEvent.click(channelCode);
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining('@alfalab/core-components@50.48.0'),
    );
    expect(writeText.mock.calls[0]?.[0]).not.toContain('npm run gate');
    expect(writeText.mock.calls[0]?.[0]).not.toContain('Маршрут отличия');
    await userEvent.click(channelContent);
    expect(writeText.mock.calls[1]?.[0]).toContain('click');
    expect(writeText.mock.calls[1]?.[0]).toContain('bluetint');
    await userEvent.click(screen.getByRole('button', { name: 'Карточка счёта AccountCell' }));
    expect(screen.getByRole('heading', { name: 'Карточка счёта' })).toBeInTheDocument();
    expect(
      screen.getByText('Этот блок сейчас в телефоне. Для вёрстки: вызов AccountCell.'),
    ).toBeInTheDocument();
    const accountCode = screen.getByRole('button', { name: 'Скопировать код: Карточка счёта' });
    await userEvent.click(accountCode);
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('amountMinor={150000}'));
    expect(writeText.mock.calls[2]?.[0]).not.toContain('Слой:');
    expect(writeText.mock.calls[2]?.[0]).not.toContain('Не копировать');
    await userEvent.click(
      screen.getByRole('button', { name: 'Скопировать тексты: Карточка счёта' }),
    );
    expect(writeText.mock.calls[3]?.[0]).toContain('Текущий счёт');
    expect(writeText.mock.calls[3]?.[0]).toContain('Основной');
    expect(writeText.mock.calls[3]?.[0]).toContain('1 500 ₽');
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
    await userEvent.click(screen.getByRole('button', { name: 'Скопировать код: Главная' }));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('ProductCoverCard'));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('ChannelTabBar'));
    expect(writeText.mock.calls[0]?.[0]).not.toContain('Слой:');
    expect(writeText.mock.calls[0]?.[0]).not.toContain('Не копировать');
    await userEvent.click(screen.getByRole('button', { name: 'Скопировать тексты: Главная' }));
    expect(writeText.mock.calls[1]?.[0]).toContain('Кэшбэк');
    expect(writeText.mock.calls[1]?.[0]).toContain('Платежи');
  });

  it('copies applied product-screen data without process notes', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    window.history.replaceState(null, '', '/?variant=steps');
    render(<DemoApp />);
    expect(screen.getByRole('heading', { name: 'На экране: Продукт' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Скопировать код: Продукт' }));
    expect(writeText.mock.calls[0]?.[0]).toContain('ProductCoverCard');
    expect(writeText.mock.calls[0]?.[0]).toContain('AccountCell');
    expect(writeText.mock.calls[0]?.[0]).toContain('PromoBlock');
    expect(writeText.mock.calls[0]?.[0]).not.toContain('Слой:');
    expect(writeText.mock.calls[0]?.[0]).not.toContain('Не копировать');
    expect(writeText.mock.calls[0]?.[0]).not.toContain('Агенту');
    await userEvent.click(screen.getByRole('button', { name: 'Перейти к платежу' }));
    expect(screen.getByRole('heading', { name: 'На экране: Платёж' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Скопировать тексты: Платёж' }));
    expect(writeText.mock.calls[1]?.[0]).toContain('Шаг 2 из 3');
    expect(writeText.mock.calls[1]?.[0]).toContain('Откуда списать');
    expect(writeText.mock.calls[1]?.[0]).toContain('Номер карты или счёта');
    expect(writeText.mock.calls[1]?.[0]).toContain('Проверить перевод');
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

  it('keeps copy cards from shrinking so the side panel can scroll', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/demo/demo.css'), 'utf8');
    expect(css).toContain(
      '.studio-agent-lead,\n.studio-copy-back,\n.studio-copy-list,\n.studio-agent-card {\n  flex-shrink: 0;\n}',
    );
    expect(css).toContain('.studio-agent {\n  display: flex;');
    expect(css).toMatch(/\.studio-agent \{[^}]*overflow: auto;/s);
  });

  it('keeps copy data off the phone canvas and serves it as a separate pane', async () => {
    setTestViewport(PHONE_VIEWPORT);
    window.history.replaceState(null, '', '/?variant=retail');
    render(<DemoApp />);
    expect(screen.getByRole('tab', { name: 'Экран' })).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByText('Сначала экран. Код и тексты для копирования открываются отдельно.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Подключить' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Правила канала' })).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Скопировать код: Правила канала' }),
    ).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('tab', { name: 'Копирование' }));
    expect(screen.getByRole('tab', { name: 'Копирование' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.queryByRole('button', { name: 'Подключить' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Правила канала' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'На экране: Главная' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Обложка продукта' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Нижняя навигация' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Правила канала' })).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Скопировать код: Главная' }),
    ).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'На экране: Главная' }));
    expect(screen.getByRole('heading', { name: 'На экране: Главная' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Скопировать код: Главная' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Правила канала' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Обложка продукта' })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'К списку' }));
    await userEvent.click(screen.getByRole('button', { name: 'Обложка продукта' }));
    expect(screen.getByRole('heading', { name: 'Обложка продукта' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Скопировать код: Обложка продукта' }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'На экране: Главная' })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('tab', { name: 'Экран' }));
    expect(screen.getByRole('button', { name: 'Подключить' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Правила канала' })).not.toBeInTheDocument();
  });

  it('returns to the desktop split when the viewport leaves the phone width', async () => {
    setTestViewport(PHONE_VIEWPORT);
    render(<DemoApp />);
    expect(screen.getByRole('tab', { name: 'Копирование' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Правила канала' })).not.toBeInTheDocument();
    act(() => {
      setTestViewport(DESKTOP_VIEWPORT);
    });
    await waitFor(() => {
      expect(screen.queryByRole('tab', { name: 'Копирование' })).not.toBeInTheDocument();
    });
    expect(screen.getByRole('heading', { name: 'Правила канала' })).toBeInTheDocument();
    expect(screen.getByText('Композиции')).toBeInTheDocument();
  });
});
