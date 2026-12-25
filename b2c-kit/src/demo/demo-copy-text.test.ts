import { describe, expect, it, vi } from 'vitest';
import { copyTextToClipboard } from './demo-copy-text';

describe('copyTextToClipboard', () => {
  it('writes text through the Clipboard API', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    await expect(copyTextToClipboard('AccountCell')).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith('AccountCell');
  });

  it('falls back to a temporary field when the Clipboard API rejects', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
    });
    const execCommand = vi.fn().mockReturnValue(true);
    Object.defineProperty(document, 'execCommand', {
      configurable: true,
      value: execCommand,
    });
    await expect(copyTextToClipboard('PromoBlock')).resolves.toBe(true);
    expect(execCommand).toHaveBeenCalledWith('copy');
  });

  it('reports failure when both clipboard paths cannot copy', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
    });
    Object.defineProperty(document, 'execCommand', {
      configurable: true,
      value: vi.fn().mockReturnValue(false),
    });
    await expect(copyTextToClipboard('PromoBlock')).resolves.toBe(false);
  });
});
