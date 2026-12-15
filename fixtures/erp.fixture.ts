import { test as base, expect, Page } from '@playwright/test';
import { ApiHelper } from '../utils/apiHelper';
import { LoginPage } from '../pages/LoginPage';
import { buildCustomer } from '../utils/dataFactory';

type Customer = { name: string; customer_name: string };
type SalesOrder = { name: string; customer: string };

type Fixtures = {
  api: ApiHelper;
  customer: Customer;
  salesOrder: SalesOrder;
  loginPage: LoginPage;
  salesPage: Page;
  stockPage: Page;
};

export const test = base.extend<Fixtures>({
  api: async ({}, use) => {
    const api = await ApiHelper.create();
    await use(api);
    await api.dispose();
  },

  customer: async ({ api }, use) => {
    const customer = await api.createCustomer(buildCustomer());
    await use(customer);
    await api.deleteCustomer(customer.name);
  },

  salesOrder: async ({ api, customer }, use) => {
    const code = `QA-ITEM-${Date.now()}`;
    await api.createItem(code);
    await api.addStock(code, 50);
    const order = await api.createSalesOrder(customer.name, code, 5);

    await use(order);

    await api.cancelDoc('Sales Order', order.name);
    await api.deleteDoc('Sales Order', order.name);
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  salesPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      baseURL: process.env.BASE_URL,
      storageState: 'playwright/.auth/sales.json',
    });
    await use(await context.newPage());
    await context.close();
  },

  stockPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      baseURL: process.env.BASE_URL,
      storageState: 'playwright/.auth/stock.json',
    });
    await use(await context.newPage());
    await context.close();
  },
});

export { expect };