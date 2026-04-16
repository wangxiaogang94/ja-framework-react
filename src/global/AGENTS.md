# global 目录说明

本目录 `src/global/` 存放应用全局初始化逻辑，在 `src/main.tsx` 启动阶段被调用。

> **维护规则**：每次在本目录新增或修改文件时，必须同步更新本文档的对应章节。

---

## 目录结构

```
src/global/
├── Initial/
│   └── init-token.ts     # Token 初始化（启动时首先执行）
├── config.ts             # 全局运行时配置（window.config）
├── favicon-change.ts     # Favicon 随主题自动切换
└── query-client.ts       # React Query 客户端实例配置
```

---

## config.ts

**用途**：读取 `public/js/config.js` 挂载到 `window.config` 的运行时配置，导出为 `globalConfig`（已自动导入，无需手动 import）。

**ConfigType 字段说明**：

| 字段 | 类型 | 说明 |
|------|------|------|
| `systemName` | `string` | 应用名称，用于 4A 认证系统识别 |
| `title` | `string` | 页面标题 |
| `loginUrl` | `string` | 4A 登录页地址（默认 `http://<host>:32712`） |
| `globalWs` | `string` | 全局 WebSocket 地址 |
| `videoBuffer` | `number?` | 视频缓冲区大小 |
| `videoBufferDelay` | `number?` | 视频缓冲延迟 |
| `videoProxy` | `boolean?` | 是否启用视频代理 |
| `disableZoomHeight` | `number?` | 禁用缩放时的高度阈值 |
| `defaultMapUrl` | `string?` | 默认地图服务地址 |
| `defaultImageries` | `array?` | 默认影像图层配置 |
| `logo` | `string?` | 自定义 Logo URL（替换默认 JALogo） |
| `defaultTheme` | `string?` | 默认主题（`light`/`dark`/`system`） |
| `enableElectricScale` | `boolean?` | 是否启用电力刻度功能 |

**使用方式**（`globalConfig` 已自动导入）：
```tsx
// 无需 import，直接使用
const title = globalConfig.title ?? '默认标题'
const logo = globalConfig.logo ?? null
```

---

## Initial/init-token.ts

**用途**：应用启动时执行的 Token 初始化函数，从 URL 参数或 `localforage`（IndexedDB）中读取 token，并写入 `useUserStore`。

**执行流程**：
1. 检查 URL 中是否有 `?token=xxx` 参数。
2. 若有，存入 `localforage` 并从 URL 中删除该参数（`history.replaceState`）。
3. 若无，从 `localforage` 中读取已存储的 token。
4. 若最终无 token，调用 `useUserStore.getState().logout()` 跳转登录页，返回 `false`。
5. 若有 token，写入 `useUserStore`，返回 `true`。

---

## favicon-change.ts

**用途**：根据系统深色/浅色偏好自动切换浏览器标签页图标（Favicon）。

**导出函数**：

| 函数名 | 说明 |
|--------|------|
| `faviconChange()` | 立即根据当前系统主题设置 Favicon |
| `getFavicon()` | 返回当前主题对应的 Favicon URL |

**逻辑**：优先使用 `globalConfig.logo`，否则亮色主题用 `/favicon.svg`，暗色主题用 `/favicon-dark.svg`。

---

## query-client.ts

**用途**：创建并导出 React Query 的 `QueryClient` 实例，配置全局默认查询行为。

**默认配置**：

| 配置项 | 值 | 说明 |
|--------|----|------|
| `refetchOnWindowFocus` | `false` | 窗口聚焦时不自动重新请求 |
| `retry` | 智能重试 | 后端业务错误（`common`/`dbApi` 类型）不重试；其他网络错误最多重试 3 次 |
| `retryDelay` | 指数退避 | `min(2000 + 1000 × 2ⁿ, 10000)` 毫秒 |
