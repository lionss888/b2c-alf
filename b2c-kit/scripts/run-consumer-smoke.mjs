import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const kitRoot = process.cwd();
const consumerRoot = resolve(kitRoot, 'consumer-smoke');
const kitTarball = 'local-b2c-kit-0.1.0.tgz';

const run = (command, args, cwd) => {
  const result = spawnSync(command, args, {
    cwd,
    stdio: 'inherit',
    env: process.env,
  });
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} failed in ${cwd}`);
  }
};

const collectCoreCopies = (directory, copies) => {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolutePath = join(directory, entry.name);
    if (entry.isDirectory()) {
      collectCoreCopies(absolutePath, copies);
      continue;
    }
    if (entry.name !== 'package.json') {
      continue;
    }
    const packageJson = JSON.parse(readFileSync(absolutePath, 'utf8'));
    if (packageJson.name === '@alfalab/core-components') {
      copies.push(absolutePath);
    }
  }
};

run('npm', ['run', 'build'], kitRoot);
run('npm', ['pack', '--pack-destination', consumerRoot], kitRoot);
run('npm', ['install'], consumerRoot);
run('npm', ['run', 'build'], consumerRoot);

const lsResult = spawnSync(
  'npm',
  [
    'ls',
    '@alfalab/core-components',
    '@alfalab/core-components-themes',
    '@alfalab/core-components-vars',
    '@alfalab/core-components-config',
    '@alfalab/core-components-stack-context',
  ],
  {
    cwd: consumerRoot,
    encoding: 'utf8',
  },
);

if (lsResult.status !== 0) {
  process.stdout.write(lsResult.stdout ?? '');
  process.stderr.write(lsResult.stderr ?? '');
  throw new Error('consumer npm ls failed');
}

const lsOutput = `${lsResult.stdout ?? ''}${lsResult.stderr ?? ''}`;
if (!lsOutput.includes('@alfalab/core-components@50.48.0')) {
  throw new Error('consumer Core pin must be 50.48.0');
}
if (!lsOutput.includes('@alfalab/core-components-themes@15.2.2')) {
  throw new Error('consumer themes pin must be 15.2.2');
}
if (!lsOutput.includes('@alfalab/core-components-vars@11.6.1')) {
  throw new Error('consumer vars pin must be 11.6.1');
}
if (!lsOutput.includes('@alfalab/core-components-config@1.1.0')) {
  throw new Error('consumer config pin must be 1.1.0');
}
if (!lsOutput.includes('@alfalab/core-components-stack-context@1.0.1')) {
  throw new Error('consumer stack-context pin must be 1.0.1');
}

const coreCopies = [];
collectCoreCopies(resolve(consumerRoot, 'node_modules'), coreCopies);
if (coreCopies.length !== 1) {
  throw new Error(
    `consumer must resolve one @alfalab/core-components copy, got ${coreCopies.length}`,
  );
}

console.log(`consumer smoke ok: ${kitTarball}`);
