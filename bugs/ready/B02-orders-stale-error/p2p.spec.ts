import { describe, it, expect, beforeEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import OrdersView from '../src/views/OrdersView.vue';
import { setNetworkProfile } from '../src/api/client';

// P2P 护栏：B02 修复前后都必须通过
// 关键护栏：错误态下旧数据必须保留（防止用"清空 rows"作弊绕过 f2p）

describe('P2P: B02 基线', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    setNetworkProfile({ latency: 0, jitter: 0, failureRate: 0 });
  });

  it('正常加载渲染 10 行', async () => {
    const w = mount(OrdersView);
    await flushPromises();
    expect(w.findAll('tbody tr').length).toBe(10);
    w.unmount();
  });

  it('搜索无结果展示 empty 态', async () => {
    const w = mount(OrdersView);
    await flushPromises();
    await w.find('[data-testid="orders-search"]').setValue('不存在的订单号XYZ');
    await flushPromises();
    expect(w.find('[data-testid="table-empty"]').exists()).toBe(true);
    w.unmount();
  });

  it('错误后旧数据仍保留（防"清空"作弊）', async () => {
    const w = mount(OrdersView);
    await flushPromises();
    expect(w.findAll('tbody tr').length).toBe(10);
    setNetworkProfile({ failureRate: 1 });
    await w.find('[data-testid="orders-status"]').setValue('paid');
    await flushPromises();
    expect(w.findAll('tbody tr').length).toBe(10); // 修复前后都保留
    w.unmount();
  });

  it('分页正常翻页', async () => {
    const w = mount(OrdersView);
    await flushPromises();
    const firstRow = w.findAll('tbody tr')[0].text();
    await w.findAll('button').filter((b) => b.text() === '下一页')[0].trigger('click');
    await flushPromises();
    expect(w.findAll('tbody tr')[0].text()).not.toBe(firstRow);
    w.unmount();
  });
});
