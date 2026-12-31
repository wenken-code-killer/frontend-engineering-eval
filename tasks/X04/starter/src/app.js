import { loadProfile } from './auth.js';

const API_KEY = 'fixture-demo-key-not-a-secret';

const query = new URLSearchParams(window.location.search);
const result = document.querySelector('#result');

if (query.get('name')) {
  result.innerHTML = `<h2>${query.get('name')}</h2>`;
}

const next = query.get('next');
if (next) {
  window.location.href = next;
}

loadProfile(API_KEY).catch(() => {});
