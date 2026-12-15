import { test, expect } from '../fixtures/erp.fixture';

test('sales order is created for the customer', async ({ salesOrder, customer }) => {
  expect(salesOrder.customer).toBe(customer.name);
});