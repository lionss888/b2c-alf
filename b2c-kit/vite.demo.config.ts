import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const toViteBase = (pagesBasePath: string | undefined): string => {
  const trimmedPath = pagesBasePath?.trim() ?? '';
  if (trimmedPath === '' || trimmedPath === '/') {
    return '/';
  }
  const withLeadingSlash = trimmedPath.startsWith('/') ? trimmedPath : `/${trimmedPath}`;
  return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`;
};

export default defineConfig({
  base: toViteBase(process.env.GITHUB_PAGES_BASE_PATH),
  plugins: [react()],
  build: {
    outDir: 'dist-demo',
    emptyOutDir: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
});
