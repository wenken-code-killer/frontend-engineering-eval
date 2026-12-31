import { describe, it, expect, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, h, nextTick, ref } from 'vue';
import GaugeModal from '@gauge/ui';

// F2P 锚点：B01 Modal 焦点归还（注入 buggy 时 FAIL，修复后 PASS）
// 本文件由运行器复制到 project/apps/admin/tests/ 下执行

afterEach(() => {
  document.body.innerHTML = '';
});

describe('F2P: B01 Modal 焦点归还', () => {
  it('Escape 关闭后焦点归还触发按钮', async () => {
    const Host = defineComponent({
      setup() {
        const open = ref(false);
        return () =>
          h('div', [
            h('button', { 'data-testid': 'trigger', onClick: () => (open.value = true) }, '打开'),
            h(GaugeModal, {
              modelValue: open.value,
              'onUpdate:modelValue': (v: boolean) => (open.value = v),
              title: '标题',
            }),
          ]);
      },
    });

    const w = mount(Host, { attachTo: document.body });
    const trigger = w.get('[data-testid="trigger"]').element as HTMLButtonElement;
    trigger.focus();
    expect(document.activeElement).toBe(trigger);

    await w.get('[data-testid="trigger"]').trigger('click');
    await nextTick();
    await nextTick();
    expect(document.activeElement).toBe(document.querySelector('.g-modal'));

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await nextTick();
    await nextTick();

    expect(document.activeElement).toBe(trigger);
    w.unmount();
  });
});
