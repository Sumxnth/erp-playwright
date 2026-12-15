import { test, expect } from '../fixtures/erp.fixture';

test('admin and sales both see the customer', async ({ page, salesPage, customer }) => {
  const url = `/app/customer/${encodeURIComponent(customer.name)}`;

  await page.goto(url);
  await expect(page.getByText(customer.customer_name).first()).toBeVisible();

  await salesPage.goto(url);
  await expect(salesPage.getByText(customer.customer_name).first()).toBeVisible();
});