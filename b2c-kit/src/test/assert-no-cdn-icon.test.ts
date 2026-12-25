import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  assertProductSrcHasNoCdnIconImport,
  findCdnIconImportHits,
  listProductSourceFiles,
} from './assert-no-cdn-icon';

describe('assert-no-cdn-icon helpers', () => {
  it('detects dynamic import, require, and default CDNIcon imports', () => {
    expect(findCdnIconImportHits("await import('@alfalab/core-components/cdn-icon')")).toEqual([
      "import('@alfalab/core-components/cdn-icon'",
    ]);
    expect(findCdnIconImportHits("require('@alfalab/core-components/cdn-icon')")).toEqual([
      "require('@alfalab/core-components/cdn-icon'",
    ]);
    expect(findCdnIconImportHits('import CDNIcon from "./cdn"')).toEqual(['import CDNIcon']);
  });

  it('skips tests, the test folder, and non TypeScript files while walking src', () => {
    const srcRoot = mkdtempSync(join(tmpdir(), 'b2c-kit-cdn-'));
    mkdirSync(join(srcRoot, 'test'));
    mkdirSync(join(srcRoot, 'nested'));
    writeFileSync(join(srcRoot, 'ok.tsx'), 'export const Ok = 1;\n', 'utf8');
    writeFileSync(join(srcRoot, 'ok.test.ts'), 'export const Test = 1;\n', 'utf8');
    writeFileSync(join(srcRoot, 'readme.md'), 'cdn\n', 'utf8');
    writeFileSync(join(srcRoot, 'test', 'helper.ts'), 'export const Helper = 1;\n', 'utf8');
    writeFileSync(join(srcRoot, 'nested', 'card.tsx'), 'export const Card = 1;\n', 'utf8');
    const files = listProductSourceFiles(srcRoot).map((filePath) => filePath.replace(srcRoot, ''));
    expect(files.some((filePath) => filePath.endsWith('ok.tsx'))).toBe(true);
    expect(files.some((filePath) => filePath.endsWith('card.tsx'))).toBe(true);
    expect(files.some((filePath) => filePath.endsWith('.test.ts'))).toBe(false);
    expect(files.some((filePath) => filePath.includes('/test/'))).toBe(false);
  });

  it('throws when a product file imports CDNIcon', () => {
    const srcRoot = mkdtempSync(join(tmpdir(), 'b2c-kit-cdn-hit-'));
    writeFileSync(
      join(srcRoot, 'bad.tsx'),
      "import { CDNIcon } from '@alfalab/core-components/cdn-icon';\n",
      'utf8',
    );
    expect(() => assertProductSrcHasNoCdnIconImport(srcRoot)).toThrow(/must not import CDNIcon/);
  });
});
