export const PHONE_VIEWPORT = { width: 390, height: 844 } as const;
export const TABLET_BREAKPOINT_VIEWPORT = { width: 840, height: 844 } as const;
export const GALLERY_BREAKPOINT_VIEWPORT = { width: 1100, height: 800 } as const;
export const DESKTOP_VIEWPORT = { width: 1280, height: 800 } as const;

type ViewportSize = {
  width: number;
  height: number;
};

type MediaListener = (event: MediaQueryListEvent) => void;

type TestMediaQueryList = {
  media: string;
  matches: boolean;
  onchange: ((event: MediaQueryListEvent) => void) | null;
  addListener: (listener: MediaListener | null) => void;
  removeListener: (listener: MediaListener | null) => void;
  addEventListener: (type: string, listener: EventListenerOrEventListenerObject | null) => void;
  removeEventListener: (type: string, listener: EventListenerOrEventListenerObject | null) => void;
  dispatchEvent: (event: Event) => boolean;
  syncMatches: () => void;
};

let viewportWidth: number = PHONE_VIEWPORT.width;
let viewportHeight: number = PHONE_VIEWPORT.height;
const mediaQueryLists = new Set<TestMediaQueryList>();

const evaluateMediaQuery = (query: string, width: number): boolean => {
  const clauses = query.split(/\s+and\s+/i);
  return clauses.every((clause) => {
    const minWidth = clause.match(/min-width:\s*(\d+)px/i);
    if (minWidth) {
      return width >= Number(minWidth[1]);
    }
    const maxWidth = clause.match(/max-width:\s*(\d+)px/i);
    if (maxWidth) {
      return width <= Number(maxWidth[1]);
    }
    return false;
  });
};

const createMediaQueryList = (query: string): TestMediaQueryList => {
  const listeners = new Set<MediaListener>();
  const mediaQueryList: TestMediaQueryList = {
    media: query,
    matches: evaluateMediaQuery(query, viewportWidth),
    onchange: null,
    addListener: (listener) => {
      if (listener) {
        listeners.add(listener);
      }
    },
    removeListener: (listener) => {
      if (listener) {
        listeners.delete(listener);
      }
    },
    addEventListener: (type, listener) => {
      if (type === 'change' && typeof listener === 'function') {
        listeners.add(listener as MediaListener);
      }
    },
    removeEventListener: (type, listener) => {
      if (type === 'change' && typeof listener === 'function') {
        listeners.delete(listener as MediaListener);
      }
    },
    dispatchEvent: (event) => {
      listeners.forEach((listener) => {
        listener(event as MediaQueryListEvent);
      });
      return true;
    },
    syncMatches: () => {
      const nextMatches = evaluateMediaQuery(query, viewportWidth);
      if (nextMatches === mediaQueryList.matches) {
        return;
      }
      mediaQueryList.matches = nextMatches;
      const event = { matches: nextMatches, media: query } as MediaQueryListEvent;
      if (typeof mediaQueryList.onchange === 'function') {
        mediaQueryList.onchange(event);
      }
      listeners.forEach((listener) => {
        listener(event);
      });
    },
  };
  mediaQueryLists.add(mediaQueryList);
  return mediaQueryList;
};

const applyViewportToWindow = (): void => {
  Object.defineProperty(window, 'innerWidth', {
    configurable: true,
    writable: true,
    value: viewportWidth,
  });
  Object.defineProperty(window, 'innerHeight', {
    configurable: true,
    writable: true,
    value: viewportHeight,
  });
};

/**
 * Installs a controllable matchMedia stub for jsdom unit tests.
 */
export const installTestViewport = (): void => {
  applyViewportToWindow();
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string): MediaQueryList =>
      createMediaQueryList(query) as unknown as MediaQueryList,
  });
};

/**
 * Sets the unit-test viewport and notifies matchMedia listeners.
 */
export const setTestViewport = ({ width, height }: ViewportSize): void => {
  viewportWidth = width;
  viewportHeight = height;
  applyViewportToWindow();
  mediaQueryLists.forEach((mediaQueryList) => {
    mediaQueryList.syncMatches();
  });
};

/**
 * Restores the default B2C phone viewport.
 */
export const resetTestViewport = (): void => {
  setTestViewport(PHONE_VIEWPORT);
};
