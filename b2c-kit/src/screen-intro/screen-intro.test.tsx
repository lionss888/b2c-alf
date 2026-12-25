import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ScreenIntro } from './screen-intro';

describe('ScreenIntro', () => {
  it('renders the default intro account and card cover', () => {
    render(
      <ScreenIntro title="Текущий счёт" subtitle="Основной" amountMinor={150000} />,
    );
    expect(screen.getByText('Текущий счёт')).toBeInTheDocument();
    expect(document.querySelector('[data-test-id="screen-intro-cover"]')).not.toBeNull();
  });

  it('forwards currency and card id into the nested compositions', () => {
    render(
      <ScreenIntro
        title="Валютный счёт"
        amountMinor={32000}
        currency="EUR"
        cardId="RM"
        dataTestId="intro-fx"
      />,
    );
    expect(screen.getByText('Валютный счёт')).toBeInTheDocument();
    expect(document.querySelector('[data-test-id="intro-fx-cover"]')).not.toBeNull();
  });
});

