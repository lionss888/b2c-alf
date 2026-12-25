import type { FC, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const iconProps: IconProps = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

/**
 * Home tab glyph for the channel tab bar.
 */
export const HomeTabIcon: FC = () => (
  <svg {...iconProps}>
    <path d="M4 11.5 12 4l8 7.5" />
    <path d="M7 10.5V20h10v-9.5" />
  </svg>
);

/**
 * Payments tab glyph for the channel tab bar.
 */
export const PayTabIcon: FC = () => (
  <svg {...iconProps}>
    <rect x="3.5" y="6" width="17" height="12" rx="2" />
    <path d="M3.5 10h17" />
  </svg>
);

/**
 * More tab glyph for the channel tab bar.
 */
export const MoreTabIcon: FC = () => (
  <svg {...iconProps}>
    <circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);

/**
 * Studio preview glyph: list beside a phone.
 */
export const StudioTabIcon: FC = () => (
  <svg {...iconProps}>
    <rect x="3.5" y="4.5" width="8" height="15" rx="1.5" />
    <path d="M5.5 8h4M5.5 11h4M5.5 14h3" />
    <rect x="13.5" y="4.5" width="7" height="15" rx="1.5" />
  </svg>
);

/**
 * Retail phone glyph.
 */
export const RetailTabIcon: FC = () => (
  <svg {...iconProps}>
    <rect x="7" y="3.5" width="10" height="17" rx="2" />
    <path d="M10 18.5h4" />
  </svg>
);

/**
 * Single-block focus glyph.
 */
export const FocusTabIcon: FC = () => (
  <svg {...iconProps}>
    <rect x="5" y="5" width="14" height="14" rx="2" />
    <path d="M8.5 12h7" />
  </svg>
);

/**
 * Home plus sheets glyph.
 */
export const SheetsTabIcon: FC = () => (
  <svg {...iconProps}>
    <rect x="4" y="7" width="16" height="12" rx="2" />
    <path d="M7 7V5.5A1.5 1.5 0 0 1 8.5 4h7A1.5 1.5 0 0 1 17 5.5V7" />
  </svg>
);

/**
 * Step scenario glyph.
 */
export const StepsTabIcon: FC = () => (
  <svg {...iconProps}>
    <circle cx="6" cy="7" r="1.6" />
    <circle cx="6" cy="12" r="1.6" />
    <circle cx="6" cy="17" r="1.6" />
    <path d="M10 7h8M10 12h8M10 17h6" />
  </svg>
);

/**
 * Clipboard glyph for the icon-only copy control.
 */
export const CopyIcon: FC = () => (
  <svg {...iconProps}>
    <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
    <path d="M15.5 8.5V6.5A2 2 0 0 0 13.5 4.5h-7A2 2 0 0 0 4.5 6.5v7A2 2 0 0 0 6.5 15.5h2" />
  </svg>
);

/**
 * Check glyph shown after a successful copy.
 */
export const CopiedIcon: FC = () => (
  <svg {...iconProps}>
    <path d="M5 12.5 9.5 17 19 7.5" />
  </svg>
);
