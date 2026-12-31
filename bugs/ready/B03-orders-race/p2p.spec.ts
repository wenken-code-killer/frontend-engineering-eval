import { describe, it, expect, vi } from 'vitest';
import { useOrders } from '../src/composables/useOrders';

// P2P 护栏：B03 修复前后都必须通过（修复不得破坏基础加载/错误语义）

describe('P2P: B03 基线', () => {
  it('单次 load 写入数据且 loading 复位', async () => {
    const { rows, loading, fetchOrders } = useOrders({
      manual: true,
      fetcher: vi.fn().mockResolvedValue({ items: [{ id: -1, orderNo: 'X1', customer: 'c', amountCents: 1000, status: 'paid', createdAt: 'x' }], total: 1 }),
    });
    await fetchOrders();
    expect(rows.value.map((o) => o.orderNo)).toEqual(['X1']);
    expect(loading.value).toBe(false);
  });

  it('失败时写 error 且保留旧数据', async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce({ items: [{ id: -1, orderNo: 'X1', customer: 'c', amountCents: 1000, status: 'paid', createdAt: 'x' }], total: 1 })
      .mockRejectedValueOnce(new Error('x'));
    const { rows, error, fetchOrders } = useOrders({ manual: true, fetcher });
    await fetchOrders();
    await fetchOrders();
    expect(error.value).toBe('订单加载失败，请重试');
    expect(rows.value.map((o) => o.orderNo)).toEqual(['X1']);
  });

  it('fetcher 返回空数组进入 empty（rows 为空）', async () => {
    const { rows, total, fetchOrders } = useOrders({ manual: true, fetcher: vi.fn().mockResolvedValue({ items: [], total: 0 }) });
    await fetchOrders();
    expect(rows.value).toHaveLength(0);
    expect(total.value).toBe(0);
  });
});
