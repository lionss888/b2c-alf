import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const kitRoot = process.cwd();
const CORE_PIN_PACKAGES = [
  '@alfalab/core-components',
  '@alfalab/core-components-themes',
  '@alfalab/core-components-vars',
] as const;
const FLOATING_PIN = /[\^~]|latest/;

type PackageJson = {
  scripts: Record<string, string>;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
};

const readPackageJson = (): PackageJson =>
  JSON.parse(readFileSync(resolve(kitRoot, 'package.json'), 'utf8')) as PackageJson;

const readKitFile = (relativePath: string): string =>
  readFileSync(resolve(kitRoot, relativePath), 'utf8');

describe('kit quality gate', () => {
  it('names the gate as typecheck, coverage unit, then package build', () => {
    const packageJson = readPackageJson();
    expect(packageJson.scripts.typecheck).toBe('tsc -p tsconfig.json --noEmit');
    expect(packageJson.scripts['test:coverage']).toBe('vitest run --coverage');
    expect(packageJson.scripts.build).toBe('tsc -p tsconfig.build.json && vite build');
    expect(packageJson.scripts.gate).toBe(
      'npm run typecheck && npm run test:coverage && npm run build',
    );
  });

  it('keeps exact Core pins and a lockfile for the gate', () => {
    const packageJson = readPackageJson();
    for (const packageName of CORE_PIN_PACKAGES) {
      const pinnedVersion = packageJson.dependencies[packageName];
      expect(pinnedVersion).toBeDefined();
      expect(pinnedVersion).not.toMatch(FLOATING_PIN);
    }
    expect(existsSync(resolve(kitRoot, 'package-lock.json'))).toBe(true);
  });

  it('documents the named gate in README.md and RULES.md', () => {
    expect(readKitFile('README.md')).toContain('npm run gate');
    expect(readKitFile('RULES.md')).toContain('npm run gate');
  });

  it('builds declarations once and keeps a clean dist without vite-plugin-dts', () => {
    const packageJson = readPackageJson();
    const viteConfig = readKitFile('vite.config.ts');
    const packageLock = readKitFile('package-lock.json');
    expect(packageJson.devDependencies['vite-plugin-dts']).toBeUndefined();
    expect(packageLock).not.toContain('vite-plugin-dts');
    expect(viteConfig).not.toContain('vite-plugin-dts');
    expect(viteConfig).toContain('emptyOutDir: false');
    expect(viteConfig).toContain("name: 'clean-kit-dist'");
    expect(viteConfig).toContain("apply: 'build'");
  });
});
