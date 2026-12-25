import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { VariantStudio } from './variant-studio';

describe('VariantStudio', () => {
  it('switches every studio composition and closes the sheet preview', async () => {
    render(<VariantStudio />);
    await userEvent.click(screen.getByRole('button', { name: /Шапка экрана/ }));
    expect(screen.getByText('Шапка уже стоит сверху этого телефона.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Карточка счёта/ }));
    expect(screen.getByText('Текущий счёт')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Выбор счёта/ }));
    await userEvent.click(screen.getByText('Текущий счёт'));
    await userEvent.click(screen.getByText('Дебетовая карта'));
    await userEvent.click(screen.getByRole('button', { name: /Рубашка карты/ }));
    expect(document.querySelector('[data-test-id="card-image-cover"]')).not.toBeNull();
    await userEvent.click(screen.getByRole('button', { name: /Ввод карты/ }));
    await userEvent.type(screen.getByRole('textbox'), '4');
    await userEvent.click(screen.getByRole('button', { name: /Промо-блок/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Подключить' }));
    expect(screen.getByText('Промо подключено')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Шапка шторки/ }));
    expect(screen.getByText('Шторка открывается поверх телефона.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'закрыть' }));
    await userEvent.click(screen.getByRole('button', { name: /Обложка продукта/ }));
    expect(document.querySelector('[data-test-id="product-cover-card"]')).not.toBeNull();
  });
});
