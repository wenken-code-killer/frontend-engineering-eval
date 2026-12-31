# Gauge App（Capacitor 壳）

App 端采用 **Capacitor 壳策略**：原生工程只是外壳，Web 资产直接复用 H5 端的构建产物（`apps/h5/dist`）——零业务代码重复，仓库体积最小。

## 结构

```text
apps/app/
├─ capacitor.config.json   # webDir 指向 h5 构建
└─ README.md               # 本文件（无其余源码）
```

## 使用（首次需要安装依赖，已按需延后以控制体积）

```bash
# 1. 构建 H5 资产
npm run build --workspace @gauge/h5

# 2. 安装 Capacitor CLI（全局或 npx）
npx cap init 已由 capacitor.config.json 提供

# 3. 添加平台（生成原生工程，不进 git）
npm i -D @capacitor/cli @capacitor/core @capacitor/android @capacitor/ios
npx cap add android
npx cap add ios

# 4. 同步 Web 资产并打开 IDE
npx cap sync
npx cap open android   # 或 open ios
```

## 体积控制约定

- `apps/app/ios`、`apps/app/android`（Capacitor 生成的原生工程）**不进 git**（见根 `.gitignore`）
- 仓库只保留 `capacitor.config.json` 与本说明——App 端真正的业务逻辑与 UI 全部在 `apps/h5`
- bug 投放：App 端缺陷一律落在 `apps/h5` 源码上（原生壳极少出业务 bug），评测按 H5 快照执行
