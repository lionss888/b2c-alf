import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { VariantStudio } from './variant-studio';
import { useReportScreen } from './demo-screen';
import type { FC } from 'react';

const SilentReporter: FC = () => {
  useReportScreen({ title: 'Тихий экран', compositionIds: ['cover'], contentLines: ['Обложка'] });
  return <p>silent</p>;
};

describe('demo screen reporter', () => {
  it('does nothing when a variant has no screen listener', () => {
    render(<VariantStudio />);
    expect(document.querySelector('.studio')).not.toBeNull();
  });

  it('skips the optional reporter callback when it is omitted', () => {
    render(<SilentReporter />);
    expect(document.body.textContent).toContain('silent');
  });

  it('reports the current screen to the listener', () => {
    const handleScreenChange = vi.fn();
    render(<VariantStudio onScreenChange={handleScreenChange} />);
    expect(handleScreenChange).toHaveBeenCalled();
  });
});
