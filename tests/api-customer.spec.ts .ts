import { test, expect } from '../fixtures/erp.fixture';

test('customer created via API shows in the UI', async ({ page, customer }) => {
  await page.goto(`/app/customer/${encodeURIComponent(customer.name)}`);
  await expect(page.getByText(customer.customer_name).first()).toBeVisible();
});