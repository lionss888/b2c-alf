import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { assertCoreImport } from '../test/assert-core-import';
import { BankCardField } from './bank-card-field';

describe('BankCardField', () => {
  it('renders the Core bank card input', () => {
    render(<BankCardField value="" onChange={vi.fn()} />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('forwards typed digits through onChange', async () => {
    const handleChange = vi.fn();
    render(<BankCardField value="" onChange={handleChange} />);
    await userEvent.type(screen.getByRole('textbox'), '4');
    expect(handleChange).toHaveBeenCalled();
    expect(handleChange.mock.calls[0]?.[0]).toContain('4');
  });

  it('consumes Core BankCard instead of copying it', () => {
    assertCoreImport(
      'src/bank-card-field/bank-card-field.tsx',
      '@alfalab/core-components/bank-card',
    );
  });
});
