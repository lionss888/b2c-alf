import { act, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DemoStatusBar, formatDeviceClock } from './demo-status-bar';

describe('formatDeviceClock', () => {
  it('pads hours and minutes to two digits', () => {
    expect(formatDeviceClock(new Date(2026, 11, 27, 9, 5))).toBe('09:05');
    expect(formatDeviceClock(new Date(2026, 11, 27, 17, 50))).toBe('17:50');
  });
});

describe('DemoStatusBar', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows the live clock, network, wifi and battery glyphs', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 27, 16, 50));
    const { container } = render(<DemoStatusBar />);
    expect(container.querySelector('.phone-status-time')?.textContent).toBe('16:50');
    expect(container.querySelectorAll('.phone-status-icon')).toHaveLength(3);
  });

  it('updates the clock on the next tick and clears the timer on unmount', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 27, 16, 50));
    const { container, unmount } = render(<DemoStatusBar />);
    vi.setSystemTime(new Date(2026, 11, 27, 16, 51));
    act(() => {
      vi.advanceTimersByTime(30_000);
    });
    expect(container.querySelector('.phone-status-time')?.textContent).toBe('16:51');
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
