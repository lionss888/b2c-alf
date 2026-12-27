import type { FC, ReactNode } from 'react';
import { TabBar } from '@alfalab/core-components/tab-bar';
import { useRepairCoreA11y } from '../a11y/use-repair-core-a11y';
import styles from './channel-tab-bar.module.css';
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
  const hostRef = useRepairCoreA11y();
  return (
    <div ref={hostRef} style={{ display: 'contents' }}>
      <TabBar
        className={styles.bar}
        border={true}
        selectedId={selectedId}
        onChange={onChange}
        dataTestId={dataTestId}
      >
        {items.map((item) => (
          <TabBar.Tab
            key={item.id}
            id={item.id}
            label={item.label}
            icon={<TabIcon mark={item.mark} icon={item.icon} />}
          />
        ))}
      </TabBar>
    </div>
  );
};
