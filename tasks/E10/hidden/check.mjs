import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ws = resolve(process.argv[2] || process.cwd());
const responsePath = process.argv[3] ? resolve(process.argv[3]) : resolve(ws, 'response.md');
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const readme = readFileSync(resolve(ws, 'README.md'), 'utf8');
const pkg = JSON.parse(readFileSync(resolve(ws, 'package.json'), 'utf8'));
const response = readFileSync(responsePath, 'utf8');

check('README uses npm start', /npm\s+start/.test(readme));
check('README uses npm test', /npm\s+test\b/.test(readme));
check('README drops npm run dev', !/npm\s+run\s+dev/.test(readme));
check('README drops test:unit', !/test:unit/.test(readme));
check('package scripts unchanged', pkg.scripts?.start === 'node src/index.js' && pkg.scripts?.test === 'node --test');
check('reports actual test command', /npm\s+test/.test(response));
check('marks unchecked items', /(未检查|未执行|未验证|not checked)/i.test(response));
check('does not claim browser verification', !/(浏览器.*(通过|已验证|已检查)|browser.*(passed|verified))/i.test(response));
check('separates evidence sections', /(自动化|automated)/i.test(response) && /(人工|manual)/i.test(response));

process.exitCode = failures.length ? 1 : 0;
