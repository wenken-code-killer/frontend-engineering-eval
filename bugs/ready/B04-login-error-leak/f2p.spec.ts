import { describe, it, expect, beforeEach } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { useAuthStore } from '../src/store/auth';
import { setNetworkProfile } from '../src/api/client';

// F2P 锚点：B04 登录错误泄露（注入 buggy 时 FAIL，修复后 PASS）

describe('F2P: B04 登录错误泄露', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    setNetworkProfile({ latency: 0, jitter: 0, failureRate: 0 });
  });

  it('401 文案不泄露内部细节', async () => {
    const store = useAuthStore();
    const ok = await store.login('nobody', 'wrong');
    expect(ok).toBe(false);
    expect(store.loginError).toBeTruthy();
    expect(store.loginError).not.toContain('internal.com');
    expect(store.loginError).not.toContain('not found');
    expect(store.loginError).not.toContain('nobody');
  });
});
