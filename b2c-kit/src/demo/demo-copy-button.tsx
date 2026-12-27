import { useEffect, useState, type FC } from 'react';
import { Button } from '@alfalab/core-components/button';
import { IconButton } from '@alfalab/core-components/icon-button';
import { copyTextToClipboard } from './demo-copy-text';
import { CopiedIcon, CopyIcon } from './demo-icons';

const COPIED_RESET_MS = 1600;

export type DemoCopyButtonProps = {
  text: string;
  label: string;
  caption?: string;
  copiedLabel?: string;
  dataTestId?: string;
};

/**
 * Copy control. A visible caption is shown when the operator needs the payload name.
 */
export const DemoCopyButton: FC<DemoCopyButtonProps> = ({
  text,
  label,
  caption,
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
  const accessibleName = isCopied ? copiedLabel : label;
  if (caption) {
    return (
      <Button
        aria-label={accessibleName}
        className="studio-copy"
        view="secondary"
        size={32}
        leftAddons={isCopied ? <CopiedIcon /> : <CopyIcon />}
        onClick={() => {
          void handleCopy();
        }}
        dataTestId={dataTestId}
      >
        {isCopied ? copiedLabel : caption}
      </Button>
    );
  }
  return (
    <IconButton
      aria-label={accessibleName}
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
