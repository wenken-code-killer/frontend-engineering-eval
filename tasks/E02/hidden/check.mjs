import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ws = resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const src = readFileSync(resolve(ws, 'src/orders-panel.js'), 'utf8');
check('imports existing request helper', /import\s*\{\s*request\s*\}\s*from\s*['"]\.\/request\.js['"]/.test(src));
check('does not call fetch directly', !/\bfetch\s*\(/.test(src));
check('has loading state', /loading/i.test(src));
check('has empty state', /empty|length\s*===\s*0|length\s*<\s*1/i.test(src));
check('has error state', /error/i.test(src));
check('supports retry', /retry|重试/i.test(src));
check('uses AbortController/signal', /AbortController/.test(src) && /signal/.test(src));
check('cleans up on destroy', /destroy\s*\(/.test(src) && /abort\s*\(/.test(src) && /removeEventListener/.test(src));
check('guards stale requests', /requestId|latest|aborted|signal\.aborted|activeRequest/.test(src));
check('keeps exported factory', /export\s+function\s+createOrdersPanel/.test(src));

process.exitCode = failures.length ? 1 : 0;
