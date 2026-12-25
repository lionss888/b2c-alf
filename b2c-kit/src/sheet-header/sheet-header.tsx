import type { FC, ReactNode } from 'react';
import { NavigationBarPrivate } from '@alfalab/core-components/navigation-bar-private';

export type SheetHeaderProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  onBack?: () => void;
  onClose?: () => void;
  dataTestId?: string;
};

/**
 * Sheet header preset on Core NavigationBarPrivate.
 */
export const SheetHeader: FC<SheetHeaderProps> = ({
  title,
  subtitle,
  onBack,
  onClose,
  dataTestId = 'sheet-header',
}) => (
  <NavigationBarPrivate
    title={title}
    subtitle={subtitle}
    hasBackButton={Boolean(onBack)}
    onBack={onBack}
    hasCloser={Boolean(onClose)}
    onClose={onClose}
    view="mobile"
    dataTestId={dataTestId}
  />
);
