<script setup lang="ts">
import { onMounted, ref } from 'vue';
import GaugeMiniChart from '@gauge/ui';

/** Playwright fixture：容器延迟 100ms 出现（v-if），模拟真实页面中图表晚于首帧布局 */
const shown = ref(false);
onMounted(() => {
  setTimeout(() => {
    shown.value = true;
  }, 100);
});
</script>

<template>
  <div class="fx-page">
    <div v-if="shown" class="fx-delayed" data-testid="fx-delayed">
      <GaugeMiniChart type="line" :series="[3, 7, 4, 9, 6]" />
    </div>
    <div class="fx-normal" data-testid="fx-normal">
      <GaugeMiniChart type="bar" :series="[1, 2, 3]" />
    </div>
  </div>
</template>

<style scoped>
.fx-page {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.fx-delayed {
  width: 600px;
}
.fx-normal {
  width: 600px;
}
</style>
