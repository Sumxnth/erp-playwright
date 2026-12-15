import { APIRequestContext, request } from '@playwright/test';

export class ApiHelper {
  private constructor(private api: APIRequestContext) {}

  static async create() {
  const api = await request.newContext({
    baseURL: process.env.BASE_URL,
    storageState: { cookies: [], origins: [] },   // no browser session, token auth only
    extraHTTPHeaders: {
      Authorization: `token ${process.env.ERP_API_KEY}:${process.env.ERP_API_SECRET}`,
    },
  });
  return new ApiHelper(api);
}

  async createCustomer(customer: Record<string, unknown>) {
    const res = await this.api.post('/api/resource/Customer', { data: customer });
    if (!res.ok()) throw new Error(`Create customer failed: ${res.status()} ${await res.text()}`);
    return (await res.json()).data;
  }

  async deleteCustomer(id: string) {
    const res = await this.api.delete(`/api/resource/Customer/${encodeURIComponent(id)}`);
    if (!res.ok()) throw new Error(`Delete customer failed: ${res.status()} ${await res.text()}`);
  }



  async createItem(code: string) {
    const res = await this.api.post('/api/resource/Item', {
      data: {
        item_code: code,
        item_name: code,
        item_group: 'Products',
        stock_uom: 'Nos',
        is_stock_item: 1,
      },
    });
    if (!res.ok()) throw new Error(`Create item failed: ${res.status()} ${await res.text()}`);
    return (await res.json()).data;
  }

  async deleteItem(code: string) {
    const res = await this.api.delete(`/api/resource/Item/${encodeURIComponent(code)}`);
    if (!res.ok()) throw new Error(`Delete item failed: ${res.status()} ${await res.text()}`);
  }




  async dispose() {
    await this.api.dispose();
  }
}