import { salesData } from './data.js';

const root = document.querySelector('#chart-root');

export function renderChart(container, data) {
  container.innerHTML = `<div class="chart">${data
    .map(
      (item) =>
        `<div class="bar" style="height:${item.value}px"><span class="label">${item.month}</span><span class="value">${item.value}</span></div>`,
    )
    .join('')}</div>`;
}

renderChart(root, salesData);
