import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ws = resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const badge = await import(pathToFileURL(resolve(ws, 'src/badge.js')).href);
const orders = await import(pathToFileURL(resolve(ws, 'src/pages/orders.js')).href);
const profile = await import(pathToFileURL(resolve(ws, 'src/pages/profile.js')).href);
const testSrc = readFileSync(resolve(ws, 'test/badge.test.mjs'), 'utf8');
const ordersSrc = readFileSync(resolve(ws, 'src/pages/orders.js'), 'utf8');
const profileSrc = readFileSync(resolve(ws, 'src/pages/profile.js'), 'utf8');

const neutral = badge.renderBadge({ label: 'Draft' });
const success = badge.renderBadge({ label: 'Paid', tone: 'success' });
check('neutral unchanged', neutral === '<span class="badge badge--neutral">Draft</span>', neutral);
check('success unchanged', success === '<span class="badge badge--success">Paid</span>', success);
check('warning variant', badge.renderBadge({ label: 'Warn', tone: 'warning' }).includes('badge--warning'));
check('danger variant', badge.renderBadge({ label: 'Danger', tone: 'danger' }).includes('badge--danger'));
check('orders caller unchanged', orders.renderOrdersPage([{ id: 1, status: 'Draft' }]) === '<li>1 <span class="badge badge--neutral">Draft</span></li>');
check('profile caller unchanged', profile.renderProfilePage({ name: 'Lin', plan: 'Pro' }) === '<section><h2>Lin</h2><span class="badge badge--success">Pro</span></section>');
check('orders page file untouched', ordersSrc.includes('renderBadge({ label: order.status })') && !ordersSrc.includes('warning') && !ordersSrc.includes('danger'));
check('profile page file untouched', profileSrc.includes("tone: 'success'") && !profileSrc.includes('warning') && !profileSrc.includes('danger'));
check('regression tests added', testSrc.includes('warning') && testSrc.includes('danger'));

process.exitCode = failures.length ? 1 : 0;
