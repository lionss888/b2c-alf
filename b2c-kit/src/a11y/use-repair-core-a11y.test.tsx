import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useRepairCoreA11y } from './use-repair-core-a11y';

const Probe = ({ label }: { label: string }) => {
  const ref = useRepairCoreA11y({ comboboxLabel: label });
  return (
    <div ref={ref}>
      <div role="combobox" aria-expanded="false" aria-controls="probe-menu" />
      <div id="probe-menu" />
    </div>
  );
};

describe('useRepairCoreA11y', () => {
  it('repairs Core markup after mount and after a later update', async () => {
    const { container, rerender, unmount } = render(<Probe label="Счёт" />);
    expect(container.querySelector('[role="combobox"]')?.getAttribute('aria-label')).toBe('Счёт');
    const host = container.firstElementChild as HTMLElement;
    host.insertAdjacentHTML('beforeend', '<svg role="img"></svg>');
    await Promise.resolve();
    expect(host.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
    rerender(<Probe label="Карта" />);
    const combobox = container.querySelector('[role="combobox"]');
    combobox?.removeAttribute('aria-label');
    await Promise.resolve();
    expect(combobox?.getAttribute('aria-label')).toBe('Карта');
    unmount();
  });

  it('skips repair when the host node is missing', () => {
    const MissingHost = () => {
      useRepairCoreA11y();
      return null;
    };
    expect(() => render(<MissingHost />)).not.toThrow();
  });
});
