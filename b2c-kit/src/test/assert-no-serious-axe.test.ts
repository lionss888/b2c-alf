import { describe, expect, it } from 'vitest';
import { assertNoSeriousAxeViolations } from './assert-no-serious-axe';

describe('assertNoSeriousAxeViolations', () => {
  it('accepts a named control', async () => {
    const container = document.createElement('div');
    container.innerHTML = '<button type="button">Назад</button>';
    document.body.appendChild(container);
    await expect(assertNoSeriousAxeViolations(container)).resolves.toBeUndefined();
    container.remove();
  });

  it('throws when an image has no accessible name', async () => {
    const container = document.createElement('div');
    container.innerHTML = '<img src="cover.png" />';
    document.body.appendChild(container);
    await expect(assertNoSeriousAxeViolations(container)).rejects.toThrow(
      /Serious accessibility violations/,
    );
    container.remove();
  });
});
