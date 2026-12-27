import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { VariantSheets } from './variant-sheets';

describe('VariantSheets', () => {
  it('opens payment, card, cashback, and about sheets from the home screen', async () => {
    render(<VariantSheets />);
    await userEvent.click(screen.getByRole('button', { name: 'Оплатить' }));
    expect(screen.getAllByText('Откуда списать').length).toBeGreaterThan(0);
    await userEvent.click(screen.getAllByText('Текущий счёт')[1] as HTMLElement);
    await userEvent.click(screen.getByText('Дебетовая карта'));
    await userEvent.type(screen.getByRole('textbox'), '4');
    const selectCloser = document.querySelector(
      '[data-test-id="account-select-field-bottom-sheet-header-closer"]',
    );
    if (selectCloser instanceof HTMLElement) {
      await userEvent.click(selectCloser);
    }
    await userEvent.click(
      document.querySelector('[data-test-id="sheet-header-closer"]') as HTMLElement,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Карта' }));
    expect(document.querySelector('[data-test-id="card-image-cover"]')).not.toBeNull();
    await userEvent.click(
      document.querySelector('[data-test-id="sheet-header-closer"]') as HTMLElement,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Кэшбэк' }));
    await userEvent.click(screen.getByRole('button', { name: 'Подключить' }));
    expect(screen.getByText('Промо подключено')).toBeInTheDocument();
    await userEvent.click(
      document.querySelector('[data-test-id="sheet-header-closer"]') as HTMLElement,
    );
    await userEvent.click(screen.getByRole('button', { name: 'О kit' }));
    expect(screen.getByText(/Airbar остаётся открытым вопросом/)).toBeInTheDocument();
    await userEvent.click(
      document.querySelector('[data-test-id="sheet-header-closer"]') as HTMLElement,
    );
    expect(screen.getByRole('button', { name: 'Оплатить' })).toBeInTheDocument();
  });
});
