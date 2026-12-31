import { registerMockRoute } from './client';

export interface Order {
  id: string;
  orderNo: string;
  customer: string;
  amountCents: number;
  status: 'pending' | 'paid' | 'shipped' | 'refunded';
  createdAt: string;
}

/** 确定性生成 137 条订单（种子固定，快照可复现） */
const ORDERS: Order[] = Array.from({ length: 137 }, (_, i) => {
  const n = i + 1;
  const statuses: Order['status'][] = ['pending', 'paid', 'shipped', 'refunded'];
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

export function listOrders(params: {
  page?: number;
  size?: number;
  keyword?: string;
  status?: Order['status'];
}): { items: Order[]; total: number; page: number; size: number } {
  const page = params.page ?? 1;
  const size = params.size ?? 10;
  const kw = (params.keyword ?? '').trim();
  let list = ORDERS;
  if (kw) list = list.filter((o) => o.orderNo.includes(kw) || o.customer.includes(kw));
  if (params.status) list = list.filter((o) => o.status === params.status);
  const start = (page - 1) * size;
  return { items: list.slice(start, start + size), total: list.length, page, size };
}

export function getOrderCount(): number {
  return ORDERS.length;
}

registerMockRoute('GET', '/api/orders', (qs) => {
  const statusRaw = qs.get('status') || '';
  const valid = ['pending', 'paid', 'shipped', 'refunded'] as const;
  const status = (valid as readonly string[]).includes(statusRaw) ? (statusRaw as Order['status']) : undefined;
  return listOrders({
    page: Number(qs.get('page') || 1),
    size: Number(qs.get('size') || 10),
    keyword: qs.get('keyword') || '',
    status,
  });
});
