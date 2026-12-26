import type { FC } from 'react';
import styles from './back-icon.module.css';

/**
 * Simple back glyph for the screen header preset.
 * strokeWidth 2 has no Core token and stays an explicit drawing value.
 */
export const BackIcon: FC = () => (
  <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M15 6 9 12l6 6" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);
