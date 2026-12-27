import { useEffect, type FC, type ReactNode } from 'react';
import { BottomSheet } from '@alfalab/core-components/bottom-sheet';
import { SheetHeader } from '../sheet-header/sheet-header';

export type DemoSheetProps = {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
};

const nameOpenDialog = (title: string): void => {
  for (const dialog of Array.from(document.querySelectorAll('[role="dialog"]'))) {
    if (
      dialog.getAttribute('aria-label') ||
      dialog.getAttribute('aria-labelledby') ||
      dialog.getAttribute('title')
    ) {
      continue;
    }
    dialog.setAttribute('aria-label', title);
  }
};

/**
 * Bottom sheet host that keeps the kit sheet header inside a Core sheet.
 */
export const DemoSheet: FC<DemoSheetProps> = ({ open, title, subtitle, onClose, children }) => {
  useEffect(() => {
    if (!open) {
      return undefined;
    }
    nameOpenDialog(title);
    const observer = new MutationObserver(() => {
      nameOpenDialog(title);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
    };
  }, [open, title]);

  return (
    <BottomSheet open={open} onClose={onClose} hasCloser={false}>
      <SheetHeader title={title} subtitle={subtitle} onClose={onClose} />
      <div className="sheet-body">{children}</div>
    </BottomSheet>
  );
};
