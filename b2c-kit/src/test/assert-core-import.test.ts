import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { assertCoreImport } from './assert-core-import';

const writeFixture = (source: string): string => {
  const directory = mkdtempSync(join(tmpdir(), 'b2c-kit-core-'));
  const filePath = join(directory, 'composition.tsx');
  writeFileSync(filePath, source, 'utf8');
  return filePath;
};

describe('assertCoreImport', () => {
  it('throws when the composition does not import the Core module', () => {
    const filePath = writeFixture('export const LocalButton = () => null;\n');
    expect(() => assertCoreImport(filePath, '@alfalab/core-components/button')).toThrow(
      /must import @alfalab\/core-components\/button/,
    );
  });

  it('throws when the composition copies Core button sources', () => {
    const filePath = writeFixture(
      "import { Button } from '@alfalab/core-components/button';\nimport '../../packages/button/src';\n",
    );
    expect(() => assertCoreImport(filePath, '@alfalab/core-components/button')).toThrow(
      /must not copy Core sources/,
    );
  });

  it('throws when the composition copies Core input sources', () => {
    const filePath = writeFixture(
      "import { Input } from '@alfalab/core-components/input';\nimport '../../packages/input/src';\n",
    );
    expect(() => assertCoreImport(filePath, '@alfalab/core-components/input')).toThrow(
      /must not copy Core sources/,
    );
  });
});
