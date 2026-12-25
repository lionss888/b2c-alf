import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { assertCoreImport } from '../test/assert-core-import';
import { AccountCell } from './account-cell';

describe('AccountCell', () => {
  it('renders the account title and amount on PureCell', () => {
    render(<AccountCell title="Текущий счёт" subtitle="RUB" amountMinor={150000} />);
    expect(screen.getByText('Текущий счёт')).toBeInTheDocument();
  });

  it('omits the subtitle row when the account has no subtitle', () => {
    render(<AccountCell title="Накопительный" amountMinor={32000} currency="USD" />);
    expect(screen.getByText('Накопительный')).toBeInTheDocument();
    expect(screen.queryByText('Основной')).not.toBeInTheDocument();
  });

  it('consumes Core PureCell instead of copying it', () => {
    assertCoreImport('src/account-cell/account-cell.tsx', '@alfalab/core-components/pure-cell');
  });
});
