import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  assertProductSrcHasNoCdnIconImport,
  findCdnIconImportHits,
  listProductSourceFiles,
} from './assert-no-cdn-icon';

describe('cdn icon channel ban', () => {
  it('keeps product src free of CDNIcon imports', () => {
    const srcRoot = resolve(process.cwd(), 'src');
    expect(() => assertProductSrcHasNoCdnIconImport(srcRoot)).not.toThrow();
    expect(listProductSourceFiles(srcRoot).some((filePath) => filePath.endsWith('.test.ts'))).toBe(
      false,
    );
  });

  it('detects a CDNIcon import without treating this test text as a product hit', () => {
    const importedControl = "import { CDNIcon } from '@alfalab/core-components/cdn-icon';";
    expect(findCdnIconImportHits(importedControl)).toEqual([
      "from '@alfalab/core-components/cdn-icon'",
      'import { CDNIcon }',
    ]);
    expect(findCdnIconImportHits('CDNIcon is mentioned in a comment without an import')).toEqual(
      [],
    );
  });

  it('keeps the channel ban in RULES.md and README.md', () => {
    expect(readFileSync(resolve(process.cwd(), 'RULES.md'), 'utf8')).toContain(
      'Для B2C `CDNIcon` не использовать.',
    );
    expect(readFileSync(resolve(process.cwd(), 'README.md'), 'utf8')).toContain(
      'Для B2C `CDNIcon` не использовать.',
    );
  });
});
