import '@testing-library/jest-dom/vitest';

const MATCH_MEDIA_QUERY = '(min-width: 1024px)';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string): MediaQueryList => {
    const matches = query === MATCH_MEDIA_QUERY ? false : false;
    return {
      matches,
      media: query,
      onchange: null,
      addListener: (): void => undefined,
      removeListener: (): void => undefined,
      addEventListener: (): void => undefined,
      removeEventListener: (): void => undefined,
      dispatchEvent: (): boolean => false,
    };
  },
});
