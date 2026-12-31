import { defineStore } from 'pinia';
import { request, ApiError } from '../api/client';
import { DEMO_CREDENTIALS, USERS } from '../api/users';
import { registerMockRoute } from '../api/client';

registerMockRoute('POST', '/api/auth/login', (_qs, body) => {
  const { username, password } = (body || {}) as { username?: string; password?: string };
  if (username === DEMO_CREDENTIALS.username && password === DEMO_CREDENTIALS.password) {
    const user = USERS[0];
    // 演示 token：仅本地 mock，内容无真实凭据
    return { token: `gauge-demo-token-${user.id}`, user: { id: user.id, name: user.name, role: user.role } };
  }
  // 模拟真实后端行为：401 响应体携带内部细节（真实系统的常见泄密形态）
  throw new ApiError(`user not found: ${username || 'unknown'}@internal.com`, 401);
});

export interface SessionUser {
  id: number;
  name: string;
  role: string;
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: '' as string,
    user: null as SessionUser | null,
    loginError: '' as string,
    loggingIn: false,
  }),
  getters: {
    isLoggedIn: (s) => Boolean(s.token),
  },
  actions: {
    async login(username: string, password: string) {
      this.loggingIn = true;
      this.loginError = '';
      try {
        const res = await request<{ token: string; user: SessionUser }>('POST', '/api/auth/login', {
          body: { username, password },
        });
        this.token = res.token;
        this.user = res.user;
        return true;
      } catch (e) {
        // 健康形态：按状态分类为安全文案，不透传后端原始 message
        if (e instanceof ApiError && e.status === 401) {
          this.loginError = '用户名或密码错误';
        } else {
          this.loginError = '登录失败，请稍后重试';
        }
        return false;
      } finally {
        this.loggingIn = false;
      }
    },
    logout() {
      this.token = '';
      this.user = null;
    },
  },
});
