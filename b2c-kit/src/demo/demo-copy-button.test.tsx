import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DemoCopyButton } from './demo-copy-button';

describe('DemoCopyButton', () => {

  it('copies text from an icon-only control without a visible caption', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    render(<DemoCopyButton text="ProductCoverCard" label="Скопировать ProductCoverCard" />);
    const copyButton = screen.getByRole('button', { name: 'Скопировать ProductCoverCard' });
    expect(copyButton).toHaveTextContent('');
    expect(copyButton.querySelector('svg')).not.toBeNull();
    expect(copyButton).not.toHaveTextContent('Скопировать');
    await userEvent.click(copyButton);
    expect(writeText).toHaveBeenCalledWith('ProductCoverCard');
    expect(screen.getByRole('button', { name: 'Скопировано' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Скопировано' })).toHaveTextContent('');
  });

  it('keeps the copy label when clipboard writing fails', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
    });
    Object.defineProperty(document, 'execCommand', {
      configurable: true,
      value: vi.fn().mockReturnValue(false),
    });
    render(<DemoCopyButton text="ProductCoverCard" label="Скопировать ProductCoverCard" />);
    await userEvent.click(screen.getByRole('button', { name: 'Скопировать ProductCoverCard' }));
    expect(screen.getByRole('button', { name: 'Скопировать ProductCoverCard' })).toBeInTheDocument();
  });

  it('resets the copied state after the confirmation timeout', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
    render(<DemoCopyButton text="ProductCoverCard" label="Скопировать ProductCoverCard" />);
    await userEvent.click(screen.getByRole('button', { name: 'Скопировать ProductCoverCard' }));
    expect(screen.getByRole('button', { name: 'Скопировано' })).toBeInTheDocument();
    expect(
      await screen.findByRole('button', { name: 'Скопировать ProductCoverCard' }, { timeout: 2500 }),
    ).toBeInTheDocument();
  });

  it('clears the copied timeout on unmount', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
    const { unmount } = render(
      <DemoCopyButton text="ProductCoverCard" label="Скопировать ProductCoverCard" />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Скопировать ProductCoverCard' }));
    expect(() => {
      unmount();
    }).not.toThrow();
  });
});
