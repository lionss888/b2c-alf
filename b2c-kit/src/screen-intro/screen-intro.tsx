import type { FC } from 'react';
import { AccountCell } from '../account-cell/account-cell';
import { CardImageCover } from '../card-image-cover/card-image-cover';
import styles from './screen-intro.module.css';

export type ScreenIntroProps = {
  title: string;
  subtitle?: string;
  amountMinor: number;
  currency?: 'RUB' | 'USD' | 'EUR';
  cardId?: string;
  dataTestId?: string;
};

/**
 * Default Intro section for Screen kit: AccountCell plus CardImageCover.
 */
export const ScreenIntro: FC<ScreenIntroProps> = ({
  title,
  subtitle,
  amountMinor,
  currency = 'RUB',
  cardId,
  dataTestId = 'screen-intro',
}) => (
  <section className={styles.intro} data-test-id={dataTestId}>
    <AccountCell
      title={title}
      subtitle={subtitle}
      amountMinor={amountMinor}
      currency={currency}
      dataTestId={`${dataTestId}-account`}
    />
    <CardImageCover cardId={cardId} dataTestId={`${dataTestId}-cover`} />
  </section>
);
