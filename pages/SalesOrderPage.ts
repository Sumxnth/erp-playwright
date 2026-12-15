import { Page, Locator, expect } from '@playwright/test';

export class SalesOrderPage {
  readonly page: Page;
  readonly createButton: Locator;
  readonly salesInvoiceOption: Locator;

  constructor(page: Page) {
    this.page = page;
    this.createButton = page.getByRole('button', { name: 'Create' });
    this.salesInvoiceOption = page.getByRole('menuitem', { name: 'Sales Invoice' });
  }

  async open(orderName: string) {
    await this.page.goto(`/app/sales-order/${encodeURIComponent(orderName)}`);
    await expect(this.createButton).toBeVisible({ timeout: 30_000 });
  }

  async createInvoice() {
    await this.createButton.click();
    await this.salesInvoiceOption.click();
  }
}