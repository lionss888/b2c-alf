import type { FC, ReactNode } from 'react';
import { ChannelTabBar } from '../channel-tab-bar/channel-tab-bar';
import type { ChannelTabItem } from '../channel-tab-bar/channel-tab-bar';
import { ScreenHeader } from '../screen-header/screen-header';

export type DemoPhoneProps = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  tabItems?: ChannelTabItem[];
  tabId?: string;
  onTabChange?: (id: string) => void;
  children: ReactNode;
};

/**
 * Phone shell: screen header, scroll body, optional channel tab bar.
 */
export const DemoPhone: FC<DemoPhoneProps> = ({
  title,
  subtitle,
  onBack,
  tabItems,
  tabId,
  onTabChange,
  children,
}) => (
  <div className="phone">
    <ScreenHeader title={title} subtitle={subtitle} onBack={onBack} />
    <div className="phone-body">{children}</div>
    {tabItems && tabId && onTabChange ? (
      <div className="phone-tab">
        <ChannelTabBar items={tabItems} selectedId={tabId} onChange={onTabChange} />
      </div>
    ) : null}
  </div>
);
