import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { assertCoreImport } from '../test/assert-core-import';
import { PromoBlock } from './promo-block';

describe('PromoBlock', () => {
  it('renders promo copy and fires the Core button', async () => {
    const handleAction = vi.fn();
    render(
      <PromoBlock
        title="Кэшбэк"
        description="Вернём часть трат"
        actionLabel="Подключить"
        onAction={handleAction}
      />,
    );
    expect(screen.getByText('Кэшбэк')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Подключить' }));
    expect(handleAction).toHaveBeenCalledTimes(1);
  });

  it('uses a custom test id on the promo action', () => {
    render(
      <PromoBlock
        title="Кэшбэк"
        description="Вернём часть трат"
        actionLabel="Подключить"
        onAction={vi.fn()}
        dataTestId="promo-custom"
      />,
    );
    expect(document.querySelector('[data-test-id="promo-custom"]')).not.toBeNull();
    expect(document.querySelector('[data-test-id="promo-custom-action"]')).not.toBeNull();
  });


  it('consumes Core Button and Typography instead of haptic Promo', () => {
    assertCoreImport('src/promo-block/promo-block.tsx', '@alfalab/core-components/button');
    assertCoreImport('src/promo-block/promo-block.tsx', '@alfalab/core-components/typography');
  });
});
