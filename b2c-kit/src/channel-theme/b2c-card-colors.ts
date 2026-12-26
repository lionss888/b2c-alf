/**
 * Declared B2C card drawing values. CSS tokens in b2c-tokens.css are the page source.
 * ProductCover img cannot see page CSS variables, so data URI assembly uses these values.
 */
export const B2C_CARD_FACE = '#1b1f3b';
export const B2C_CARD_CHIP = '#d4b46a';
export const B2C_CARD_MARK_SECONDARY = '#ff6b4a';

/**
 * Pin value of Core `--color-light-accent-primary` in vars 11.6.1 bluetint.
 */
export const CORE_ACCENT_PRIMARY_VALUE = '#ef3124';

/**
 * Builds the decorative card drawing used as a ProductCover image source.
 */
export const buildCardCoverMarkup = (): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" rx="20" fill="${B2C_CARD_FACE}"/><rect x="24" y="28" width="44" height="32" rx="6" fill="${B2C_CARD_CHIP}"/><circle cx="248" cy="148" r="22" fill="${CORE_ACCENT_PRIMARY_VALUE}"/><circle cx="276" cy="148" r="22" fill="${B2C_CARD_MARK_SECONDARY}" fill-opacity="0.85"/></svg>`;

/**
 * Data URI for ProductCover. Core renders this as img, so fills are resolved token values.
 */
export const buildCardCoverSrc = (): string =>
  `data:image/svg+xml;utf8,${encodeURIComponent(buildCardCoverMarkup())}`;
