import { describe, expect, it, vi } from 'vitest';
import {
  DESKTOP_VIEWPORT,
  GALLERY_BREAKPOINT_VIEWPORT,
  PHONE_VIEWPORT,
  TABLET_BREAKPOINT_VIEWPORT,
  resetTestViewport,
  setTestViewport,
} from './viewport';

describe('test viewport', () => {
  it('defaults to the B2C phone size and evaluates max-width queries', () => {
    resetTestViewport();
    expect(window.innerWidth).toBe(PHONE_VIEWPORT.width);
    expect(window.innerHeight).toBe(PHONE_VIEWPORT.height);
    expect(window.matchMedia('(max-width: 840px)').matches).toBe(true);
    expect(window.matchMedia('(min-width: 1024px)').matches).toBe(false);
  });

  it('switches matchMedia results on tablet, gallery, and desktop widths', () => {
    setTestViewport(TABLET_BREAKPOINT_VIEWPORT);
    expect(window.matchMedia('(max-width: 840px)').matches).toBe(true);
    setTestViewport(GALLERY_BREAKPOINT_VIEWPORT);
    expect(window.matchMedia('(max-width: 1100px)').matches).toBe(true);
    expect(window.matchMedia('(max-width: 840px)').matches).toBe(false);
    setTestViewport(DESKTOP_VIEWPORT);
    expect(window.innerWidth).toBe(DESKTOP_VIEWPORT.width);
    expect(window.matchMedia('(min-width: 1024px)').matches).toBe(true);
    expect(window.matchMedia('(max-width: 840px)').matches).toBe(false);
  });

  it('notifies change listeners when the viewport crosses a query', () => {
    setTestViewport(PHONE_VIEWPORT);
    const mediaQueryList = window.matchMedia('(min-width: 1024px)');
    const handleChange = vi.fn();
    const handleLegacy = vi.fn();
    mediaQueryList.addEventListener('change', handleChange);
    mediaQueryList.addListener(handleLegacy);
    mediaQueryList.addEventListener('click', handleChange);
    setTestViewport(DESKTOP_VIEWPORT);
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleLegacy).toHaveBeenCalledTimes(1);
    mediaQueryList.removeEventListener('change', handleChange);
    mediaQueryList.removeListener(handleLegacy);
    mediaQueryList.removeEventListener('click', handleChange);
    setTestViewport(PHONE_VIEWPORT);
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('keeps listeners silent when the match result does not change', () => {
    setTestViewport(PHONE_VIEWPORT);
    const mediaQueryList = window.matchMedia('(max-width: 840px)');
    const handleChange = vi.fn();
    mediaQueryList.addEventListener('change', handleChange);
    setTestViewport(TABLET_BREAKPOINT_VIEWPORT);
    expect(handleChange).not.toHaveBeenCalled();
    expect(mediaQueryList.dispatchEvent(new Event('change'))).toBe(true);
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('treats unknown queries as unmatched and supports combined clauses', () => {
    setTestViewport(PHONE_VIEWPORT);
    expect(window.matchMedia('(prefers-color-scheme: dark)').matches).toBe(false);
    expect(window.matchMedia('(min-width: 320px) and (max-width: 840px)').matches).toBe(true);
    const mediaQueryList = window.matchMedia('(min-width: 1024px)');
    mediaQueryList.addListener(null);
    mediaQueryList.removeListener(null);
    mediaQueryList.addEventListener('change', null as unknown as EventListener);
    mediaQueryList.removeEventListener('change', null as unknown as EventListener);
    const handleOnChange = vi.fn();
    mediaQueryList.onchange = handleOnChange;
    setTestViewport(DESKTOP_VIEWPORT);
    expect(handleOnChange).toHaveBeenCalledTimes(1);
  });
});
