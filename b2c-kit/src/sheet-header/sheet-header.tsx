import type { FC, ReactNode } from 'react';
import { NavigationBarPrivate } from '@alfalab/core-components/navigation-bar-private';
import { useRepairCoreA11y } from '../a11y/use-repair-core-a11y';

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
}) => {
  const hostRef = useRepairCoreA11y();
  return (
    <div ref={hostRef} style={{ display: 'contents' }}>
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
    </div>
  );
};
