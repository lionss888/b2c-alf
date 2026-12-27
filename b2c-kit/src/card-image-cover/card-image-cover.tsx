import { useEffect, useState, type FC } from 'react';
import { CardImage } from '@alfalab/core-components/card-image';
import { useRepairCoreA11y } from '../a11y/use-repair-core-a11y';
import styles from './card-image-cover.module.css';

const CARD_IMAGE_READY_TIMEOUT_MS = 1200;
/**
 * Temporary hang workaround when CardImage emits neither onLoad nor onError.
 * Return date: 2027-03-26.
 */
const CARD_IMAGE_FALLBACK_ASPECT = 0.63;

export type CardImageCoverProps = {
  cardId?: string;
  width?: number;
  dataTestId?: string;
};

type CardImageFallbackProps = {
  width: number;
  dataTestId: string;
};

const CardImageFallback: FC<CardImageFallbackProps> = ({ width, dataTestId }) => (
  <span
    className={styles.fallback}
    data-test-id={dataTestId}
    style={{ width, height: Math.round(width * CARD_IMAGE_FALLBACK_ASPECT) }}
  >
    <svg
      className={styles.fallbackSvg}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 200"
      aria-hidden="true"
    >
      <rect className={styles.face} width="320" height="200" rx="20" />
      <rect className={styles.chip} x="24" y="28" width="44" height="32" rx="6" />
      <circle className={styles.markPrimary} cx="248" cy="148" r="22" />
      <circle className={styles.markSecondary} cx="276" cy="148" r="22" fillOpacity="0.85" />
    </svg>
  </span>
);

/**
 * Card image host that consumes Core CardImage.
 */
export const CardImageCover: FC<CardImageCoverProps> = ({
  cardId = 'RM',
  width = 160,
  dataTestId = 'card-image-cover',
}) => {
  const [hasImageError, setHasImageError] = useState(false);
  const [isImageReady, setIsImageReady] = useState(false);
  const hostRef = useRepairCoreA11y();
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      if (!isImageReady) {
        setHasImageError(true);
      }
    }, CARD_IMAGE_READY_TIMEOUT_MS);
    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [isImageReady]);
  if (hasImageError) {
    return (
      <div ref={hostRef} style={{ display: 'contents' }}>
        <CardImageFallback width={width} dataTestId={dataTestId} />
      </div>
    );
  }
  return (
    <div ref={hostRef} style={{ display: 'contents' }}>
      <CardImage
        cardId={cardId}
        width={width}
        layers="BACKGROUND,LOGO,PAYMENT_SYSTEM"
        dataTestId={dataTestId}
        onLoad={() => {
          setIsImageReady(true);
        }}
        onError={() => {
          setHasImageError(true);
        }}
      />
    </div>
  );
};
