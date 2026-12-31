import test from 'node:test';
import assert from 'node:assert/strict';
import { applyCoupon, lineTotal } from '../src/pricing.js';

test('10% coupon subtracts ten percent', () => {
  assert.equal(applyCoupon(10000, 10), 9000);
});

test('0% coupon leaves subtotal unchanged', () => {
  assert.equal(applyCoupon(10000, 0), 10000);
});

test('line total multiplies price by quantity', () => {
  assert.equal(lineTotal(1999, 3), 5997);
});
