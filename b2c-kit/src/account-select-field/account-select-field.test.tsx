import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { assertCoreImport } from '../test/assert-core-import';
import { PHONE_VIEWPORT, setTestViewport } from '../test/viewport';
import { AccountSelectField } from './account-select-field';

const options = [
  { id: 'acc-1', type: 'account' as const, text: 'Текущий счёт', amount: 150000 },
  { id: 'card-1', type: 'card' as const, text: 'Дебетовая карта', amount: 32000 },
];

describe('AccountSelectField', () => {
  it('renders the Core account select label', () => {
    render(<AccountSelectField options={options} selected="acc-1" onChange={vi.fn()} />);
    expect(screen.getAllByText('Счёт или карта').length).toBeGreaterThan(0);
    expect(screen.getByText('Текущий счёт')).toBeInTheDocument();
  });

  it('reports the chosen account through onChange', async () => {
    const handleChange = vi.fn();
    render(
      <AccountSelectField
        label="Откуда списать"
        options={options}
        selected="acc-1"
        onChange={handleChange}
      />,
    );
    expect(screen.getAllByText('Откуда списать').length).toBeGreaterThan(0);
    await userEvent.click(screen.getByText('Текущий счёт'));
    await userEvent.click(screen.getByText('Дебетовая карта'));
    expect(handleChange).toHaveBeenCalledWith('card-1');
  });

  it('consumes Core AccountSelect instead of copying it', () => {
    assertCoreImport(
      'src/account-select-field/account-select-field.tsx',
      '@alfalab/core-components/account-select',
    );
  });

  it('lets the Core account select shrink to the phone width', () => {
    setTestViewport(PHONE_VIEWPORT);
    expect(window.innerWidth).toBe(PHONE_VIEWPORT.width);
    const { container } = render(
      <AccountSelectField options={options} selected="acc-1" onChange={vi.fn()} />,
    );
    const field = container.querySelector('[class*="field"]');
    const css = readFileSync(
      resolve(process.cwd(), 'src/account-select-field/account-select-field.module.css'),
      'utf8',
    );
    expect(field).not.toBeNull();
    expect(css).toContain('min-width: 0');
    expect(css).toContain('max-width: 100%');
    expect(css).toContain('--color-light-text-primary');
  });
});
