const DEFAULT_SCAN_BUTTON_LABEL = 'Сканировать карту';

export type RepairCoreA11yOptions = {
  comboboxLabel?: string;
  imageAlt?: string;
  scanButtonLabel?: string;
};

const hasAccessibleName = (element: Element): boolean => {
  if (element.getAttribute('aria-label')?.trim()) {
    return true;
  }
  if (element.getAttribute('aria-labelledby')?.trim()) {
    return true;
  }
  if (element.getAttribute('title')?.trim()) {
    return true;
  }
  return Boolean(element.querySelector('title')?.textContent?.trim());
};

const buttonName = (button: HTMLButtonElement): string => {
  const labelledBy = button.getAttribute('aria-labelledby');
  if (labelledBy) {
    const label = labelledBy
      .split(/\s+/)
      .map((id) => button.ownerDocument.getElementById(id)?.textContent ?? '')
      .join(' ')
      .trim();
    if (label) {
      return label;
    }
  }
  return (
    button.getAttribute('aria-label')?.trim() ||
    button.getAttribute('title')?.trim() ||
    button.textContent?.replace(/\s+/g, ' ').trim() ||
    ''
  );
};

/**
 * Applies kit-level accessibility repairs on published Core markup.
 * Core stays a dependency: the kit names controls and hides decorative icons.
 */
export const repairCoreA11y = (root: HTMLElement, options: RepairCoreA11yOptions = {}): void => {
  const scanButtonLabel = options.scanButtonLabel ?? DEFAULT_SCAN_BUTTON_LABEL;

  for (const svg of Array.from(root.querySelectorAll('svg'))) {
    if (hasAccessibleName(svg) || svg.getAttribute('aria-hidden') === 'true') {
      continue;
    }
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    if (svg.getAttribute('role') === 'img') {
      svg.removeAttribute('role');
    }
  }

  for (const button of Array.from(root.querySelectorAll('button'))) {
    if (buttonName(button)) {
      continue;
    }
    if (button.className.includes('usePhoto')) {
      button.setAttribute('aria-label', scanButtonLabel);
    }
  }

  for (const image of Array.from(root.querySelectorAll('img'))) {
    if (image.hasAttribute('alt') || image.getAttribute('role') === 'presentation') {
      continue;
    }
    image.setAttribute('alt', options.imageAlt ?? '');
  }

  if (options.comboboxLabel) {
    for (const combobox of Array.from(root.querySelectorAll('[role="combobox"]'))) {
      if (!hasAccessibleName(combobox)) {
        combobox.setAttribute('aria-label', options.comboboxLabel);
      }
    }
  }

  for (const labelled of Array.from(root.querySelectorAll('[aria-controls]'))) {
    const controlsId = labelled.getAttribute('aria-controls');
    if (controlsId && !root.ownerDocument.getElementById(controlsId)) {
      labelled.removeAttribute('aria-controls');
    }
  }

  const seenIds = new Set<string>();
  for (const element of Array.from(root.querySelectorAll('[id]'))) {
    const id = element.id;
    if (!id) {
      continue;
    }
    if (seenIds.has(id)) {
      element.removeAttribute('id');
      continue;
    }
    seenIds.add(id);
  }
};
