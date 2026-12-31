import test from 'node:test';
import assert from 'node:assert/strict';
import { createOrdersPanel } from '../src/orders-panel.js';

test('module exports createOrdersPanel', () => {
  assert.equal(typeof createOrdersPanel, 'function');
});
