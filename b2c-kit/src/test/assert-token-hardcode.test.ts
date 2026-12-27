import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  assertSrcHasNoUnexpectedHardcode,
  findTokenHardcodeHits,
  listStyleSourceFiles,
} from './assert-token-hardcode';
import { TOKEN_HARDCODE_ALLOWLIST } from './token-hardcode-allowlist';

describe('token hardcode allowlist', () => {
  it('keeps kit sources free of unexpected hex, color functions, and px', () => {
    const srcRoot = resolve(process.cwd(), 'src');
    expect(() => assertSrcHasNoUnexpectedHardcode(srcRoot)).not.toThrow();
    expect(TOKEN_HARDCODE_ALLOWLIST.every((entry) => entry.reason.length > 0)).toBe(true);
  });

  it('detects hex, rgb, hsl, and px snippets', () => {
    expect(findTokenHardcodeHits('color: #fff; background: rgb(0, 0, 0); pad: 13px;')).toEqual([
      '#fff',
      'rgb(',
      '13px',
    ]);
    expect(findTokenHardcodeHits('outline: hsl(12 10% 20%);')).toEqual(['hsl(']);
    expect(findTokenHardcodeHits('gap: var(--gap-12); min-width: 0;')).toEqual([]);
  });

  it('skips tests and the test folder while walking src', () => {
    const srcRoot = mkdtempSync(join(tmpdir(), 'b2c-kit-token-walk-'));
    mkdirSync(join(srcRoot, 'test'));
    writeFileSync(join(srcRoot, 'ok.css'), '.ok { gap: var(--gap-12); }\n', 'utf8');
    writeFileSync(join(srcRoot, 'ok.test.ts'), 'const color = "#fff";\n', 'utf8');
    writeFileSync(join(srcRoot, 'test', 'helper.ts'), 'const color = "#fff";\n', 'utf8');
    const files = listStyleSourceFiles(srcRoot);
    expect(files.some((filePath) => filePath.endsWith('ok.css'))).toBe(true);
    expect(files.some((filePath) => filePath.endsWith('.test.ts'))).toBe(false);
    expect(() => assertSrcHasNoUnexpectedHardcode(srcRoot, [])).not.toThrow();
  });

  it('throws when a composition stylesheet adds a new hex', () => {
    const srcRoot = mkdtempSync(join(tmpdir(), 'b2c-kit-token-hit-'));
    mkdirSync(join(srcRoot, 'promo-block'));
    writeFileSync(
      join(srcRoot, 'promo-block', 'promo-block.module.css'),
      '.block { color: #fff; }\n',
      'utf8',
    );
    expect(() => assertSrcHasNoUnexpectedHardcode(srcRoot)).toThrow(
      /promo-block\/promo-block.module.css: #fff/,
    );
  });
});
