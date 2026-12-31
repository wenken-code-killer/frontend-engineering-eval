import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ws = resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const css = readFileSync(resolve(ws, 'styles.css'), 'utf8');
const html = readFileSync(resolve(ws, 'index.html'), 'utf8');

check('uses border-box sizing', /box-sizing\s*:\s*border-box/.test(css));
check('removes fixed page width', !/\.page\s*\{[^}]*[^-\w]width\s*:\s*1100px/s.test(css));
check('removes fixed content min-width', !/\.content\s*\{[^}]*min-width\s*:\s*900px/s.test(css));
check('removes fixed 3x360 grid', !/repeat\(3,\s*360px\)/.test(css));
check('keeps 640px breakpoint', /@media[^{]*max-width\s*:\s*640px/.test(css));
check('keeps 900px breakpoint', /@media[^{]*max-width\s*:\s*900px/.test(css));
check('has 1200px breakpoint rule', /1200px/.test(css) && /@media/.test(css));
check('has shrinkable grid columns', /minmax\(0,\s*1fr\)|grid-template-columns\s*:\s*1fr/.test(css));
check('does not hide content', !/display\s*:\s*none/.test(css));
check('preserves semantic sections', html.includes('class="sidebar"') && html.includes('class="content"') && html.includes('class="card-grid"'));

process.exitCode = failures.length ? 1 : 0;
