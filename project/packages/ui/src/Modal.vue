<script setup lang="ts">
import { nextTick, ref, watch, onBeforeUnmount } from 'vue';

const props = defineProps<{
  modelValue: boolean;
  title?: string;
  width?: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void;
  (e: 'closed'): void;
}>();

const panel = ref<HTMLElement | null>(null);
let lastFocused: HTMLElement | null = null;

let cleanupFns: Array<() => void> = [];

function bindEscape() {
  const onKey = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape') emit('update:modelValue', false);
  };
  document.addEventListener('keydown', onKey);
  cleanupFns.push(() => document.removeEventListener('keydown', onKey));
}

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      lastFocused = (document.activeElement as HTMLElement) || null;
      bindEscape();
      await nextTick();
      panel.value?.focus();
    } else {
      cleanupFns.forEach((fn) => fn());
      cleanupFns = [];
      const target = lastFocused;
      lastFocused = null;
      await nextTick();
      if (target && document.contains(target)) target.focus();
      emit('closed');
    }
  },
);

onBeforeUnmount(() => {
  cleanupFns.forEach((fn) => fn());
  cleanupFns = [];
});

function close() {
  emit('update:modelValue', false);
}
</script>

<template>
  <Teleport to="body">
    <div v-if="modelValue" class="g-modal-overlay" @click.self="close">
      <div
        ref="panel"
        class="g-modal"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
        tabindex="-1"
        :style="{ width: width || '480px' }"
      >
        <header class="g-modal-header">
          <h3 class="g-modal-title">{{ title }}</h3>
          <button class="g-modal-close" type="button" aria-label="关闭" @click="close">×</button>
        </header>
        <div class="g-modal-body">
          <slot />
        </div>
        <footer v-if="$slots.footer" class="g-modal-footer">
          <slot name="footer" />
        </footer>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.g-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.g-modal {
  background: var(--g-surface, #fff);
  border-radius: var(--g-radius-lg, 12px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 96px);
  display: flex;
  flex-direction: column;
}
.g-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  border-bottom: 1px solid var(--g-border, #e5e7eb);
}
.g-modal-title {
  margin: 0;
  font-size: 15px;
  font-weight: 500;
  color: var(--g-text, #111827);
}
.g-modal-close {
  border: none;
  background: transparent;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  color: var(--g-text-muted, #6b7280);
  padding: 4px 8px;
  border-radius: 6px;
}
.g-modal-close:focus-visible {
  outline: 2px solid var(--g-primary, #2563eb);
}
.g-modal-body {
  padding: 16px 18px;
  overflow: auto;
}
.g-modal-footer {
  padding: 12px 18px;
  border-top: 1px solid var(--g-border, #e5e7eb);
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
