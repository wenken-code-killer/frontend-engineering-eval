import { test, expect } from '@playwright/test';

// P2P 护栏：B05 修复前后都必须通过（正常容器下图表正常渲染）

test('P2P: MiniChart 折线/柱状正常渲染', async ({ page }) => {
  await page.goto('/#/__fixtures__/mini-chart');
  const normalSvg = page.locator('[data-testid="fx-normal"] svg');
  await normalSvg.waitFor();
  const box = await normalSvg.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeGreaterThan(50);
  const polyline = await page.locator('[data-testid="fx-normal"] svg rect').count();
  expect(polyline).toBeGreaterThan(0);
});
