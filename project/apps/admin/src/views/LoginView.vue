<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../store/auth';

const router = useRouter();
const auth = useAuthStore();

const username = ref('');
const password = ref('');

async function onSubmit() {
  const ok = await auth.login(username.value.trim(), password.value);
  if (ok) router.push({ name: 'orders' });
}
</script>

<template>
  <div class="login-page">
    <form class="login-card" @submit.prevent="onSubmit">
      <h1 class="login-title">Gauge 管理后台</h1>
      <label class="login-field">
        <span>用户名</span>
        <input v-model="username" type="text" autocomplete="username" data-testid="login-username" />
      </label>
      <label class="login-field">
        <span>密码</span>
        <input v-model="password" type="password" autocomplete="current-password" data-testid="login-password" />
      </label>
      <p v-if="auth.loginError" class="login-error" role="alert" data-testid="login-error">{{ auth.loginError }}</p>
      <button type="submit" class="login-submit" :disabled="auth.loggingIn" data-testid="login-submit">
        {{ auth.loggingIn ? '登录中…' : '登录' }}
      </button>
      <p class="login-hint">演示账号：admin / gauge-demo</p>
    </form>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.login-card {
  width: 320px;
  background: var(--g-surface);
  border: 1px solid var(--g-border);
  border-radius: var(--g-radius-lg);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: var(--g-spacing-3);
}
.login-title {
  margin: 0 0 4px;
  font-size: 16px;
  font-weight: 500;
  text-align: center;
}
.login-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
}
.login-field input {
  padding: 8px 10px;
  border: 1px solid var(--g-border);
  border-radius: var(--g-radius-sm);
  background: var(--g-surface);
  color: var(--g-text);
}
.login-field input:focus-visible {
  outline: 2px solid var(--g-primary);
  outline-offset: 1px;
}
.login-error {
  margin: 0;
  color: var(--g-danger);
  font-size: 12px;
}
.login-submit {
  padding: 9px 0;
  border: none;
  border-radius: var(--g-radius-sm);
  background: var(--g-primary);
  color: #fff;
  cursor: pointer;
  font-size: 14px;
}
.login-submit:disabled {
  opacity: 0.6;
  cursor: default;
}
.login-hint {
  margin: 0;
  font-size: 12px;
  color: var(--g-text-muted);
  text-align: center;
}
</style>
