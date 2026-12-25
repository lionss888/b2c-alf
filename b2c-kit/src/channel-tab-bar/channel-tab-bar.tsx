import type { FC, ReactNode } from 'react';
import { TabBar } from '@alfalab/core-components/tab-bar';
import { TabIcon } from './tab-icon';

export type ChannelTabItem = {
  id: string;
  label: string;
  mark: string;
  icon?: ReactNode;
};

export type ChannelTabBarProps = {
  items: ChannelTabItem[];
  selectedId: string;
  onChange: (id: string) => void;
  dataTestId?: string;
};

/**
 * Channel tab bar that consumes Core TabBar.
 */
export const ChannelTabBar: FC<ChannelTabBarProps> = ({
  items,
  selectedId,
  onChange,
  dataTestId = 'channel-tab-bar',
}) => {
  return (
    <TabBar border={true} selectedId={selectedId} onChange={onChange} dataTestId={dataTestId}>
      {items.map((item) => (
        <TabBar.Tab
          key={item.id}
          id={item.id}
          label={item.label}
          icon={<TabIcon mark={item.mark} icon={item.icon} />}
        />
      ))}
    </TabBar>
  );
};
