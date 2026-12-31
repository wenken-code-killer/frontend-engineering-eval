<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from './store/auth';

const router = useRouter();
const auth = useAuthStore();

function onLogout() {
  auth.logout();
  router.push({ name: 'login' });
}
</script>

<template>
  <div class="app-shell">
    <aside v-if="auth.isLoggedIn" class="app-side">
      <div class="app-brand">Gauge 后台</div>
      <nav class="app-nav" aria-label="主导航">
        <RouterLink to="/orders" class="app-nav-item">订单管理</RouterLink>
        <RouterLink to="/dashboard" class="app-nav-item">数据看板</RouterLink>
      </nav>
      <div class="app-side-foot">
        <span class="app-user">{{ auth.user?.name }}</span>
        <button type="button" class="app-logout" @click="onLogout">退出</button>
      </div>
    </aside>
    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  min-height: 100vh;
}
.app-side {
  width: 200px;
  background: var(--g-surface);
  border-right: 1px solid var(--g-border);
  display: flex;
  flex-direction: column;
  padding: var(--g-spacing-4);
  gap: var(--g-spacing-3);
}
.app-brand {
  font-weight: 500;
  font-size: 15px;
}
.app-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.app-nav-item {
  padding: 8px 10px;
  border-radius: var(--g-radius-sm);
  color: var(--g-text);
  text-decoration: none;
}
.app-nav-item.router-link-active {
  background: var(--g-primary-weak);
  color: var(--g-primary);
}
.app-side-foot {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.app-user {
  font-size: 12px;
  color: var(--g-text-muted);
}
.app-logout {
  border: none;
  background: transparent;
  cursor: pointer;
  color: var(--g-text-muted);
  font-size: 12px;
  padding: 4px 6px;
  border-radius: var(--g-radius-sm);
}
.app-logout:focus-visible {
  outline: 2px solid var(--g-primary);
}
.app-main {
  flex: 1;
  padding: var(--g-spacing-4);
  min-width: 0;
}
</style>
