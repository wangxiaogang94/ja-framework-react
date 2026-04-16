# router 目录说明

本目录 `src/router/` 存放所有路由配置，采用模块化拆分方式管理。

> **维护规则**：每次新增或删除路由模块时，必须同步更新本文档的对应章节。

---

## 目录结构

```
src/router/
├── index.tsx             # 路由入口，组装所有路由模块并创建 router 实例
└── modules/              # 路由模块（按页面功能拆分）
    ├── situation.tsx     # 态势感知路由
    └── demo.tsx          # 开发演示路由（仅开发环境注册）
```

---

## index.tsx

**用途**：使用 `createBrowserRouter` 创建路由实例，以 `App` 组件为根布局，将所有模块路由注册为子路由。

**路由树结构**：
```
/                     → App.tsx（根布局：Header + Navigator + Outlet）
├── /                 → PageSituation（态势主页，index 路由）
│   └── /action       → PageSituationAction
└── /demo             → PageDemo（仅开发环境）
```

---

## 路由模块说明

### modules/situation.tsx — 态势感知路由

**路由 ID**：`situation`  
**路径**：`/`（根路径，index 路由）  
**页面**：`src/pages/situation/index.tsx`

### modules/demo.tsx — 开发演示路由

**路由 ID**：`demo`  
**路径**：`/demo`  
**页面**：`src/pages/demo/index.tsx`  
**注意**：该路由仅在 `import.meta.env.DEV` 为 `true` 时注册，生产构建不包含此路由。

---

## 新增路由模块规范

1. 在 `src/router/modules/` 下新建路由文件，使用 `kebab-case` 命名，如 `my-feature.tsx`。
2. 页面组件使用 `lazy()` 懒加载，配合 `AppViewSuspense` 处理加载状态。
3. 路由 `id` 必须唯一，与 `Navigator` 中的菜单 `id` 保持一致（用于导航激活态判断）。
4. 在 `src/router/index.tsx` 的 `children` 数组中注册新路由。
5. 同步在本文档中补充新路由的说明。

**路由模块模板**：
```tsx
// src/router/modules/my-feature.tsx
import { lazy } from 'react'
import { RouteObject } from 'react-router'
import AppViewSuspense from '@/components/AppViewSuspense'

const PageMyFeature = lazy(() => import('@/pages/my-feature'))

export default {
  id: 'my-feature',
  path: 'my-feature',
  element: (
    <AppViewSuspense>
      <PageMyFeature />
    </AppViewSuspense>
  ),
} as RouteObject
```
