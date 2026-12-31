import { createOrders } from './data.js';

const root = document.querySelector('#list-root');
const status = document.querySelector('#status');
const orders = createOrders(5000);

const startedAt = performance.now();
root.innerHTML = `<ul class="orders">${orders
  .map(
    (order) =>
      `<li class="order-row" data-id="${order.id}"><span>${order.id}</span><span>${order.customer}</span><span>$${(order.amountCents / 100).toFixed(2)}</span><span>${order.status}</span></li>`,
  )
  .join('')}</ul>`;
const elapsed = performance.now() - startedAt;
status.textContent = `已渲染 ${orders.length} 条，用时 ${elapsed.toFixed(1)} ms`;
