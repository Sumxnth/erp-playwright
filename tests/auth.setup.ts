import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const roles = [
  { name: 'admin', user: process.env.ERP_USER!, password: process.env.ERP_PASSWORD! },
  { name: 'sales', user: process.env.ERP_SALES_USER!, password: process.env.ERP_SALES_PASSWORD! },
  { name: 'stock', user: process.env.ERP_STOCK_USER!, password: process.env.ERP_STOCK_PASSWORD! },
];

for (const role of roles) {
  setup(`login as ${role.name}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(role.user, role.password);
    await page.context().storageState({ path: `playwright/.auth/${role.name}.json` });
  }); 
}