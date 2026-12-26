import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { assertCoreImport } from '../test/assert-core-import';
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

  it('consumes AccountCell and CardImageCover down to Core hosts', () => {
    render(
      <ScreenIntro title="Текущий счёт" subtitle="Основной" amountMinor={150000} />,
    );
    expect(document.querySelector('[data-test-id="screen-intro-account"]')).not.toBeNull();
    expect(document.querySelector('[data-test-id="screen-intro-cover"]')).not.toBeNull();
    expect(screen.getByText(/1[\s\u00a0]?500/)).toBeInTheDocument();
    assertCoreImport('src/screen-intro/screen-intro.tsx', '../account-cell/account-cell');
    assertCoreImport('src/screen-intro/screen-intro.tsx', '../card-image-cover/card-image-cover');
    assertCoreImport('src/account-cell/account-cell.tsx', '@alfalab/core-components/pure-cell');
    assertCoreImport('src/account-cell/account-cell.tsx', '@alfalab/core-components/amount');
    assertCoreImport(
      'src/card-image-cover/card-image-cover.tsx',
      '@alfalab/core-components/card-image',
    );
  });
});
