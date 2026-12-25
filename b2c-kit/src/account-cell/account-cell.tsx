import type { FC } from 'react';
import { Amount } from '@alfalab/core-components/amount';
import { PureCell } from '@alfalab/core-components/pure-cell';

export type AccountCellProps = {
  title: string;
  subtitle?: string;
  amountMinor: number;
  currency?: 'RUB' | 'USD' | 'EUR';
  dataTestId?: string;
};

/**
 * Account card preset assembled on Core PureCell.
 */
export const AccountCell: FC<AccountCellProps> = ({
  title,
  subtitle = '',
  amountMinor,
  currency = 'RUB',
  dataTestId = 'account-cell',
}) => (
  <PureCell direction="horizontal" verticalPadding="default" dataTestId={dataTestId}>
    <PureCell.Content>
      <PureCell.Main>
        <PureCell.Text
          titleColor="primary"
          valueColor="secondary"
          view="component-primary"
          value={<Amount value={amountMinor} minority={100} currency={currency} />}
        >
          {title}
        </PureCell.Text>
        {subtitle ? (
          <PureCell.Text titleColor="secondary" view="primary-small">
            {subtitle}
          </PureCell.Text>
        ) : null}
      </PureCell.Main>
    </PureCell.Content>
  </PureCell>
);
