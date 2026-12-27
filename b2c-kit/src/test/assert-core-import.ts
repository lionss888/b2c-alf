import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const PRODUCT_SOURCE = /\.(ts|tsx)$/;
const TEST_FILE = /\.test\.(ts|tsx)$/;
const CORE_SOURCE_COPY_PATTERN = /(?:core-components\/)?packages\/[^/\s'"]+\/src/;

const normalizeRelativePath = (relativePath: string): string => relativePath.split(sep).join('/');

const isSkippedRelativePath = (relativePath: string): boolean => {
  const normalizedPath = normalizeRelativePath(relativePath);
  if (TEST_FILE.test(normalizedPath)) {
    return true;
  }
  return normalizedPath === 'test' || normalizedPath.startsWith('test/');
};

/**
 * Returns true when a source file copies Core package sources instead of importing the published module.
 */
export const sourceCopiesCoreSources = (source: string): boolean =>
  CORE_SOURCE_COPY_PATTERN.test(source);

/**
 * Lists product TypeScript files under src and skips tests.
 */
export const listProductSourceFiles = (srcRoot: string): string[] => {
  const files: string[] = [];
  const walkDirectory = (directory: string): void => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const absolutePath = join(directory, entry.name);
      const relativePath = relative(srcRoot, absolutePath);
      if (entry.isDirectory()) {
        if (!isSkippedRelativePath(relativePath)) {
          walkDirectory(absolutePath);
        }
        continue;
      }
      if (PRODUCT_SOURCE.test(entry.name) && !isSkippedRelativePath(relativePath)) {
        files.push(absolutePath);
      }
    }
  };
  walkDirectory(srcRoot);
  return files.sort();
};

/**
 * Ensures a kit composition consumes Core instead of shipping a second control.
 */
export const assertCoreImport = (relativePath: string, coreModule: string): void => {
  const source = readFileSync(resolve(process.cwd(), relativePath), 'utf8');
  if (!source.includes(coreModule)) {
    throw new Error(`${relativePath} must import ${coreModule}`);
  }
  if (sourceCopiesCoreSources(source)) {
    throw new Error(`${relativePath} must not copy Core sources`);
  }
};

/**
 * Throws if a product source file copies Core package sources.
 */
export const assertProductSrcHasNoCoreSourceCopy = (srcRoot: string): void => {
  const violations: string[] = [];
  for (const filePath of listProductSourceFiles(srcRoot)) {
    const source = readFileSync(filePath, 'utf8');
    if (sourceCopiesCoreSources(source)) {
      violations.push(normalizeRelativePath(relative(srcRoot, filePath)));
    }
  }
  if (violations.length > 0) {
    throw new Error(`Product src must not copy Core sources:\n${violations.join('\n')}`);
  }
};
