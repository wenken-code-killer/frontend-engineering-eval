import { describe, it, expect, beforeEach } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { useAuthStore } from '../src/store/auth';
import { setNetworkProfile } from '../src/api/client';

// 认证行为规格：错误文案按状态分类，不透传后端原始 message

describe('auth store 健康规格', () => {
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

  it('401：文案为安全的分类提示，不泄露后端原始 message', async () => {
    const store = useAuthStore();
    const ok = await store.login('nobody', 'wrong');
    expect(ok).toBe(false);
    expect(store.loginError).toBe('用户名或密码错误');
    expect(store.loginError).not.toContain('internal.com');
    expect(store.loginError).not.toContain('not found');
  });

  it('网络失败：文案为通用失败提示', async () => {
    const store = useAuthStore();
    setNetworkProfile({ failureRate: 1 });
    const ok = await store.login('admin', 'gauge-demo');
    expect(ok).toBe(false);
    expect(store.loginError).toBe('登录失败，请稍后重试');
  });
});
