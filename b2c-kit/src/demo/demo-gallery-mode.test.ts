import { renderHook, act } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DESKTOP_VIEWPORT, PHONE_VIEWPORT, setTestViewport } from '../test/viewport';
import { GALLERY_MOBILE_QUERY, useGalleryMobile } from './demo-gallery-mode';

describe('useGalleryMobile', () => {
  it('follows the 840px gallery query across phone and desktop widths', () => {
    setTestViewport(PHONE_VIEWPORT);
    const { result } = renderHook(() => useGalleryMobile());
    expect(window.matchMedia(GALLERY_MOBILE_QUERY).matches).toBe(true);
    expect(result.current).toBe(true);
    act(() => {
      setTestViewport(DESKTOP_VIEWPORT);
    });
    expect(result.current).toBe(false);
  });
});
