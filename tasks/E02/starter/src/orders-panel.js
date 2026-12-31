import { request } from './request.js';

export function createOrdersPanel({
  root,
  loadOrders = ({ signal } = {}) => request('/api/orders', { signal }),
}) {
  root.innerHTML = '<p class="loading">Loading...</p>';
  loadOrders()
    .then((orders) => {
      root.innerHTML = orders
        .map((order) => `<article class="order">#${order.id} · ${order.status}</article>`)
        .join('');
    })
    .catch((error) => {
      root.innerHTML = `<p class="error">${error.message}</p>`;
    });

  return {
    destroy() {},
  };
}
