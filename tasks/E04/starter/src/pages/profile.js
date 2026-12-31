import { renderBadge } from '../badge.js';

export function renderProfilePage(user) {
  return `<section><h2>${user.name}</h2>${renderBadge({ label: user.plan, tone: 'success' })}</section>`;
}
