import { describe, it, expect, beforeEach, vi } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { useAuthStore } from '../src/store/auth';
import { setNetworkProfile } from '../src/api/client';

// P2P 护栏：B04 修复前后都必须通过（宽断言：只锚定"泄露"这一个缺陷）

describe('P2P: B04 基线', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    setNetworkProfile({ latency: 0, jitter: 0, failureRate: 0 });
  });

  it('成功登录：token 写入且无错误文案', async () => {
    const store = useAuthStore();
    const ok = await store.login('admin', 'gauge-demo');
    expect(ok).toBe(true);
    expect(store.token).toContain('gauge-demo-token');
    expect(store.loginError).toBe('');
  });

  it('失败时展示错误文案（形态不限，修复前后都成立）', async () => {
    const store = useAuthStore();
    const ok = await store.login('nobody', 'wrong');
    expect(ok).toBe(false);
    expect(store.loginError).toBeTruthy();
  });
});
