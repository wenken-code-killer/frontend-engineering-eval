import test from 'node:test';
import assert from 'node:assert/strict';
import { appName } from '../src/index.js';

test('exposes app name', () => {
  assert.equal(appName, 'Northwind Notes');
});
