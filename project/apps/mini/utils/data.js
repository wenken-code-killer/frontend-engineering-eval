/** 小程序端 mock 数据（确定性生成，与 admin/h5 同源形态） */

const ORDERS = [];
const STATUSES = ['pending', 'paid', 'shipped', 'refunded'];
for (let n = 1; n <= 137; n++) {
  const d = new Date(Date.UTC(2026, 11, 1, 8, 0, 0) + n * 3600000 * 7);
  ORDERS.push({
    id: n,
    orderNo: 'GD-2026' + String(1000 + n),
    customer: '客户' + String(n).padStart(3, '0'),
    amountCents: 1800 + ((n * 977) % 98200),
    status: STATUSES[(n * 7) % 4],
    createdAt: d.toISOString().slice(0, 16).replace('T', ' '),
  });
}

function listOrders(params) {
  const page = params.page || 1;
  const size = params.size || 8;
  const start = (page - 1) * size;
  return new Promise((resolve) => {
    setTimeout(() => resolve({ items: ORDERS.slice(start, start + size), total: ORDERS.length }), 150);
  });
}

function getOrder(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const o = ORDERS.find((x) => x.id === id);
      if (o) resolve(o);
      else reject(new Error('order not found'));
    }, 150);
  });
}

module.exports = { listOrders, getOrder };
