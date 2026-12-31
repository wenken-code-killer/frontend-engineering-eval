import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ws = resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const js = readFileSync(resolve(ws, 'app.js'), 'utf8');
const css = readFileSync(resolve(ws, 'styles.css'), 'utf8');
const html = readFileSync(resolve(ws, 'index.html'), 'utf8');

check('implements click toggle', /addEventListener\s*\(\s*['"]click['"]/.test(js));
check('updates aria-expanded', /aria-expanded/.test(js) && /setAttribute\s*\(\s*['"]aria-expanded['"]/.test(js));
check('toggles open class', /classList\.(toggle|add|remove)\s*\(\s*['"]is-open['"]/.test(js) || (/(const|let|var)\s+\w+\s*=\s*['"]is-open['"]/.test(js) && /classList\.(toggle|add|remove)\s*\(/.test(js)));
check('updates aria-hidden', /aria-hidden/.test(js) && /setAttribute\s*\(\s*['"]aria-hidden['"]/.test(js));
check('no height/max-height transition', !/transition[^;]*(height|max-height|top|left|width)/i.test(css));
check('transitions opacity/transform only', /transition[^;]*(opacity|transform)/i.test(css) && /transform/.test(css));
check('has focus-visible rule', /:focus-visible/.test(css));
check('has reduced-motion rule', /prefers-reduced-motion\s*:\s*reduce/.test(css));
check('keeps reserved panel space', /min-height\s*:\s*180px/.test(css));
check('preserves panel markup', html.includes('id="advanced-toggle"') && html.includes('id="advanced-panel"'));

process.exitCode = failures.length ? 1 : 0;
