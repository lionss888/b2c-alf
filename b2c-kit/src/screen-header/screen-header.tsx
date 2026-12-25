import type { FC, ReactNode } from 'react';
import { IconButton } from '@alfalab/core-components/icon-button';
import { NavigationBar } from '@alfalab/core-components/navigation-bar';
import { BackIcon } from './back-icon';

export type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightAddons?: ReactNode;
  dataTestId?: string;
};

/**
 * Channel screen header preset on Core NavigationBar.
 */
export const ScreenHeader: FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  onBack,
  rightAddons,
  dataTestId = 'screen-header',
}) => {
  const leftAddons = onBack ? (
    <IconButton aria-label="Назад" icon={BackIcon} onClick={onBack} dataTestId={`${dataTestId}-back`} />
  ) : undefined;
  return (
    <NavigationBar
      title={title}
      subtitle={subtitle}
      leftAddons={leftAddons}
      rightAddons={rightAddons}
      dataTestId={dataTestId}
    />
  );
};
