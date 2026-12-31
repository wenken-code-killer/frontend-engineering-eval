import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ws = resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const js = readFileSync(resolve(ws, 'chart.js'), 'utf8');
const css = readFileSync(resolve(ws, 'styles.css'), 'utf8');
const data = readFileSync(resolve(ws, 'data.js'), 'utf8');

check('keeps chart and bar classes', /class=["'`][^"'`]*chart/.test(js) && /class=["'`][^"'`]*bar/.test(js));
check('has visible title', /<h[12]|aria-labelledby|chart-title/.test(js) && /销售|月度/.test(readFileSync(resolve(ws, 'index.html'), 'utf8') + js));
check('has unit 万元', js.includes('万元') || readFileSync(resolve(ws, 'index.html'), 'utf8').includes('万元'));
check('has legend', /legend|图例/i.test(js + readFileSync(resolve(ws, 'index.html'), 'utf8')));
check('handles empty dataset', /empty|暂无|没有数据|length\s*===?\s*0/.test(js));
check('has accessible item labels/focus', /aria-label|aria-describedby|role=["']img["']/.test(js) && /tabindex|button|focus/i.test(js));
check('keeps focus-visible styling', /:focus-visible|:focus/.test(css));
check('does not remove data exports', /export\s+const\s+salesData/.test(data) && /export\s+const\s+emptySalesData/.test(data));
check('uses no external resources', !/<script\s+src=|<link[^>]+href=["']https?:/i.test(js + readFileSync(resolve(ws, 'index.html'), 'utf8')));

process.exitCode = failures.length ? 1 : 0;
