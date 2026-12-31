import { registerMockRoute } from './client';

export interface User {
  id: number;
  name: string;
  role: 'admin' | 'operator' | 'viewer';
  active: boolean;
}

export const USERS: User[] = [
  { id: 1, name: '管理员甲', role: 'admin', active: true },
  { id: 2, name: '运营乙', role: 'operator', active: true },
  { id: 3, name: '访客丙', role: 'viewer', active: false },
];

/** 演示用固定凭据（本地 mock，非真实系统） */
export const DEMO_CREDENTIALS = { username: 'admin', password: 'gauge-demo' };

registerMockRoute('GET', '/api/users', () => USERS);
