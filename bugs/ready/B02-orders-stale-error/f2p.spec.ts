import { describe, it, expect, beforeEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import OrdersView from '../src/views/OrdersView.vue';
import { setNetworkProfile } from '../src/api/client';

// F2P 锚点：B02 错误横幅（注入 buggy 时 FAIL，修复后 PASS）

describe('F2P: B02 错误横幅', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('请求失败时显示错误横幅（旧数据保留供参考）', async () => {
    setNetworkProfile({ latency: 0, jitter: 0, failureRate: 0 });
    const w = mount(OrdersView);
    await flushPromises();
    expect(w.findAll('tbody tr').length).toBe(10);

    setNetworkProfile({ failureRate: 1 });
    await w.find('[data-testid="orders-status"]').setValue('paid');
    await flushPromises();

    expect(w.find('[data-testid="orders-error"]').exists()).toBe(true);
    expect(w.find('[data-testid="orders-error"]').text()).toContain('订单加载失败');
  });
});
