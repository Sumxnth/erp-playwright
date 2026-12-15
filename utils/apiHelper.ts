import { APIRequestContext, request } from '@playwright/test';

export class ApiHelper {
  private constructor(private api: APIRequestContext) {}

  static async create() {
    const api = await request.newContext({
      baseURL: process.env.BASE_URL,
      storageState: { cookies: [], origins: [] }, // no browser session, token auth only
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

  async addStock(itemCode: string, qty: number, warehouse = 'Stores - OS') {
    const res = await this.api.post('/api/resource/Stock Entry', {
      data: {
        stock_entry_type: 'Material Receipt',
        docstatus: 1,
        items: [
          {
            item_code: itemCode,
            qty,
            t_warehouse: warehouse,
            basic_rate: 100,
          },
        ],
      },
    });
    if (!res.ok()) throw new Error(`Add stock failed: ${res.status()} ${await res.text()}`);
    return (await res.json()).data;
  }

  async createSalesOrder(customer: string, itemCode: string, qty: number) {
    const deliveryDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0];

    const res = await this.api.post('/api/resource/Sales Order', {
      data: {
        customer,
        company: 'One8',
        transaction_date: new Date().toISOString().split('T')[0],
        delivery_date: deliveryDate,
        order_type: 'Sales',
        docstatus: 1,
        items: [
          {
            item_code: itemCode,
            qty,
            rate: 150,
            delivery_date: deliveryDate,
            warehouse: 'Stores - OS',
          },
        ],
      },
    });
    if (!res.ok()) throw new Error(`Create sales order failed: ${res.status()} ${await res.text()}`);
    return (await res.json()).data;
  }

  async cancelDoc(doctype: string, name: string) {
    const res = await this.api.post('/api/method/frappe.client.cancel', {
      data: { doctype, name },
    });
    if (!res.ok()) throw new Error(`Cancel ${doctype} failed: ${res.status()} ${await res.text()}`);
  }

  async deleteDoc(doctype: string, name: string) {
    const res = await this.api.delete(
      `/api/resource/${encodeURIComponent(doctype)}/${encodeURIComponent(name)}`
    );
    if (!res.ok()) throw new Error(`Delete ${doctype} failed: ${res.status()} ${await res.text()}`);
  }

  async dispose() {
    await this.api.dispose();
  }
}