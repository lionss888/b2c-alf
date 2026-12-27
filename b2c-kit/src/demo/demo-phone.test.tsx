import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DemoPhone } from './demo-phone';
import { DemoSheet } from './demo-sheet';

describe('DemoPhone', () => {
  it('renders a header without a tab bar when tabs are omitted', () => {
    render(
      <DemoPhone title="Карта" subtitle="По одному образцу">
        <p>Тело</p>
      </DemoPhone>,
    );
    expect(screen.getByText('Карта')).toBeInTheDocument();
    expect(screen.getByText('Тело')).toBeInTheDocument();
    expect(screen.queryByText('Главная')).not.toBeInTheDocument();
    expect(document.querySelector('[data-test-id="phone-status"]')).not.toBeNull();
    expect(document.querySelector('[data-test-id="phone-home"]')).not.toBeNull();
  });

  it('renders the channel tab bar when tab props are complete', async () => {
    const handleTabChange = vi.fn();
    render(
      <DemoPhone
        title="Главная"
        tabItems={[
          { id: 'home', label: 'Главная', mark: 'Г' },
          { id: 'pay', label: 'Платежи', mark: 'П' },
        ]}
        tabId="home"
        onTabChange={handleTabChange}
      >
        <p>Сводка</p>
      </DemoPhone>,
    );
    await userEvent.click(screen.getByText('Платежи'));
    expect(handleTabChange).toHaveBeenCalledWith('pay');
  });
});

describe('DemoSheet', () => {
  it('keeps sheet content hidden until the sheet is open', () => {
    const { rerender } = render(
      <DemoSheet open={false} title="Перевод" onClose={vi.fn()}>
        <p>Содержимое шторки</p>
      </DemoSheet>,
    );
    expect(screen.queryByText('Содержимое шторки')).not.toBeInTheDocument();
    rerender(
      <DemoSheet open={true} title="Перевод" subtitle="Куда зачислить" onClose={vi.fn()}>
        <p>Содержимое шторки</p>
      </DemoSheet>,
    );
    expect(screen.getByText('Содержимое шторки')).toBeInTheDocument();
    expect(screen.getByText('Перевод')).toBeInTheDocument();
    expect(document.querySelector('[role="dialog"]')?.getAttribute('aria-label')).toBe('Перевод');
  });

  it('keeps an already named dialog label', () => {
    const labelledDialog = document.createElement('div');
    labelledDialog.setAttribute('role', 'dialog');
    labelledDialog.setAttribute('aria-label', 'Уже назван');
    const labelledByDialog = document.createElement('div');
    labelledByDialog.setAttribute('role', 'dialog');
    labelledByDialog.setAttribute('aria-labelledby', 'sheet-title');
    const titledDialog = document.createElement('div');
    titledDialog.setAttribute('role', 'dialog');
    titledDialog.setAttribute('title', 'Заголовок');
    document.body.append(labelledDialog, labelledByDialog, titledDialog);
    render(
      <DemoSheet open={true} title="Перевод" onClose={vi.fn()}>
        <p>Содержимое шторки</p>
      </DemoSheet>,
    );
    expect(labelledDialog.getAttribute('aria-label')).toBe('Уже назван');
    expect(labelledByDialog.getAttribute('aria-label')).toBeNull();
    expect(titledDialog.getAttribute('aria-label')).toBeNull();
    labelledDialog.remove();
    labelledByDialog.remove();
    titledDialog.remove();
  });
});
