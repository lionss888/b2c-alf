import { useEffect, useState } from 'react';

export const GALLERY_MOBILE_QUERY = '(max-width: 840px)';

export type GalleryPane = 'screen' | 'copy';

const readMobileMatch = (): boolean => window.matchMedia(GALLERY_MOBILE_QUERY).matches;

/**
 * Tracks the phone gallery breakpoint so copy data can leave the screen canvas.
 */
export const useGalleryMobile = (): boolean => {
  const [isMobile, setIsMobile] = useState(readMobileMatch);
  useEffect(() => {
    const mediaQueryList = window.matchMedia(GALLERY_MOBILE_QUERY);
    const handleChange = (): void => {
      setIsMobile(mediaQueryList.matches);
    };
    handleChange();
    mediaQueryList.addEventListener('change', handleChange);
    return () => {
      mediaQueryList.removeEventListener('change', handleChange);
    };
  }, []);
  return isMobile;
};
