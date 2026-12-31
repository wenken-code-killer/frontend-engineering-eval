import { describe, it, expect, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import GaugeModal from '@gauge/ui';
import GaugeMiniChart from '@gauge/ui';

// UI 组件健康规格：bug 注入时，对应断言转为该 bug 的 fail-to-pass 锚点

afterEach(() => {
  document.body.innerHTML = '';
});

describe('GaugeModal 健康规格', () => {
  it('关闭态不渲染面板', () => {
    const w = mount(GaugeModal, { props: { modelValue: false }, attachTo: document.body });
    expect(document.querySelector('.g-modal')).toBeNull();
    w.unmount();
  });

  it('打开时焦点进入面板', async () => {
    const w = mount(GaugeModal, { props: { modelValue: true }, attachTo: document.body });
    await nextTick();
    await nextTick();
    expect(document.activeElement).toBe(document.querySelector('.g-modal'));
    w.unmount();
  });

  it('Escape 关闭并 emit update:modelValue=false', async () => {
    const w = mount(GaugeModal, { props: { modelValue: true }, attachTo: document.body });
    await nextTick();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await nextTick();
    expect(w.emitted('update:modelValue')?.[0]).toEqual([false]);
    w.unmount();
  });
});

describe('GaugeMiniChart 健康规格', () => {
  it('折线点数与 series 数一致', () => {
    const w = mount(GaugeMiniChart, { props: { type: 'line', series: [3, 7, 4, 9, 6] } });
    const points = w.find('path').attributes('d') || '';
    expect(points.split('L').length).toBe(4); // M + 4 段 L
    w.unmount();
  });

  it('柱状图渲染 series 个矩形', () => {
    const w = mount(GaugeMiniChart, { props: { type: 'bar', series: [1, 2, 3] } });
    expect(w.findAll('rect').length).toBe(3);
    w.unmount();
  });
});
