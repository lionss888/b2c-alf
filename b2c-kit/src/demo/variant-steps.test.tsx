import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { VariantSteps } from './variant-steps';

describe('VariantSteps', () => {
  it('walks the three wizard steps, receipt sheet, and back navigation', async () => {
    render(<VariantSteps />);
    await userEvent.click(screen.getByRole('button', { name: 'Подключить' }));
    expect(screen.getByText('Промо подключено')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Перейти к платежу' }));
    expect(screen.getByText('Шаг 2 из 3')).toBeInTheDocument();
    await userEvent.click(screen.getByText('Текущий счёт'));
    await userEvent.click(screen.getByText('Дебетовая карта'));
    await userEvent.type(screen.getByRole('textbox'), '4');
    await userEvent.click(screen.getByRole('button', { name: 'Назад' }));
    expect(screen.getByText('Шаг 1 из 3')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Перейти к платежу' }));
    await userEvent.click(screen.getByRole('button', { name: 'Проверить перевод' }));
    expect(screen.getByText('Шаг 3 из 3')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Открыть квитанцию' }));
    expect(screen.getByText('Квитанция')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'закрыть' }));
    await userEvent.click(screen.getByRole('button', { name: 'На главную' }));
    expect(screen.getByText('Шаг 1 из 3')).toBeInTheDocument();
  });
});
