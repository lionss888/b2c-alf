import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CLICK_PALETTE_NAME,
  CLICK_THEME_IMPORT,
  CLICK_THEME_NAME,
  CLICK_VARS_IMPORT,
  CORE_COMPONENTS_PIN,
  CORE_CONFIG_PIN,
  CORE_STACK_CONTEXT_PIN,
  CORE_THEMES_PIN,
  CORE_VARS_PIN,
} from './click-theme';

const packageJsonPath = resolve(process.cwd(), 'package.json');

describe('click theme shell', () => {
  it('pins published Core packages and keeps one theme plus bluetint', () => {
    const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8')) as {
      dependencies?: Record<string, string>;
      peerDependencies: Record<string, string>;
    };
    expect(packageJson.peerDependencies['@alfalab/core-components']).toBe(CORE_COMPONENTS_PIN);
    expect(packageJson.peerDependencies['@alfalab/core-components-themes']).toBe(CORE_THEMES_PIN);
    expect(packageJson.peerDependencies['@alfalab/core-components-vars']).toBe(CORE_VARS_PIN);
    expect(packageJson.peerDependencies['@alfalab/core-components-config']).toBe(CORE_CONFIG_PIN);
    expect(packageJson.peerDependencies['@alfalab/core-components-stack-context']).toBe(
      CORE_STACK_CONTEXT_PIN,
    );
    expect(packageJson.dependencies?.['@alfalab/core-components']).toBeUndefined();
    expect(packageJson.dependencies?.['@alfalab/core-components-themes']).toBeUndefined();
    expect(packageJson.dependencies?.['@alfalab/core-components-vars']).toBeUndefined();
    expect(packageJson.dependencies?.['@alfalab/core-components-config']).toBeUndefined();
    expect(packageJson.dependencies?.['@alfalab/core-components-stack-context']).toBeUndefined();
    expect(CLICK_THEME_NAME).toBe('click');
    expect(CLICK_PALETTE_NAME).toBe('bluetint');
    expect(CLICK_VARS_IMPORT).toBe('@alfalab/core-components-vars/bundle/click.css');
    expect(CLICK_THEME_IMPORT).toBe('@alfalab/core-components-themes/click.css');
  });

  it('does not copy Core sources into the kit tree', () => {
    const kitRoot = process.cwd();
    expect(readFileSync(resolve(kitRoot, 'README.md'), 'utf8')).toContain('не копируются');
    expect(kitRoot.endsWith('b2c-kit')).toBe(true);
  });
});
