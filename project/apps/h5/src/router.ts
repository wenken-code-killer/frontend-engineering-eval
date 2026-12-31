import { createRouter, createWebHashHistory } from 'vue-router';

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('./views/HomeView.vue') },
    { path: '/order/:id', name: 'order-detail', component: () => import('./views/OrderDetailView.vue') },
    { path: '/profile', name: 'profile', component: () => import('./views/ProfileView.vue') },
  ],
});
