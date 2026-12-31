import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildOrderRow,
  buildRefundRow,
  formatCurrency,
  formatPercent,
  summarizeReport,
} from '../src/report.js';

test('formats currency and percent', () => {
  assert.equal(formatCurrency(12345), '$123.45');
  assert.equal(formatPercent(0.256), '26%');
});

test('builds order and refund rows', () => {
  assert.equal(
    buildOrderRow({ id: 'A-1', totalCents: 12500, discountRate: 0.1 }),
    'Order A-1: $125.00 (10% off)',
  );
  assert.equal(
    buildRefundRow({ id: 'R-2', amountCents: 4999, feeRate: 0.025 }),
    'Refund R-2: $49.99 (3% fee)',
  );
});

test('summarizes rows', () => {
  assert.equal(summarizeReport(['one', 'two']), 'one\ntwo');
});
