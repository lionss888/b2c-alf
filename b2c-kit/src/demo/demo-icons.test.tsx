import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  CopiedIcon,
  CopyIcon,
  FocusTabIcon,
  HomeTabIcon,
  MoreTabIcon,
  PayTabIcon,
  RetailTabIcon,
  SheetsTabIcon,
  StepsTabIcon,
  StudioTabIcon,
} from './demo-icons';

describe('demo icons', () => {
  it('renders every local glyph used by the gallery and copy control', () => {
    const { container } = render(
      <>
        <HomeTabIcon />
        <PayTabIcon />
        <MoreTabIcon />
        <StudioTabIcon />
        <RetailTabIcon />
        <FocusTabIcon />
        <SheetsTabIcon />
        <StepsTabIcon />
        <CopyIcon />
        <CopiedIcon />
      </>,
    );
    expect(container.querySelectorAll('svg')).toHaveLength(10);
  });
});
