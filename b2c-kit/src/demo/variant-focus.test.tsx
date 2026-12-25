import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { VariantFocus } from './variant-focus';

describe('VariantFocus', () => {
  it('shows one composition at a time and opens the sheet specimen', async () => {
    render(<VariantFocus />);
    await userEvent.click(screen.getByRole('button', { name: 'Счёт' }));
    expect(screen.getByText('Текущий счёт')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Платёж' }));
    await userEvent.click(screen.getByText('Текущий счёт'));
    await userEvent.click(screen.getByText('Дебетовая карта'));
    await userEvent.type(screen.getByRole('textbox'), '4');
    await userEvent.click(screen.getByRole('button', { name: 'Промо' }));
    await userEvent.click(screen.getByRole('button', { name: 'Подключить' }));
    expect(screen.getByText('Промо подключено')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Шторка' }));
    await userEvent.click(screen.getByRole('button', { name: 'Показать шапку шторки' }));
    expect(screen.getByText('Дебетовая карта')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'закрыть' }));
    await userEvent.click(screen.getByRole('button', { name: 'Карта' }));
    expect(document.querySelector('[data-test-id="product-cover-card"]')).not.toBeNull();
  });
});
