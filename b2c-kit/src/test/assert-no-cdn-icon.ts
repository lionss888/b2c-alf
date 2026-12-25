import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const PRODUCT_SOURCE = /\.(ts|tsx)$/;
const TEST_FILE = /\.test\.(ts|tsx)$/;

const CDN_ICON_IMPORT_PATTERNS: readonly RegExp[] = [
  /from\s+['"][^'"]*cdn-icon[^'"]*['"]/g,
  /import\s*\(\s*['"][^'"]*cdn-icon[^'"]*['"]/g,
  /require\s*\(\s*['"][^'"]*cdn-icon[^'"]*['"]/g,
  /import\s+\{[^}]*\bCDNIcon\b[^}]*\}/g,
  /import\s+CDNIcon\b/g,
];

const normalizeRelativePath = (relativePath: string): string => relativePath.split(sep).join('/');

const isSkippedRelativePath = (relativePath: string): boolean => {
  const normalizedPath = normalizeRelativePath(relativePath);
  if (TEST_FILE.test(normalizedPath)) {
    return true;
  }
  return normalizedPath === 'test' || normalizedPath.startsWith('test/');
};

/**
 * Returns import snippets that pull CDNIcon or cdn-icon into a source file.
 */
export const findCdnIconImportHits = (source: string): string[] => {
  const hits: string[] = [];
  for (const pattern of CDN_ICON_IMPORT_PATTERNS) {
    const matches = source.match(pattern);
    if (matches) {
      hits.push(...matches);
    }
  }
  return hits;
};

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
 * Throws if a product source file imports CDNIcon or cdn-icon.
 */
export const assertProductSrcHasNoCdnIconImport = (srcRoot: string): void => {
  const violations: string[] = [];
  for (const filePath of listProductSourceFiles(srcRoot)) {
    const source = readFileSync(filePath, 'utf8');
    const hits = findCdnIconImportHits(source);
    if (hits.length > 0) {
      violations.push(`${normalizeRelativePath(relative(srcRoot, filePath))}: ${hits.join(', ')}`);
    }
  }
  if (violations.length > 0) {
    throw new Error(`Product src must not import CDNIcon or cdn-icon:\n${violations.join('\n')}`);
  }
};
