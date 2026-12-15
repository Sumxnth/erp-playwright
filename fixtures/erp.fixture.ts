import { test as base, expect, Page } from '@playwright/test';
import { ApiHelper } from '../utils/apiHelper';
import { LoginPage } from '../pages/LoginPage';
import { buildCustomer } from '../utils/dataFactory';

type Customer = { name: string; customer_name: string };

type Fixtures = {
  api: ApiHelper;
  customer: Customer;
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