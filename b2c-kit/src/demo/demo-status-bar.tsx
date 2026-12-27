import { useEffect, useState, type FC, type ReactNode } from 'react';

const CLOCK_TICK_MS = 30_000;

/**
 * Formats a device clock as HH:MM for the demo status bar.
 */
export const formatDeviceClock = (date: Date): string => {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

const StatusGlyph: FC<{ children: ReactNode }> = ({ children }) => (
  <svg className="phone-status-icon" viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

const CellularIcon: FC = () => (
  <StatusGlyph>
    <rect x="3.5" y="15" width="3" height="5" rx="0.6" fill="currentColor" />
    <rect x="8.2" y="12" width="3" height="8" rx="0.6" fill="currentColor" />
    <rect x="12.9" y="9" width="3" height="11" rx="0.6" fill="currentColor" />
    <rect x="17.6" y="6" width="3" height="14" rx="0.6" fill="currentColor" />
  </StatusGlyph>
);

const WifiIcon: FC = () => (
  <StatusGlyph>
    <path
      d="M4.2 10.2a11.2 11.2 0 0 1 15.6 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M7.4 13.4a6.8 6.8 0 0 1 9.2 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M10.4 16.5a2.6 2.6 0 0 1 3.2 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="12" cy="19.2" r="1.15" fill="currentColor" />
  </StatusGlyph>
);

const BatteryIcon: FC = () => (
  <StatusGlyph>
    <rect
      x="2.8"
      y="7.6"
      width="16.2"
      height="8.8"
      rx="2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <rect x="19.4" y="10.2" width="1.8" height="3.6" rx="0.6" fill="currentColor" />
    <rect x="4.6" y="9.3" width="12.4" height="5.4" rx="1" fill="currentColor" />
  </StatusGlyph>
);

/**
 * Demo device status bar: live clock, network, Wi-Fi and battery.
 */
export const DemoStatusBar: FC = () => {
  const [clock, setClock] = useState(() => formatDeviceClock(new Date()));

  useEffect(() => {
    const tick = (): void => {
      setClock(formatDeviceClock(new Date()));
    };
    tick();
    const timerId = window.setInterval(tick, CLOCK_TICK_MS);
    return () => {
      window.clearInterval(timerId);
    };
  }, []);

  return (
    <div className="phone-status" data-test-id="phone-status" aria-hidden="true">
      <span className="phone-status-time">{clock}</span>
      <span className="phone-status-tray">
        <CellularIcon />
        <WifiIcon />
        <BatteryIcon />
      </span>
    </div>
  );
};
