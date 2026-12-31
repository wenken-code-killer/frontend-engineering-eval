import { test, expect } from '@playwright/test';

// F2P 锚点：B05 MiniChart 延迟布局（运行器复制到 project/e2e/specs/ 后执行）
// 路由为 hash 模式：/#/__fixtures__/mini-chart

test('F2P: MiniChart 在延迟布局后仍渲染出可见宽度', async ({ page }) => {
  await page.goto('/#/__fixtures__/mini-chart');
  await page.waitForSelector('[data-testid="fx-delayed"]');
  await page.waitForTimeout(200);
  const box = await page.locator('[data-testid="fx-delayed"] svg').boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeGreaterThan(50);
});
