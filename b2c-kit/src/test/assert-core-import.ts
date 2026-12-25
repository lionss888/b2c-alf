import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Ensures a kit composition consumes Core instead of shipping a second control.
 */
export const assertCoreImport = (relativePath: string, coreModule: string): void => {
  const source = readFileSync(resolve(process.cwd(), relativePath), 'utf8');
  if (!source.includes(coreModule)) {
    throw new Error(`${relativePath} must import ${coreModule}`);
  }
  if (source.includes('packages/button/src') || source.includes('packages/input/src')) {
    throw new Error(`${relativePath} must not copy Core sources`);
  }
};
