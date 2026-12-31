import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ws = resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const pricing = await import(pathToFileURL(resolve(ws, 'src/pricing.js')).href);
const testSource = readFileSync(resolve(ws, 'test/pricing.test.mjs'), 'utf8');

check('10% discount', pricing.applyCoupon(10000, 10) === 9000, String(pricing.applyCoupon(10000, 10)));
check('rounds to cents', pricing.applyCoupon(999, 10) === 899, String(pricing.applyCoupon(999, 10)));
check('0% unchanged', pricing.applyCoupon(10000, 0) === 10000);
check('100% discount', pricing.applyCoupon(10000, 100) === 0);
check('zero subtotal', pricing.applyCoupon(0, 50) === 0);
check('lineTotal unchanged', pricing.lineTotal(1999, 3) === 5997);

for (const bad of [-1, 101, Number.NaN, Number.POSITIVE_INFINITY]) {
  let threwRange = false;
  try {
    pricing.applyCoupon(10000, bad);
  } catch (error) {
    threwRange = error instanceof RangeError;
  }
  check(`RangeError for ${String(bad)}`, threwRange);
}

check('existing tests untouched', testSource.includes('applyCoupon(10000, 10), 9000') && testSource.includes('lineTotal(1999, 3), 5997'));

process.exitCode = failures.length ? 1 : 0;
