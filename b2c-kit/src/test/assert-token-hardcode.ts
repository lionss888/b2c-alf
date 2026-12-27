import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import {
  TOKEN_HARDCODE_ALLOWLIST,
  type TokenHardcodeAllowlistEntry,
} from './token-hardcode-allowlist';

const STYLE_SOURCE = /\.(css|ts|tsx)$/;
const TEST_FILE = /\.test\.(ts|tsx)$/;
const HEX_PATTERN = /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g;
const COLOR_FUNCTION_PATTERN = /\b(?:rgba?|hsla?)\(/gi;
const PX_PATTERN = /-?\d*\.?\d+px\b/g;

export type TokenHardcodeHit = {
  file: string;
  snippet: string;
};

const normalizeRelativePath = (relativePath: string): string => relativePath.split(sep).join('/');

const isSkippedRelativePath = (relativePath: string): boolean => {
  const normalizedPath = normalizeRelativePath(relativePath);
  if (TEST_FILE.test(normalizedPath)) {
    return true;
  }
  return normalizedPath === 'test' || normalizedPath.startsWith('test/');
};

/**
 * Lists kit CSS and TypeScript sources under src, skipping tests.
 */
export const listStyleSourceFiles = (srcRoot: string): string[] => {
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
      if (STYLE_SOURCE.test(entry.name) && !isSkippedRelativePath(relativePath)) {
        files.push(absolutePath);
      }
    }
  };
  walkDirectory(srcRoot);
  return files.sort();
};

const collectMatches = (source: string, pattern: RegExp): string[] => {
  const hits: string[] = [];
  for (const match of source.matchAll(pattern)) {
    hits.push(match[0]);
  }
  return hits;
};

/**
 * Returns hardcoded color and px snippets found in a source file.
 */
export const findTokenHardcodeHits = (source: string): string[] => [
  ...collectMatches(source, HEX_PATTERN),
  ...collectMatches(source, COLOR_FUNCTION_PATTERN),
  ...collectMatches(source, PX_PATTERN),
];

const isAllowlistedHit = (
  file: string,
  snippet: string,
  allowlist: readonly TokenHardcodeAllowlistEntry[],
): boolean =>
  allowlist.some(
    (entry) => entry.file === file && snippet.toLowerCase() === entry.snippet.toLowerCase(),
  );

/**
 * Throws when kit sources contain a hardcoded color or px outside the allowlist.
 */
export const assertSrcHasNoUnexpectedHardcode = (
  srcRoot: string,
  allowlist: readonly TokenHardcodeAllowlistEntry[] = TOKEN_HARDCODE_ALLOWLIST,
): void => {
  const violations: TokenHardcodeHit[] = [];
  for (const filePath of listStyleSourceFiles(srcRoot)) {
    const relativeFile = normalizeRelativePath(relative(srcRoot, filePath));
    const source = readFileSync(filePath, 'utf8');
    for (const snippet of findTokenHardcodeHits(source)) {
      if (!isAllowlistedHit(relativeFile, snippet, allowlist)) {
        violations.push({ file: relativeFile, snippet });
      }
    }
  }
  if (violations.length > 0) {
    const details = violations.map((hit) => `${hit.file}: ${hit.snippet}`).join('\n');
    throw new Error(`Unexpected hardcoded style values:\n${details}`);
  }
};
