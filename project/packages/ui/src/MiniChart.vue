<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue';

const props = withDefaults(
  defineProps<{
    type: 'line' | 'bar';
    series: number[];
    labels?: string[];
    height?: number;
    color?: string;
  }>(),
  {
    labels: () => [],
    height: 180,
    color: 'var(--g-primary, #2563eb)',
  },
);

const root = ref<HTMLElement | null>(null);
const width = ref(520);
let ro: ResizeObserver | null = null;

onMounted(() => {
  if (!root.value) return;
  const w = root.value.clientWidth;
  if (w > 0) width.value = Math.round(w);
  if (typeof ResizeObserver === 'undefined') return;
  ro = new ResizeObserver((entries) => {
    const w = entries[0]?.contentRect.width ?? 0;
    if (w > 0) width.value = Math.round(w);
  });
  ro.observe(root.value);
});

onBeforeUnmount(() => {
  ro?.disconnect();
  ro = null;
});

const pad = { top: 16, right: 16, bottom: 24, left: 36 };
const innerW = computed(() => width.value - pad.left - pad.right);
const innerH = computed(() => props.height - pad.top - pad.bottom);

const maxVal = computed(() => Math.max(...props.series, 1));
const minVal = computed(() => Math.min(...props.series, 0));

const points = computed(() =>
  props.series.map((v, i) => {
    const x = pad.left + (props.series.length === 1 ? innerW.value / 2 : (innerW.value * i) / (props.series.length - 1));
    const y = pad.top + innerH.value - ((v - minVal.value) / (maxVal.value - minVal.value || 1)) * innerH.value;
    return { x, y, v };
  }),
);

const linePath = computed(() =>
  points.value.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '),
);

const barWidth = computed(() => Math.max(6, (innerW.value / Math.max(props.series.length, 1)) * 0.6));
const yTicks = computed(() => {
  const step = (maxVal.value - minVal.value) / 4;
  return [0, 1, 2, 3, 4].map((i) => ({ v: minVal.value + step * i, y: pad.top + innerH.value - (innerH.value * i) / 4 }));
});
</script>

<template>
  <figure class="g-chart" :style="{ height: `${height}px` }">
    <svg :viewBox="`0 0 ${width} ${height}`" :width="width" role="img" :aria-label="`图表：${type}`">
      <g v-for="(t, i) in yTicks" :key="i">
        <line :x1="pad.left" :y1="t.y" :x2="width - pad.right" :y2="t.y" stroke="var(--g-border, #e5e7eb)" stroke-width="1" />
        <text :x="pad.left - 6" :y="t.y" text-anchor="end" dominant-baseline="central" font-size="10" fill="var(--g-text-muted, #6b7280)">
          {{ Math.round(t.v) }}
        </text>
      </g>
      <template v-if="type === 'line'">
        <path :d="linePath" fill="none" :stroke="color" stroke-width="2" stroke-linejoin="round" />
        <circle v-for="(p, i) in points" :key="i" :cx="p.x" :cy="p.y" r="3" :fill="color" />
      </template>
      <template v-else>
        <rect
          v-for="(p, i) in points"
          :key="i"
          :x="p.x - barWidth / 2"
          :y="p.y"
          :width="barWidth"
          :height="pad.top + innerH - p.y"
          :fill="color"
          rx="2"
        />
      </template>
      <g v-if="labels.length">
        <text
          v-for="(lb, i) in labels"
          :key="i"
          :x="points[i] ? points[i].x : pad.left"
          :y="height - 6"
          text-anchor="middle"
          font-size="10"
          fill="var(--g-text-muted, #6b7280)"
        >
          {{ lb }}
        </text>
      </g>
    </svg>
    <figcaption v-if="$slots.default" class="g-chart-caption"><slot /></figcaption>
  </figure>
</template>

<style scoped>
.g-chart {
  margin: 0;
  width: 100%;
}
.g-chart svg {
  width: 100%;
  display: block;
}
.g-chart-caption {
  font-size: 12px;
  color: var(--g-text-muted, #6b7280);
  text-align: center;
  margin-top: 4px;
}
</style>
