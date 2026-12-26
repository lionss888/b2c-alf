/**
 * Copies text through a temporary field when the Clipboard API is unavailable.
 */
const copyWithFallback = (text: string): boolean => {
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  // Off-screen helper: no Core spacing token for -9999px.
  field.style.left = '-9999px';
  document.body.appendChild(field);
  field.select();
  const isCopied = document.execCommand('copy');
  document.body.removeChild(field);
  return isCopied;
};

/**
 * Writes paste-ready text to the clipboard and reports success.
 */
export const copyTextToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyWithFallback(text);
  }
};
