import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  B2C_CARD_CHIP,
  B2C_CARD_FACE,
  B2C_CARD_MARK_SECONDARY,
  CORE_ACCENT_PRIMARY_VALUE,
  buildCardCoverMarkup,
  buildCardCoverSrc,
} from './b2c-card-colors';

describe('b2c card colors', () => {
  it('keeps declared token values aligned with kit CSS', () => {
    const tokensCss = readFileSync(
      resolve(process.cwd(), 'src/channel-theme/b2c-tokens.css'),
      'utf8',
    );
    expect(tokensCss).toContain(`--b2c-card-face: ${B2C_CARD_FACE}`);
    expect(tokensCss).toContain(`--b2c-card-chip: ${B2C_CARD_CHIP}`);
    expect(tokensCss).toContain(`--b2c-card-mark-secondary: ${B2C_CARD_MARK_SECONDARY}`);
  });

  it('builds a ProductCover data URI from the declared token values', () => {
    const markup = buildCardCoverMarkup();
    expect(markup).toContain(`fill="${B2C_CARD_FACE}"`);
    expect(markup).toContain(`fill="${B2C_CARD_CHIP}"`);
    expect(markup).toContain(`fill="${CORE_ACCENT_PRIMARY_VALUE}"`);
    expect(markup).toContain(`fill="${B2C_CARD_MARK_SECONDARY}"`);
    expect(markup).toContain('fill-opacity="0.85"');
    expect(buildCardCoverSrc()).toContain('data:image/svg+xml');
  });
});
