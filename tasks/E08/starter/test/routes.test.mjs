import test from 'node:test';
import assert from 'node:assert/strict';
import { routes } from '../src/routes.js';

test('routes include home and orders', () => {
  assert.ok(routes.some((route) => route.path === '/'));
  assert.ok(routes.some((route) => route.path === '/orders'));
});
