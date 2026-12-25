import { useEffect, useState, type FC } from 'react';
import { IconButton } from '@alfalab/core-components/icon-button';
import { copyTextToClipboard } from './demo-copy-text';
import { CopiedIcon, CopyIcon } from './demo-icons';

const COPIED_RESET_MS = 1600;

export type DemoCopyButtonProps = {
  text: string;
  label: string;
  copiedLabel?: string;
  dataTestId?: string;
};

/**
 * Icon-only copy control. Visible caption is forbidden.
 */
export const DemoCopyButton: FC<DemoCopyButtonProps> = ({
  text,
  label,
  copiedLabel = 'Скопировано',
  dataTestId = 'demo-copy',
}) => {
  const [isCopied, setIsCopied] = useState(false);
  useEffect(() => {
    if (!isCopied) {
      return undefined;
    }
    const timeoutId = window.setTimeout(() => {
      setIsCopied(false);
    }, COPIED_RESET_MS);
    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [isCopied]);
  const handleCopy = async (): Promise<void> => {
    const didCopy = await copyTextToClipboard(text);
    if (didCopy) {
      setIsCopied(true);
    }
  };
  return (
    <IconButton
      aria-label={isCopied ? copiedLabel : label}
      className="studio-copy"
      icon={isCopied ? <CopiedIcon /> : <CopyIcon />}
      view="transparent"
      size={48}
      onClick={() => {
        void handleCopy();
      }}
      dataTestId={dataTestId}
    />
  );
};
