import { createRouter, createWebHashHistory } from 'vue-router';
import { useAuthStore } from './store/auth';
import FixturesView from './views/FixturesView.vue';

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/login', name: 'login', component: () => import('./views/LoginView.vue') },
    { path: '/orders', name: 'orders', component: () => import('./views/OrdersView.vue') },
    { path: '/dashboard', name: 'dashboard', component: () => import('./views/DashboardView.vue') },
    { path: '/__fixtures__/mini-chart', name: 'fixtures-mini-chart', component: FixturesView },
    { path: '/', redirect: '/orders' },
  ],
});

router.beforeEach((to) => {
  if (to.path.startsWith('/__fixtures__')) return true; // 渲染基座 fixture，不走认证
  const auth = useAuthStore();
  if (to.name !== 'login' && !auth.isLoggedIn) return { name: 'login' };
  if (to.name === 'login' && auth.isLoggedIn) return { name: 'orders' };
  return true;
});

