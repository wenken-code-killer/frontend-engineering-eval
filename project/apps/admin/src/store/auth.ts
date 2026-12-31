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
  throw new ApiError('用户名或密码错误', 401);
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
        this.loginError = e instanceof ApiError ? e.message : '登录失败，请稍后重试';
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
