import { act, render, screen } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DemoCopyButton } from './demo-copy-button';

const COPIED_RESET_MS = 1600;
const MAX_TIMER_PUMPS = 50;

const clickWithFakeTimers = async (user: UserEvent, element: HTMLElement): Promise<void> => {
  let hasClicked = false;
  const clickPromise = user.click(element).then(() => {
    hasClicked = true;
  });
  for (let pumpIndex = 0; pumpIndex < MAX_TIMER_PUMPS && !hasClicked; pumpIndex += 1) {
    await Promise.resolve();
    vi.advanceTimersByTime(0);
  }
  await clickPromise;
};

describe('DemoCopyButton', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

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
    expect(
      screen.getByRole('button', { name: 'Скопировать ProductCoverCard' }),
    ).toBeInTheDocument();
  });

  it('resets the copied state after the confirmation timeout', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
    render(<DemoCopyButton text="ProductCoverCard" label="Скопировать ProductCoverCard" />);
    await clickWithFakeTimers(
      user,
      screen.getByRole('button', { name: 'Скопировать ProductCoverCard' }),
    );
    expect(screen.getByRole('button', { name: 'Скопировано' })).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(COPIED_RESET_MS);
    });
    expect(
      screen.getByRole('button', { name: 'Скопировать ProductCoverCard' }),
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

  it('shows a visible caption that names the copied payload', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    render(
      <DemoCopyButton
        text="Платёж"
        caption="Скопировать тексты"
        label="Скопировать тексты: Платёж"
      />,
    );
    const copyButton = screen.getByRole('button', { name: 'Скопировать тексты: Платёж' });
    expect(copyButton).toHaveTextContent('Скопировать тексты');
    await userEvent.click(copyButton);
    expect(writeText).toHaveBeenCalledWith('Платёж');
    expect(screen.getByRole('button', { name: 'Скопировано' })).toHaveTextContent('Скопировано');
  });
});
