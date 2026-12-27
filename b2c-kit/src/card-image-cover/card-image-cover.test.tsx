import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { assertCoreImport } from '../test/assert-core-import';
import { CardImageCover } from './card-image-cover';

describe('CardImageCover', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the Core card image host', () => {
    const { container } = render(<CardImageCover />);
    expect(container.querySelector('[data-test-id="card-image-cover"]')).not.toBeNull();
  });

  it('keeps the Core image after a successful load and the ready timeout', () => {
    vi.useFakeTimers();
    const { container } = render(<CardImageCover cardId="RM" width={200} />);
    const image = container.querySelector('img');
    expect(image).not.toBeNull();
    act(() => {
      fireEvent.load(image as HTMLImageElement);
    });
    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(container.querySelector('[data-test-id="card-image-cover"] svg')).toBeNull();
    expect(container.querySelector('[data-test-id="card-image-cover"]')).not.toBeNull();
  });

  it('shows the local fallback when the Core image fails', () => {
    const { container } = render(<CardImageCover width={220} dataTestId="cover-error" />);
    const image = container.querySelector('img');
    expect(image).not.toBeNull();
    act(() => {
      fireEvent.error(image as HTMLImageElement);
    });
    const fallback = container.querySelector('[data-test-id="cover-error"]');
    expect(fallback).not.toBeNull();
    expect(fallback?.querySelector('svg')).not.toBeNull();
  });

  it('shows the local fallback when the Core image does not load in time', () => {
    vi.useFakeTimers();
    const { container, unmount } = render(<CardImageCover />);
    act(() => {
      vi.advanceTimersByTime(1200);
    });
    const fallback = container.querySelector('[data-test-id="card-image-cover"]');
    expect(fallback).not.toBeNull();
    expect(fallback?.querySelector('svg')).not.toBeNull();
    unmount();
  });

  it('clears the load timeout on unmount', () => {
    vi.useFakeTimers();
    const { unmount } = render(<CardImageCover />);
    unmount();
    expect(() => {
      vi.advanceTimersByTime(1200);
    }).not.toThrow();
  });

  it('consumes Core CardImage instead of copying it', () => {
    assertCoreImport(
      'src/card-image-cover/card-image-cover.tsx',
      '@alfalab/core-components/card-image',
    );
  });
});
