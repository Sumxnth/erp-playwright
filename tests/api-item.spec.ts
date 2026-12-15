import { test, expect } from '../fixtures/erp.fixture';

test('create and delete item via API', async ({ api }) => {
  const code = `QA-ITEM-${Date.now()}`;
  const item = await api.createItem(code);
  expect(item.item_code).toBe(code);
  await api.deleteItem(code);
});