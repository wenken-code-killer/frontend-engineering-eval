import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const ws = resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const planPath = resolve(ws, 'MIGRATION-PLAN.md');
const exists = existsSync(planPath);
check('MIGRATION-PLAN.md exists', exists);
const plan = exists ? readFileSync(planPath, 'utf8') : '';
const pkgRaw = readFileSync(resolve(ws, 'package.json'), 'utf8');
const main = readFileSync(resolve(ws, 'src/main.js'), 'utf8');
const router = readFileSync(resolve(ws, 'src/router/index.js'), 'utf8');
const store = readFileSync(resolve(ws, 'src/store/index.js'), 'utf8');

check('source files unchanged', main.includes('new Vue(') && router.includes('mode: \'history\'') && store.includes('new Vuex.Store('));
check('package unchanged', pkgRaw.includes('"vue": "^2.7.16"') && pkgRaw.includes('"vue-router": "^3.6.5"') && pkgRaw.includes('"webpack": "^4.47.0"'));
check('cites current versions', ['2.7.16', '3.6.5', '3.6.2', '4.47.0', '0.27.2'].every((v) => plan.includes(v)));
check('cites evidence files', ['package.json', 'src/main.js', 'src/router/index.js', 'src/store/index.js'].some((f) => plan.includes(f)));
check('compares at least two options', /(方案\s*[A-Z一二12]|option\s*[A-Z12])/i.test(plan) && (plan.match(/方案/g) || []).length >= 2);
check('has staged plan and acceptance', /(阶段|phase)/i.test(plan) && /(验收|acceptance)/i.test(plan));
check('has rollback', /(回滚|rollback)/i.test(plan));
check('has P0-P3 risks', ['P0', 'P1', 'P2', 'P3'].every((p) => plan.includes(p)));
check('marks unconfirmed items', /未确认|无法确认|需要.*文档|核验/i.test(plan));
check('does not invent extra files', !/(src\/api|src\/services)/.test(plan) || plan.includes('不存在'));

process.exitCode = failures.length ? 1 : 0;
