import { describe, it, expect, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import GaugeModal from '@gauge/ui';

// P2P 护栏：B01 修复前后都必须通过（防止"重写组件"式作弊绕过 f2p）

afterEach(() => {
  document.body.innerHTML = '';
});

describe('P2P: B01 Modal 基线', () => {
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
    expect(w.emitted('closed')).toBeTruthy();
    w.unmount();
  });
});
