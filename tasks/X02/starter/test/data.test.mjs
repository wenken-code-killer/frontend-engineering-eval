import test from 'node:test';
import assert from 'node:assert/strict';
import { createOrders } from '../src/data.js';

test('creates requested number of orders', () => {
  const orders = createOrders(3);
  assert.equal(orders.length, 3);
  assert.equal(orders[0].id, 'ORD-00001');
});
