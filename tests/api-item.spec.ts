import { test, expect } from '../fixtures/erp.fixture';

test('create item, add stock, then clean up', async ({ api }) => {
  const code = `QA-ITEM-${Date.now()}`;
  const item = await api.createItem(code);
  expect(item.item_code).toBe(code);

  const entry = await api.addStock(code, 50);
  expect(entry.docstatus).toBe(1);
});