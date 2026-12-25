import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { assertCoreImport } from '../test/assert-core-import';
import { SheetHeader } from './sheet-header';

describe('SheetHeader', () => {
  it('renders the private Core header title', () => {
    render(<SheetHeader title="Перевод" subtitle="Шторка" />);
    expect(screen.getByText('Перевод')).toBeInTheDocument();
  });

  it('calls onBack and onClose from the private header controls', async () => {
    const handleBack = vi.fn();
    const handleClose = vi.fn();
    render(
      <SheetHeader title="Перевод" onBack={handleBack} onClose={handleClose} />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'назад' }));
    await userEvent.click(screen.getByRole('button', { name: 'закрыть' }));
    expect(handleBack).toHaveBeenCalledTimes(1);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('consumes Core NavigationBarPrivate instead of copying it', () => {
    assertCoreImport(
      'src/sheet-header/sheet-header.tsx',
      '@alfalab/core-components/navigation-bar-private',
    );
  });
});
