import type { ChangeEvent, FC } from 'react';
import { BankCard } from '@alfalab/core-components/bank-card';

export type BankCardFieldProps = {
  value: string;
  onChange: (value: string) => void;
  dataTestId?: string;
};

/**
 * Card or account input that consumes Core BankCard.
 */
export const BankCardField: FC<BankCardFieldProps> = ({
  value,
  onChange,
  dataTestId = 'bank-card-field',
}) => {
  const handleChange = (_event: ChangeEvent<HTMLInputElement>, payload: { value: string }): void => {
    onChange(payload.value);
  };
  return <BankCard value={value} onChange={handleChange} dataTestId={dataTestId} />;
};
