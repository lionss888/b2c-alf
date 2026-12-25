import type { FC, ReactNode } from 'react';

type TabIconProps = {
  mark: string;
  icon?: ReactNode;
};

/**
 * Local SVG or text mark used as a TabBar icon without CDNIcon.
 */
export const TabIcon: FC<TabIconProps> = ({ mark, icon }) => {
  if (icon) {
    return <span aria-hidden="true">{icon}</span>;
  }
  return <span aria-hidden="true">{mark}</span>;
};
