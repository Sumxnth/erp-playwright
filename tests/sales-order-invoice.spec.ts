import { test, expect } from '../fixtures/erp.fixture';
import { SalesOrderPage } from '../pages/SalesOrderPage';

test('create a sales invoice from a sales order', async ({ page, salesOrder }) => {
  const salesOrderPage = new SalesOrderPage(page);

  await salesOrderPage.open(salesOrder.name);
  await salesOrderPage.createInvoice();

  await expect(page).toHaveURL(/sales-invoice\/new/, { timeout: 30_000 });
});