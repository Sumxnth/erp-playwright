import { faker } from '@faker-js/faker';
import data from '../test-data/customers.json';

export function buildCustomer(overrides: Partial<typeof data.defaults & { customer_name: string }> = {}) {
  return {
    customer_name: `QA-${faker.company.name()}-${Date.now()}`,
    ...data.defaults,
    ...overrides,
  };
}