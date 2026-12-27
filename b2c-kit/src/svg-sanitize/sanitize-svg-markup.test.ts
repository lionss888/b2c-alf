import { describe, expect, it } from 'vitest';
import { sanitizeSvgMarkup, toSafeSvgDataUri } from './sanitize-svg-markup';

describe('sanitizeSvgMarkup', () => {
  it('keeps a plain icon path', () => {
    const sanitized = sanitizeSvgMarkup(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 12h16"/></svg>',
    );
    expect(sanitized).toContain('<path');
    expect(sanitized).toContain('d="M4 12h16"');
  });

  it('accepts leading xml declaration and whitespace', () => {
    const sanitized = sanitizeSvgMarkup(
      '<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="8"/></svg>',
    );
    expect(sanitized).toContain('<circle');
  });

  it('drops script nodes and event handlers', () => {
    const sanitized = sanitizeSvgMarkup(
      '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><script>alert(1)</script><path d="M0 0h24"/></svg>',
    );
    expect(sanitized).not.toBeNull();
    expect(sanitized).not.toContain('script');
    expect(sanitized).not.toContain('onload');
    expect(sanitized).toContain('<path');
  });

  it('keeps a fragment href and drops an external href', () => {
    const sanitized = sanitizeSvgMarkup(
      '<svg xmlns="http://www.w3.org/2000/svg"><use href="#glyph"/><use href="https://evil.example/icon.svg"/></svg>',
    );
    expect(sanitized).toContain('href="#glyph"');
    expect(sanitized).not.toContain('https://evil.example/icon.svg');
  });

  it('returns null for markup that is not an svg root', () => {
    expect(sanitizeSvgMarkup('<div>not-an-icon</div>')).toBeNull();
    expect(sanitizeSvgMarkup('not svg')).toBeNull();
    expect(sanitizeSvgMarkup('')).toBeNull();
    expect(sanitizeSvgMarkup(null as unknown as string)).toBeNull();
  });

  it('returns null for broken svg markup', () => {
    expect(sanitizeSvgMarkup('<svg><path></svg>')).toBeNull();
  });

  it('drops comments and keeps nested allowed nodes', () => {
    const sanitized = sanitizeSvgMarkup(
      '<svg xmlns="http://www.w3.org/2000/svg"><!--hidden--><g><path d="M0 0h4"/></g></svg>',
    );
    expect(sanitized).not.toBeNull();
    expect(sanitized).not.toContain('hidden');
    expect(sanitized).toContain('<g>');
  });

  it('keeps text nodes inside an allowed svg tree', () => {
    const sanitized = sanitizeSvgMarkup(
      '<svg xmlns="http://www.w3.org/2000/svg"><title>Карта</title></svg>',
    );
    expect(sanitized).toContain('Карта');
  });

  it('builds a data uri only from sanitizable svg', () => {
    expect(
      toSafeSvgDataUri('<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h2"/></svg>'),
    ).toContain('data:image/svg+xml');
    expect(toSafeSvgDataUri('<div>nope</div>')).toBe('');
  });

  it('returns null when DOMParser is unavailable', () => {
    const originalParser = globalThis.DOMParser;
    Object.defineProperty(globalThis, 'DOMParser', { configurable: true, value: undefined });
    expect(sanitizeSvgMarkup('<svg xmlns="http://www.w3.org/2000/svg"></svg>')).toBeNull();
    Object.defineProperty(globalThis, 'DOMParser', { configurable: true, value: originalParser });
  });
});
