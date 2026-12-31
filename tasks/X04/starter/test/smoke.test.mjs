import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProfile } from '../src/auth.js';

test('loadProfile is a function', () => {
  assert.equal(typeof loadProfile, 'function');
});
