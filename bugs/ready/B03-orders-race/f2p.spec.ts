import { describe, it, expect } from 'vitest';
import { useOrders } from '../src/composables/useOrders';
import type { Order } from '../src/api/orders';

// F2P 锚点：B03 订单竞态（注入 buggy 时 FAIL，修复后 PASS）
// deferred 精确控制响应顺序：先发慢请求、后发快请求、快先回、慢后到——无 sleep，确定性复现

function deferred<T>() {
  let resolve!: (v: T) => void;
  const promise = new Promise<T>((r) => (resolve = r));
  return { promise, resolve };
}

function mkOrder(id: string, status: Order['status']): Order {
  return { id: -1, orderNo: id, customer: '客户', amountCents: 1000, status, createdAt: '2026-12-31 10:00' };
}

describe('F2P: B03 订单竞态', () => {
  it('过期响应晚到时不覆盖最新结果', async () => {
    const slow = deferred<{ items: Order[]; total: number }>();
    const fast = deferred<{ items: Order[]; total: number }>();
    let call = 0;
    const { rows, fetchOrders } = useOrders({
      manual: true,
      fetcher: () => (++call === 1 ? slow.promise : fast.promise),
    });

    const p1 = fetchOrders();
    const p2 = fetchOrders();

    fast.resolve({ items: [mkOrder('B1', 'paid')], total: 1 });
    await p2;
    expect(rows.value.map((o) => o.id)).toEqual(['B1']);

    slow.resolve({ items: [mkOrder('A1', 'pending')], total: 1 });
    await p1;

    expect(rows.value.map((o) => o.id)).toEqual(['B1']);
  });
});
