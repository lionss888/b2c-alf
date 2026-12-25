import type { FC } from 'react';
import { ProductCover } from '@alfalab/core-components/product-cover';

export type ProductCoverCardProps = {
  cardholderName: string;
  cardNumber: number;
  imageSrc: string;
  size?: 16 | 32 | 40 | 48 | 96 | 128 | 164;
  dataTestId?: string;
};

/**
 * Product cover card that consumes Core ProductCover.Single.
 */
export const ProductCoverCard: FC<ProductCoverCardProps> = ({
  cardholderName,
  cardNumber,
  imageSrc,
  size = 96,
  dataTestId = 'product-cover-card',
}) => (
  <div data-test-id={dataTestId}>
    <ProductCover.Single
      size={size}
      cardholderName={cardholderName}
      cardNumber={cardNumber}
      imageProps={{ src: imageSrc }}
    />
  </div>
);
