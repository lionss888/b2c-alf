import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { assertCoreImport } from '../test/assert-core-import';
import { ScreenHeader } from './screen-header';

describe('ScreenHeader', () => {
  it('renders the Core navigation bar title', () => {
    render(<ScreenHeader title="Счета" />);
    expect(screen.getByText('Счета')).toBeInTheDocument();
  });

  it('calls onBack from the left slot', async () => {
    const handleBack = vi.fn();
    render(<ScreenHeader title="Счета" onBack={handleBack} />);
    await userEvent.click(screen.getByLabelText('Назад'));
    expect(handleBack).toHaveBeenCalledTimes(1);
  });

  it('renders subtitle and right addons without a back button', () => {
    render(
      <ScreenHeader
        title="Счета"
        subtitle="Розница"
        rightAddons={<button type="button">Ещё</button>}
      />,
    );
    expect(screen.getByText('Розница')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ещё' })).toBeInTheDocument();
    expect(screen.queryByLabelText('Назад')).not.toBeInTheDocument();
  });

  it('consumes Core NavigationBar instead of copying it', () => {
    assertCoreImport(
      'src/screen-header/screen-header.tsx',
      '@alfalab/core-components/navigation-bar',
    );
  });
});
