import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CORE_COMPONENTS_PIN,
  CORE_CONFIG_PIN,
  CORE_STACK_CONTEXT_PIN,
  CORE_THEMES_PIN,
  CORE_VARS_PIN,
} from '../channel-theme/click-theme';

const kitRoot = process.cwd();
const CORE_PIN_PACKAGES = {
  '@alfalab/core-components': CORE_COMPONENTS_PIN,
  '@alfalab/core-components-themes': CORE_THEMES_PIN,
  '@alfalab/core-components-vars': CORE_VARS_PIN,
  '@alfalab/core-components-config': CORE_CONFIG_PIN,
  '@alfalab/core-components-stack-context': CORE_STACK_CONTEXT_PIN,
} as const;
const FLOATING_PIN = /[\^~]|latest/;
const GATE_SCRIPT =
  'npm run format:check && npm run lint && npm run lint:css && npm run typecheck && npm run test:coverage && npm run test:a11y && npm run build && npm run dist:check';

type PackageJson = {
  scripts: Record<string, string>;
  engines?: { node?: string };
  dependencies?: Record<string, string>;
  peerDependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  exports: Record<string, unknown>;
};

const readPackageJson = (): PackageJson =>
  JSON.parse(readFileSync(resolve(kitRoot, 'package.json'), 'utf8')) as PackageJson;

const readKitFile = (relativePath: string): string =>
  readFileSync(resolve(kitRoot, relativePath), 'utf8');

describe('kit quality gate', () => {
  it('names the gate as format, lint, types, coverage, a11y, build, then dist check', () => {
    const packageJson = readPackageJson();
    expect(packageJson.scripts['format:check']).toBe('prettier --check .');
    expect(packageJson.scripts.lint).toBe('eslint .');
    expect(packageJson.scripts['lint:css']).toBe('stylelint "src/**/*.css"');
    expect(packageJson.scripts.typecheck).toBe('tsc -p tsconfig.json --noEmit');
    expect(packageJson.scripts['test:coverage']).toBe('vitest run --coverage');
    expect(packageJson.scripts['test:a11y']).toBe('vitest run src/test/compositions.a11y.test.tsx');
    expect(packageJson.scripts.build).toBe('tsc -p tsconfig.build.json && vite build');
    expect(packageJson.scripts['build:demo']).toBe('vite build --config vite.demo.config.ts');
    expect(packageJson.scripts['prepare:demo-pages']).toBe('node ./scripts/prepare-demo-pages.mjs');
    expect(packageJson.scripts['dist:check']).toBe('node ./scripts/check-dist.mjs');
    expect(packageJson.scripts['test:demo']).toBe('playwright test');
    expect(packageJson.scripts['test:consumer']).toBe('node ./scripts/run-consumer-smoke.mjs');
    expect(packageJson.scripts.gate).toBe(GATE_SCRIPT);
    expect(packageJson.engines?.node).toBe('>=26 <27');
  });

  it('keeps exact Core pins in peerDependencies and a lockfile for the gate', () => {
    const packageJson = readPackageJson();
    for (const [packageName, pinnedVersion] of Object.entries(CORE_PIN_PACKAGES)) {
      expect(packageJson.peerDependencies[packageName]).toBe(pinnedVersion);
      expect(packageJson.peerDependencies[packageName]).not.toMatch(FLOATING_PIN);
      expect(packageJson.devDependencies[packageName]).toBe(pinnedVersion);
      expect(packageJson.dependencies?.[packageName]).toBeUndefined();
    }
    expect(existsSync(resolve(kitRoot, 'package-lock.json'))).toBe(true);
  });

  it('exports the kit stylesheet on a public package path', () => {
    const packageJson = readPackageJson();
    expect(packageJson.exports['./index.css']).toBe('./dist/index.css');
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

  it('publishes the demo with a portable GitHub Pages base path', () => {
    const demoViteConfig = readKitFile('vite.demo.config.ts');
    expect(demoViteConfig).toContain('GITHUB_PAGES_BASE_PATH');
    expect(existsSync(resolve(kitRoot, 'scripts/prepare-demo-pages.mjs'))).toBe(true);
  });
});
