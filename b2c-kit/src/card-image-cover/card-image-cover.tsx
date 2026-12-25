import { useEffect, useState, type FC } from 'react';
import { CardImage } from '@alfalab/core-components/card-image';
import { toSafeSvgDataUri } from '../svg-sanitize/sanitize-svg-markup';

const FALLBACK_MARKUP =
  '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" rx="20" fill="#1B1F3B"/><rect x="24" y="28" width="44" height="32" rx="6" fill="#D4B46A"/><circle cx="248" cy="148" r="22" fill="#EF3124"/><circle cx="276" cy="148" r="22" fill="#FF6B4A" fill-opacity="0.85"/></svg>';
const FALLBACK_SRC = toSafeSvgDataUri(FALLBACK_MARKUP);

export type CardImageCoverProps = {
  cardId?: string;
  width?: number;
  dataTestId?: string;
};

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
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      if (!isImageReady) {
        setHasImageError(true);
      }
    }, 1200);
    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [isImageReady]);
  if (hasImageError) {
    return (
      <img
        alt=""
        className="card-image-fallback"
        data-test-id={dataTestId}
        src={FALLBACK_SRC}
        width={width}
        height={Math.round(width * 0.63)}
      />
    );
  }
  return (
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
  );
};
