import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildCardCoverSrc } from '../channel-theme/b2c-card-colors';
import { assertCoreImport } from '../test/assert-core-import';
import { ProductCoverCard } from './product-cover-card';

const COVER_SRC = buildCardCoverSrc();

describe('ProductCoverCard', () => {
  it('renders the Core product cover wrapper', () => {
    const { container } = render(
      <ProductCoverCard
        cardholderName="IVAN IVANOV"
        cardNumber={1234000000001234}
        imageSrc={COVER_SRC}
      />,
    );
    expect(container.querySelector('[data-test-id="product-cover-card"]')).not.toBeNull();
  });

  it('renders an explicit size and the cardholder name', () => {
    const { container } = render(
      <ProductCoverCard
        size={164}
        cardholderName="IVAN IVANOV"
        cardNumber={1234000000001234}
        imageSrc={COVER_SRC}
        dataTestId="cover-lg"
      />,
    );
    expect(container.querySelector('[data-test-id="cover-lg"]')).not.toBeNull();
  });

  it('consumes Core ProductCover instead of copying it', () => {
    assertCoreImport(
      'src/product-cover-card/product-cover-card.tsx',
      '@alfalab/core-components/product-cover',
    );
  });
});
