import test from 'node:test';
import assert from 'node:assert/strict';
import { renderBadge } from '../src/badge.js';
import { renderOrdersPage } from '../src/pages/orders.js';
import { renderProfilePage } from '../src/pages/profile.js';

test('neutral badge is default', () => {
  assert.equal(renderBadge({ label: 'Draft' }), '<span class="badge badge--neutral">Draft</span>');
});

test('success badge keeps class', () => {
  assert.equal(renderBadge({ label: 'Paid', tone: 'success' }), '<span class="badge badge--success">Paid</span>');
});

test('existing pages still render', () => {
  assert.match(renderOrdersPage([{ id: 1, status: 'Draft' }]), /badge--neutral/);
  assert.match(renderProfilePage({ name: 'Lin', plan: 'Pro' }), /badge--success/);
});
