import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const kitRoot = process.cwd();
const requiredFiles = ['dist/index.js', 'dist/index.d.ts', 'dist/index.css'];
const publicExports = [
  'ScreenHeader',
  'ScreenIntro',
  'SheetHeader',
  'ChannelTabBar',
  'AccountSelectField',
  'ProductCoverCard',
  'CardImageCover',
  'BankCardField',
  'AccountCell',
  'PromoBlock',
  'sanitizeSvgMarkup',
  'CLICK_THEME_NAME',
  'CLICK_PALETTE_NAME',
  'CORE_COMPONENTS_PIN',
  'CORE_THEMES_PIN',
  'CORE_VARS_PIN',
  'CORE_CONFIG_PIN',
  'CORE_STACK_CONTEXT_PIN',
  'AIRBAR_OPEN_QUESTION',
];

const missingFiles = requiredFiles.filter(
  (relativePath) => !existsSync(resolve(kitRoot, relativePath)),
);
if (missingFiles.length > 0) {
  throw new Error(`dist is missing required files:\n${missingFiles.join('\n')}`);
}

const packageJson = JSON.parse(readFileSync(resolve(kitRoot, 'package.json'), 'utf8'));
if (packageJson.exports?.['./index.css'] !== './dist/index.css') {
  throw new Error('package exports["./index.css"] must be ./dist/index.css');
}

const declaration = readFileSync(resolve(kitRoot, 'dist/index.d.ts'), 'utf8');
const missingExports = publicExports.filter((exportName) => !declaration.includes(exportName));
if (missingExports.length > 0) {
  throw new Error(`dist/index.d.ts is missing public exports:\n${missingExports.join('\n')}`);
}

const libraryBundle = readFileSync(resolve(kitRoot, 'dist/index.js'), 'utf8');
if (
  libraryBundle.includes('@alfalab/core-components/cdn-icon') ||
  libraryBundle.includes('CDNIcon')
) {
  throw new Error('dist/index.js must not include CDNIcon');
}

console.log('dist contract ok');
