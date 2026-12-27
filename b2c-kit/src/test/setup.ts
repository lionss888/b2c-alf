import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach } from 'vitest';
import { installTestViewport, resetTestViewport } from './viewport';

installTestViewport();

beforeEach(() => {
  resetTestViewport();
});

afterEach(() => {
  resetTestViewport();
});
