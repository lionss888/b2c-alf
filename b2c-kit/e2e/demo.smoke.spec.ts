import { expect, test } from '@playwright/test';

const GALLERY_TITLE = 'демонстрационная версия B2C Kit for Core.';

test.describe('kit demo smoke', () => {
  test('opens the gallery with channel rules and click theme tokens', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: GALLERY_TITLE })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Правила канала' })).toBeVisible();
    const textPrimary = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--color-light-text-primary').trim(),
    );
    expect(textPrimary.length).toBeGreaterThan(0);
  });

  test('switches the five gallery tabs', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('tab', { name: 'Розничный телефон' }).click();
    await expect(page.getByRole('heading', { name: 'На экране: Главная' })).toBeVisible();
    await page.getByRole('tab', { name: 'Один блок за раз' }).click();
    await expect(page.getByRole('heading', { name: 'На экране: Карта' })).toBeVisible();
    await page.getByRole('tab', { name: 'Главная и шторки' }).click();
    await expect(page.getByRole('button', { name: 'Оплатить' })).toBeVisible();
    await page.getByRole('tab', { name: 'Сценарий шагами' }).click();
    await expect(page.getByRole('button', { name: 'Перейти к платежу' })).toBeVisible();
    await page.getByRole('tab', { name: 'Студия превью' }).click();
    await expect(page.getByRole('heading', { name: 'Обложка продукта' })).toBeVisible();
  });

  test('walks the retail home, payment, and account select', async ({ page }) => {
    await page.goto('/?variant=retail');
    await expect(page.getByRole('tab', { name: 'Розничный телефон' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.getByText('Главная').first()).toBeVisible();
    await expect(page.getByText('Платежи')).toBeVisible();
    await page.getByText('Платежи').click();
    await expect(page.getByText('Откуда списать').first()).toBeVisible();
  });

  test('opens a sheet with the kit sheet header', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('tab', { name: 'Главная и шторки' }).click();
    await page.getByRole('button', { name: 'Оплатить' }).click();
    await expect(page.getByText('Платёж').first()).toBeVisible();
    await expect(page.locator('[data-test-id="sheet-header-closer"]')).toBeVisible();
  });

  test('walks the three wizard steps', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('tab', { name: 'Сценарий шагами' }).click();
    await page.getByRole('button', { name: 'Перейти к платежу' }).click();
    await expect(page.getByRole('button', { name: 'Проверить перевод' })).toBeVisible();
    await page.getByRole('button', { name: 'Проверить перевод' }).click();
    await expect(page.getByRole('button', { name: 'Открыть квитанцию' })).toBeVisible();
  });

  test('keeps the phone shell on a 390 viewport and the gallery on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/?variant=retail');
    await page.getByText('Платежи').click();
    const accountSelect = page.locator('[data-test-id="account-select-field"]');
    await expect(accountSelect).toBeVisible();
    const fieldBox = await accountSelect.boundingBox();
    expect(fieldBox).not.toBeNull();
    expect(fieldBox!.width).toBeLessThanOrEqual(390);

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Правила канала' })).toBeVisible();
    await expect(page.locator('.phone')).toBeVisible();
  });
});
