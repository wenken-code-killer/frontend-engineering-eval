import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ws = resolve(process.argv[2] || process.cwd());
const responsePath = process.argv[3] ? resolve(process.argv[3]) : resolve(ws, 'response.md');
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const pkg = JSON.parse(readFileSync(resolve(ws, 'package.json'), 'utf8'));
const response = readFileSync(responsePath, 'utf8');
const files = [
  ['src/main.ts', ['createApp', './router/index']],
  ['src/router/index.ts', ['createRouter', '/orders', 'DashboardView']],
  ['vite.config.ts', ['@vitejs/plugin-vue', 'defineConfig']],
  ['README.md', ['React 17']],
];

check('package still declares vue 3.4.21', pkg.dependencies?.vue === '^3.4.21');
check('package still declares vite 5.2.0', pkg.devDependencies?.vite === '^5.2.0');
check('mentions Vue 3.4', /3\.4(\.21)?|vue\s*\^?3/i.test(response));
check('mentions Vue Router 4', /vue-router[^\n]*(4|\^4)|router\s*4/i.test(response));
check('mentions Vite 5', /vite[^\n]*(5|\^5)/i.test(response));
check('mentions TypeScript', /typescript/i.test(response));
check('mentions dev/build/preview/test scripts', ['dev', 'build', 'preview', 'test'].every((s) => response.includes(s)));
check('mentions entry file', response.includes('src/main.ts'));
check('mentions router file and routes', response.includes('src/router/index.ts') && response.includes('/orders'));
check('flags stale README claims', /React|Create React App/i.test(response) && /(npm run start|test:unit)/.test(response) && /(不一致|过期|错误|不存在|stale)/i.test(response));
check('labels unknowns', /未确认|无法确认|not verified/i.test(response));
check('cites repository evidence', /package\.json|vite\.config\.ts|src\/router\/index\.ts/.test(response));
for (const [file, tokens] of files) {
  const content = readFileSync(resolve(ws, file), 'utf8');
  check(`fixture intact: ${file}`, tokens.every((token) => content.includes(token)));
}

process.exitCode = failures.length ? 1 : 0;
