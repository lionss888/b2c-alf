import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  assertCoreImport,
  assertProductSrcHasNoCoreSourceCopy,
  listProductSourceFiles,
  sourceCopiesCoreSources,
} from './assert-core-import';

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

  it('throws when the composition copies Core navigation-bar or tab-bar sources', () => {
    const navigationBarPath = writeFixture(
      "import { NavigationBar } from '@alfalab/core-components/navigation-bar';\nimport '../../packages/navigation-bar/src';\n",
    );
    const tabBarPath = writeFixture(
      "import { TabBar } from '@alfalab/core-components/tab-bar';\nimport 'core-components/packages/tab-bar/src';\n",
    );
    expect(() =>
      assertCoreImport(navigationBarPath, '@alfalab/core-components/navigation-bar'),
    ).toThrow(/must not copy Core sources/);
    expect(() => assertCoreImport(tabBarPath, '@alfalab/core-components/tab-bar')).toThrow(
      /must not copy Core sources/,
    );
  });

  it('accepts a published Core import and a relative kit composition import', () => {
    const corePath = writeFixture("import { Button } from '@alfalab/core-components/button';\n");
    const kitPath = writeFixture("import { AccountCell } from '../account-cell/account-cell';\n");
    expect(() => assertCoreImport(corePath, '@alfalab/core-components/button')).not.toThrow();
    expect(() => assertCoreImport(kitPath, '../account-cell/account-cell')).not.toThrow();
    expect(
      sourceCopiesCoreSources("import { Button } from '@alfalab/core-components/button';"),
    ).toBe(false);
  });
});

describe('product src Core copy ban', () => {
  it('keeps product src free of copied Core package sources', () => {
    const srcRoot = resolve(process.cwd(), 'src');
    expect(() => assertProductSrcHasNoCoreSourceCopy(srcRoot)).not.toThrow();
    expect(listProductSourceFiles(srcRoot).some((filePath) => filePath.endsWith('.test.ts'))).toBe(
      false,
    );
  });

  it('skips tests and the test folder while walking src', () => {
    const srcRoot = mkdtempSync(join(tmpdir(), 'b2c-kit-core-walk-'));
    mkdirSync(join(srcRoot, 'test'));
    writeFileSync(join(srcRoot, 'ok.tsx'), 'export const Ok = 1;\n', 'utf8');
    writeFileSync(join(srcRoot, 'ok.test.ts'), "import '../../packages/button/src';\n", 'utf8');
    writeFileSync(
      join(srcRoot, 'test', 'helper.ts'),
      "import '../../packages/input/src';\n",
      'utf8',
    );
    const files = listProductSourceFiles(srcRoot);
    expect(files.some((filePath) => filePath.endsWith('ok.tsx'))).toBe(true);
    expect(files.some((filePath) => filePath.endsWith('.test.ts'))).toBe(false);
    expect(() => assertProductSrcHasNoCoreSourceCopy(srcRoot)).not.toThrow();
  });

  it('throws when a product file copies Core sources', () => {
    const srcRoot = mkdtempSync(join(tmpdir(), 'b2c-kit-core-hit-'));
    writeFileSync(
      join(srcRoot, 'bad.tsx'),
      "import { NavigationBar } from '../../packages/navigation-bar/src';\n",
      'utf8',
    );
    expect(() => assertProductSrcHasNoCoreSourceCopy(srcRoot)).toThrow(
      /must not copy Core sources/,
    );
  });
});
