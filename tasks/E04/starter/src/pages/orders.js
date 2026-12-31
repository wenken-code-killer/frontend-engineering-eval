import { renderBadge } from '../badge.js';

export function renderOrdersPage(orders) {
  return orders
    .map((order) => `<li>${order.id} ${renderBadge({ label: order.status })}</li>`)
    .join('');
}
