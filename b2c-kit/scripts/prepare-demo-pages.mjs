import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const demoDirectory = resolve('dist-demo');
const indexFile = resolve(demoDirectory, 'index.html');

if (!existsSync(indexFile)) {
  throw new Error('Demo build is missing dist-demo/index.html');
}

copyFileSync(indexFile, resolve(demoDirectory, '404.html'));
writeFileSync(resolve(demoDirectory, '.nojekyll'), '');
