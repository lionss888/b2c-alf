import type { FC, ReactNode } from 'react';
import { BottomSheet } from '@alfalab/core-components/bottom-sheet';
import { SheetHeader } from '../sheet-header/sheet-header';

export type DemoSheetProps = {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
};

/**
 * Bottom sheet host that keeps the kit sheet header inside a Core sheet.
 */
export const DemoSheet: FC<DemoSheetProps> = ({ open, title, subtitle, onClose, children }) => (
  <BottomSheet open={open} onClose={onClose} hasCloser={false}>
    <SheetHeader title={title} subtitle={subtitle} onClose={onClose} />
    <div className="sheet-body">{children}</div>
  </BottomSheet>
);
