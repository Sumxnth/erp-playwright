import { test, expect, request } from '@playwright/test';

test('api keys are accepted', async () => {
  const key = process.env.ERP_API_KEY ?? '';
  const secret = process.env.ERP_API_SECRET ?? '';

  console.log('key length:', key.length, 'secret length:', secret.length);
  console.log('stray chars:', /[\s"'#]/.test(key + secret));

  const api = await request.newContext({
    baseURL: process.env.BASE_URL,
    extraHTTPHeaders: { Authorization: `token ${key}:${secret}` },
  });

  const res = await api.get('/api/method/frappe.auth.get_logged_user');
  const body = await res.text();
  console.log('status:', res.status(), 'body:', body);

  expect(JSON.parse(body).message).toBe('Administrator');
});