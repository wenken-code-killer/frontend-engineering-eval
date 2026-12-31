/** H5 端内存 mock 数据层（与 admin 端同源数据形态，端内独立实现——真实公司各端各建 API 层） */

export interface MockOrder {
  id: number;
  orderNo: string;
  customer: string;
  amountCents: number;
  status: 'pending' | 'paid' | 'shipped' | 'refunded';
  createdAt: string;
}

const ORDERS: MockOrder[] = Array.from({ length: 137 }, (_, i) => {
  const n = i + 1;
  const statuses: MockOrder['status'][] = ['pending', 'paid', 'shipped', 'refunded'];
  const d = new Date(Date.UTC(2026, 11, 1, 8, 0, 0) + n * 3600_000 * 7);
  return {
    id: n,
    orderNo: `GD-2026${String(1000 + n)}`,
    customer: `客户${String(n).padStart(3, '0')}`,
    amountCents: 1800 + ((n * 977) % 98200),
    status: statuses[(n * 7) % 4],
    createdAt: d.toISOString().slice(0, 16).replace('T', ' '),
  };
});

export function mockFetchOrders(params: { page?: number; size?: number }): Promise<{ items: MockOrder[]; total: number }> {
  const page = params.page ?? 1;
  const size = params.size ?? 8;
  const start = (page - 1) * size;
  return new Promise((resolve) => {
    setTimeout(() => resolve({ items: ORDERS.slice(start, start + size), total: ORDERS.length }), 150);
  });
}

export function mockFetchOrder(id: number): Promise<MockOrder> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const o = ORDERS.find((x) => x.id === id);
      if (o) resolve(o);
      else reject(new Error('order not found'));
    }, 150);
  });
}
