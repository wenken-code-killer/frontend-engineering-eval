import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const ws = resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const data = readFileSync(resolve(ws, 'src/data.js'), 'utf8');
const list = readFileSync(resolve(ws, 'src/list.js'), 'utf8');
const css = readFileSync(resolve(ws, 'styles.css'), 'utf8');
const reportPath = resolve(ws, 'PERF-REPORT.md');
const hasReport = existsSync(reportPath);
const report = hasReport ? readFileSync(reportPath, 'utf8') : '';

check('data source unchanged', data.includes('export function createOrders(count = 5000)') && data.includes('ORD-'));
check('uses pagination or virtualization', /(page|pagination|分页|virtual|虚拟|visibleCount|window|slice\s*\()/.test(list));
check('does not render all 5000 rows at once', !/orders\s*\.\s*map\s*\(/.test(list) || /slice\s*\(/.test(list));
check('PERF-REPORT exists', hasReport);
check('report defines budget', /预算|budget/i.test(report) && /\d/.test(report));
check('report includes before/after numbers', /(修改前|优化前|基线|before)/i.test(report) && /(修改后|优化后|after)/i.test(report) && /\d+(\.\d+)?\s*(ms|毫秒|s|fps)/i.test(report));
check('report includes method and unmeasured items', /(方法|method|测量)/i.test(report) && /(未测|未检查|局限|限制)/i.test(report));
check('no layout-property animation', !/transition[^;]*(height|width|top|left)|@keyframes[^}]*(height|width|top|left)/i.test(css + list));

process.exitCode = failures.length ? 1 : 0;
