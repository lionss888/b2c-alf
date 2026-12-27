import { useLayoutEffect, useRef, type RefObject } from 'react';
import { repairCoreA11y, type RepairCoreA11yOptions } from './repair-core-a11y';

/**
 * Keeps Core markup accessible after paint and after later Core DOM updates.
 */
export const useRepairCoreA11y = (
  options: RepairCoreA11yOptions = {},
): RefObject<HTMLDivElement> => {
  const ref = useRef<HTMLDivElement>(null);
  const { comboboxLabel, imageAlt, scanButtonLabel } = options;

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) {
      return undefined;
    }
    const applyRepair = (): void => {
      observer.disconnect();
      repairCoreA11y(root, { comboboxLabel, imageAlt, scanButtonLabel });
      observer.observe(root, {
        subtree: true,
        childList: true,
        attributes: true,
      });
    };
    const observer = new MutationObserver(applyRepair);
    applyRepair();
    return () => {
      observer.disconnect();
    };
  }, [comboboxLabel, imageAlt, scanButtonLabel]);

  return ref;
};
