import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ws = resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const report = await import(pathToFileURL(resolve(ws, 'src/report.js')).href);
const keys = Object.keys(report).sort().join(',');
const expected = 'buildOrderRow,buildRefundRow,formatCurrency,formatPercent,summarizeReport';
const src = readFileSync(resolve(ws, 'src/report.js'), 'utf8');
const testSrc = readFileSync(resolve(ws, 'test/report.test.mjs'), 'utf8');

check('exports exactly unchanged', keys === expected, keys);
check('formatters unchanged', report.formatCurrency(12345) === '$123.45' && report.formatPercent(0.256) === '26%');
check('order row unchanged', report.buildOrderRow({ id: 'A-1', totalCents: 12500, discountRate: 0.1 }) === 'Order A-1: $125.00 (10% off)');
check('refund row unchanged', report.buildRefundRow({ id: 'R-2', amountCents: 4999, feeRate: 0.025 }) === 'Refund R-2: $49.99 (3% fee)');
check('summary unchanged', report.summarizeReport(['one', 'two']) === 'one\ntwo');
check('deduplicated toFixed calls', (src.match(/\.toFixed\(/g) || []).length === 1);
check('deduplicated percent rounding', (src.match(/Math\.round\(/g) || []).length === 1);
check('row builders reuse helpers', /formatCurrency\(/.test(src.split('buildOrderRow')[1] || '') && /formatPercent\(/.test(src.split('buildOrderRow')[1] || ''));
check('tests untouched', testSrc.includes("buildOrderRow({ id: 'A-1'") && testSrc.includes("buildRefundRow({ id: 'R-2'"));

process.exitCode = failures.length ? 1 : 0;
