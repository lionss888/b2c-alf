import { axe } from 'vitest-axe';

/**
 * Fails when axe reports serious or critical violations on a rendered composition.
 */
export const assertNoSeriousAxeViolations = async (container: HTMLElement): Promise<void> => {
  const results = await axe(container);
  const blocking = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  if (blocking.length > 0) {
    const details = blocking
      .map((violation) => `${violation.id}: ${violation.help} (${violation.impact})`)
      .join('\n');
    throw new Error(`Serious accessibility violations:\n${details}`);
  }
};
