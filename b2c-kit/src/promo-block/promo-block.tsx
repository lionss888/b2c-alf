import type { FC } from 'react';
import { Button } from '@alfalab/core-components/button';
import { Typography } from '@alfalab/core-components/typography';
import styles from './promo-block.module.css';

export type PromoBlockProps = {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
  dataTestId?: string;
};

/**
 * Promo composition on Core typography and button. haptic is not Promo.
 */
export const PromoBlock: FC<PromoBlockProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  dataTestId = 'promo-block',
}) => (
  <section className={styles.block} data-test-id={dataTestId}>
    <Typography.Title tag="h2" view="small">
      {title}
    </Typography.Title>
    <Typography.Text view="primary-medium">{description}</Typography.Text>
    <Button view="primary" onClick={onAction} dataTestId={`${dataTestId}-action`}>
      {actionLabel}
    </Button>
  </section>
);
