import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { VariantRetail } from './variant-retail';

describe('VariantRetail', () => {
  it('walks home, payment, catalog, promo, and the transfer sheet', async () => {
    render(<VariantRetail />);
    await userEvent.click(screen.getByRole('button', { name: 'Подключить' }));
    expect(screen.getByText('Промо подключено')).toBeInTheDocument();
    await userEvent.click(screen.getByText('Платежи'));
    expect(screen.getAllByText('Откуда списать').length).toBeGreaterThan(0);
    await userEvent.click(screen.getByText('Текущий счёт'));
    await userEvent.click(screen.getByText('Дебетовая карта'));
    await userEvent.type(screen.getByRole('textbox'), '4');
    await userEvent.click(screen.getByText('Ещё'));
    expect(screen.getByText('Рубашка карты')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Открыть шторку перевода' }));
    expect(screen.getAllByText('Куда зачислить').length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole('button', { name: 'закрыть' }));
    await userEvent.click(screen.getByText('Главная'));
    expect(screen.getByText('Текущий счёт')).toBeInTheDocument();
  });
});
