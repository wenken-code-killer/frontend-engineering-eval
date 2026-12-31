<script setup lang="ts">
import { describe, it, expect } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import OrdersView from '../src/views/OrdersView.vue';
import { listOrders, getOrderCount } from '../src/api/orders';

// 行为规格：订单列表（健康基线断言；bug 注入时对应断言转为该 bug 的 fail-to-pass 锚点）

describe('OrdersView 行为规格', () => {
  it('加载后展示第一页 10 条与总数', async () => {
    setActivePinia(createPinia());
    const w = mount(OrdersView);
    await flushPromises();
    expect(w.find('[data-testid="table-body"]').exists()).toBe(true);
    expect(w.findAll('tbody tr').length).toBe(10);
    expect(w.find('[data-testid="orders-pager"]').text()).toContain(`共 ${getOrderCount()} 条`);
  });

  it('显示金额为两位小数（元）', async () => {
    setActivePinia(createPinia());
    const w = mount(OrdersView);
    await flushPromises();
    const first = listOrders({ page: 1, size: 10 }).items[0];
    expect(w.text()).toContain((first.amountCents / 100).toFixed(2));
  });

  it('状态筛选生效：仅展示该状态订单', async () => {
    setActivePinia(createPinia());
    const w = mount(OrdersView);
    await flushPromises();
    await w.find('[data-testid="orders-status"]').setValue('refunded');
    await flushPromises();
    const page = listOrders({ status: 'refunded' });
    expect(w.text()).toContain(`共 ${page.total} 条`);
    expect(w.findAll('tbody tr').length).toBe(page.items.length);
  });

  it('搜索无结果时展示空状态', async () => {
    setActivePinia(createPinia());
    const w = mount(OrdersView);
    await flushPromises();
    await w.find('[data-testid="orders-search"]').setValue('不存在的订单号XYZ');
    await flushPromises();
    expect(w.find('[data-testid="table-empty"]').exists()).toBe(true);
  });

  it('分页：下一页后展示第二页数据', async () => {
    setActivePinia(createPinia());
    const w = mount(OrdersView);
    await flushPromises();
    const firstId = w.findAll('tbody tr')[0].text();
    await w.findAll('button').filter((b) => b.text() === '下一页')[0].trigger('click');
    await flushPromises();
    const secondFirst = listOrders({ page: 2, size: 10 }).items[0];
    expect(w.findAll('tbody tr')[0].text()).not.toBe(firstId);
    expect(w.text()).toContain(secondFirst.orderNo);
  });
});

describe('orders api 行为规格', () => {
  it('listOrders 确定性分页', () => {
    const p1 = listOrders({ page: 1, size: 10 });
    const p2 = listOrders({ page: 2, size: 10 });
    expect(p1.items).toHaveLength(10);
    expect(p1.total).toBe(getOrderCount());
    expect(p1.items[0].id).not.toBe(p2.items[0].id);
  });
});
