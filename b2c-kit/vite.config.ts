import { existsSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const kitRoot = resolve(__dirname);
const distDirectory = resolve(kitRoot, 'dist');
const sourceDirectory = resolve(kitRoot, 'src');
const DECLARATION_EXTENSION = '.d.ts';
const SOURCE_EXTENSIONS = ['.ts', '.tsx', '.d.ts'] as const;
const EXCLUDED_SOURCE_PREFIXES = ['demo/', 'test/'] as const;
const TEST_FILE_PATTERN = /\.test\.(ts|tsx)$/;

const toPosixPath = (filePath: string): string => filePath.replace(/\\/g, '/');

const isExcludedDeclarationSource = (relativeSourcePath: string): boolean => {
  const posixPath = toPosixPath(relativeSourcePath);
  const hasExcludedPrefix = EXCLUDED_SOURCE_PREFIXES.some((prefix) => posixPath.startsWith(prefix));
  return hasExcludedPrefix || TEST_FILE_PATTERN.test(posixPath);
};

const hasLiveDeclarationSource = (declarationRelativePath: string): boolean => {
  const sourceStem = declarationRelativePath.slice(0, -DECLARATION_EXTENSION.length);
  return SOURCE_EXTENSIONS.some((extension) => {
    const relativeSourcePath = `${sourceStem}${extension}`;
    if (isExcludedDeclarationSource(relativeSourcePath)) {
      return false;
    }
    return existsSync(join(sourceDirectory, relativeSourcePath));
  });
};

const shouldKeepDeclarationFile = (relativePath: string): boolean =>
  relativePath.endsWith(DECLARATION_EXTENSION) && hasLiveDeclarationSource(relativePath);

const cleanDistEntry = (entryPath: string, relativePath: string): void => {
  const entryStats = statSync(entryPath);
  if (entryStats.isDirectory()) {
    cleanDistDirectory(entryPath, relativePath);
    return;
  }
  if (shouldKeepDeclarationFile(relativePath)) {
    return;
  }
  rmSync(entryPath, { force: true });
};

const cleanDistDirectory = (directoryPath: string, relativeDirectory: string): void => {
  if (!existsSync(directoryPath)) {
    return;
  }
  for (const entryName of readdirSync(directoryPath)) {
    const relativePath =
      relativeDirectory === '' ? entryName : `${relativeDirectory}/${entryName}`;
    cleanDistEntry(join(directoryPath, entryName), toPosixPath(relativePath));
  }
};

const removeEmptyDirectories = (directoryPath: string): void => {
  if (!existsSync(directoryPath)) {
    return;
  }
  for (const entryName of readdirSync(directoryPath)) {
    const entryPath = join(directoryPath, entryName);
    if (statSync(entryPath).isDirectory()) {
      removeEmptyDirectories(entryPath);
    }
  }
  if (directoryPath === distDirectory) {
    return;
  }
  if (readdirSync(directoryPath).length === 0) {
    rmSync(directoryPath, { recursive: true, force: true });
  }
};

const executeCleanKitDist = (): void => {
  if (!existsSync(distDirectory)) {
    return;
  }
  cleanDistDirectory(distDirectory, '');
  removeEmptyDirectories(distDirectory);
};

/** Clears stale dist files on library build and keeps fresh tsc declarations. */
const createCleanKitDistPlugin = (): Plugin => ({
  name: 'clean-kit-dist',
  apply: 'build',
  buildStart(): void {
    executeCleanKitDist();
  },
});

export default defineConfig({
  plugins: [react(), createCleanKitDistPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    watch: {
      usePolling: process.env.CHOKIDAR_USEPOLLING === 'true',
    },
  },
  build: {
    emptyOutDir: false,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
      fileName: 'index',
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        /^@alfalab\//,
      ],
    },
  },
});
