import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { AIRBAR_OPEN_QUESTION } from './airbar-open-question';

describe('airbar open question', () => {
  it('keeps airbar unimplemented and documented', () => {
    expect(AIRBAR_OPEN_QUESTION).toContain('открытым вопросом');
    expect(readFileSync(resolve(process.cwd(), 'README.md'), 'utf8')).toContain('tab-bar-island');
  });
});
