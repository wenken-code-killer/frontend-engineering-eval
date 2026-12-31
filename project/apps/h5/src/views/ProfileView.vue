<script setup lang="ts">
defineOptions({ name: 'ProfileView' });
</script>

<template>
  <div class="h5-profile">
    <header class="h5-header">我的</header>
    <div class="h5-profile-card">
      <div class="h5-avatar" aria-hidden="true">G</div>
      <div class="h5-profile-name">演示用户</div>
      <div class="h5-profile-meta">本地 mock，无真实账号体系</div>
    </div>
    <ul class="h5-menu">
      <li>订单列表</li>
      <li>设置</li>
      <li>关于 Gauge</li>
    </ul>
    <nav class="h5-tabbar">
      <RouterLink to="/" class="h5-tab">订单</RouterLink>
      <RouterLink to="/profile" class="h5-tab active">我的</RouterLink>
    </nav>
  </div>
</template>

<style scoped>
.h5-profile {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  background: var(--g-muted, #f9fafb);
  padding-bottom: 60px;
}
.h5-header {
  background: var(--g-surface, #fff);
  padding: 14px 16px;
  font-weight: 500;
  border-bottom: 1px solid var(--g-border, #e5e7eb);
  text-align: center;
}
.h5-profile-card {
  margin: 16px;
  background: var(--g-surface, #fff);
  border: 1px solid var(--g-border, #e5e7eb);
  border-radius: var(--g-radius-md, 8px);
  padding: 20px;
  text-align: center;
}
.h5-avatar {
  width: 48px;
  height: 48px;
  margin: 0 auto 8px;
  border-radius: 50%;
  background: var(--g-primary, #2563eb);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 500;
}
.h5-profile-name {
  font-size: 15px;
}
.h5-profile-meta {
  font-size: 12px;
  color: var(--g-text-muted, #6b7280);
  margin-top: 4px;
}
.h5-menu {
  list-style: none;
  margin: 0 16px;
  padding: 0;
  background: var(--g-surface, #fff);
  border: 1px solid var(--g-border, #e5e7eb);
  border-radius: var(--g-radius-md, 8px);
  overflow: hidden;
}
.h5-menu li {
  padding: 13px 16px;
  font-size: 13px;
  border-bottom: 1px solid var(--g-border, #e5e7eb);
}
.h5-menu li:last-child {
  border-bottom: none;
}
.h5-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  background: var(--g-surface, #fff);
  border-top: 1px solid var(--g-border, #e5e7eb);
}
.h5-tab {
  flex: 1;
  text-align: center;
  padding: 14px 0;
  font-size: 13px;
  color: var(--g-text-muted, #6b7280);
  text-decoration: none;
}
.h5-tab.active {
  color: var(--g-primary, #2563eb);
}
</style>
