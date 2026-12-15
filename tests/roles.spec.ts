import { test, expect } from '@playwright/test';

test.describe('sales user', () => {
  test.use({ storageState: 'playwright/.auth/sales.json' });

  test('can open sales orders', async ({ page }) => {
    await page.goto('/app/sales-order');
    await expect(page).toHaveURL(/sales-order/);
  });
});

test.describe('stock user', () => {
  test.use({ storageState: 'playwright/.auth/stock.json' });

  test('can open stock entries', async ({ page }) => {
    await page.goto('/app/stock-entry');
    await expect(page).toHaveURL(/stock-entry/);
  });
});