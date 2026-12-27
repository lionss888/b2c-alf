import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { assertCoreImport } from '../test/assert-core-import';
import { ChannelTabBar } from './channel-tab-bar';

const items = [
  { id: 'home', label: 'Главная', mark: 'Г' },
  { id: 'pay', label: 'Платежи', mark: 'П' },
];

const itemsWithIcon = [
  { id: 'home', label: 'Главная', mark: 'Г', icon: <span data-test-id="home-icon">icon</span> },
  { id: 'pay', label: 'Платежи', mark: 'П' },
];

describe('ChannelTabBar', () => {
  it('renders Core tabs and reports selection', async () => {
    const handleChange = vi.fn();
    render(<ChannelTabBar items={items} selectedId="home" onChange={handleChange} />);
    expect(screen.getByText('Главная')).toBeInTheDocument();
    expect(screen.getByText('Г')).toBeInTheDocument();
    await userEvent.click(screen.getByText('Платежи'));
    expect(handleChange).toHaveBeenCalledWith('pay');
  });

  it('prefers a provided icon over the text mark', () => {
    render(<ChannelTabBar items={itemsWithIcon} selectedId="home" onChange={vi.fn()} />);
    expect(document.querySelector('[data-test-id="home-icon"]')).not.toBeNull();
    expect(screen.queryByText('Г')).not.toBeInTheDocument();
  });

  it('consumes Core TabBar instead of copying it', () => {
    assertCoreImport('src/channel-tab-bar/channel-tab-bar.tsx', '@alfalab/core-components/tab-bar');
  });

  it('keeps the selected tab label on a primary text token', () => {
    const css = readFileSync(
      resolve(process.cwd(), 'src/channel-tab-bar/channel-tab-bar.module.css'),
      'utf8',
    );
    expect(css).toContain('--color-light-text-primary');
  });
});
