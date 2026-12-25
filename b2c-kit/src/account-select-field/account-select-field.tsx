import type { FC } from 'react';
import { AccountSelect } from '@alfalab/core-components/account-select';
import type { AccountSelectOption } from '@alfalab/core-components/account-select';
import styles from './account-select-field.module.css';

export type AccountSelectFieldProps = {
  options: AccountSelectOption[];
  selected: string | null;
  onChange: (selected: string | null) => void;
  label?: string;
  dataTestId?: string;
};

/**
 * Account or card picker that consumes Core AccountSelect.
 */
export const AccountSelectField: FC<AccountSelectFieldProps> = ({
  options,
  selected,
  onChange,
  label = 'Счёт или карта',
  dataTestId = 'account-select-field',
}) => (
  <AccountSelect
    className={styles.field}
    block={true}
    label={label}
    options={options}
    selected={selected}
    onChange={({ selected: nextSelected }) => {
      onChange(nextSelected);
    }}
    dataTestId={dataTestId}
  />
);
