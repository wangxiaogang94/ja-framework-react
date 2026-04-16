# pages 目录说明

本目录 `src/pages/` 存放所有页面级组件，按功能模块组织子目录。

> **维护规则**：每次新增或删除页面模块时，必须同步更新本文档的对应章节。

---

## 目录结构

```
src/pages/
├── situation/            # 态势感知模块
│   ├── index.tsx         # 态势主页面（布局容器）
│   └── action/
│       └── index.tsx     # 态势操作子页面
└── demo/                 # 开发演示页面（仅开发环境可访问）
    └── index.tsx
```

---

## 页面模块说明

### situation — 态势感知

**路由路径**：`/`（根路径）

**说明**：项目主功能模块，提供态势感知展示能力。包含布局容器页面（`index.tsx`）和操作子页面（`action/index.tsx`）。

### demo — 开发演示

**路由路径**：`/demo`

**说明**：仅在开发环境（`import.meta.env.DEV`）下可访问的演示页面，用于调试和展示组件效果。**生产构建时此路由不会被注册**，无需担心泄露。

---

## 新增页面模块规范

1. 在 `src/pages/` 下创建新模块目录，入口文件为 `index.tsx`。
2. 页面组件使用默认导出，组件名使用 PascalCase。
3. 在 `src/router/modules/` 下创建对应路由配置文件，使用 `React.lazy()` 懒加载页面。
4. 在 `src/router/index.tsx` 中注册路由。
5. 若页面需要导航入口，在 `src/components/Navigator/index.tsx` 的 `menus` 数组中添加菜单项。
6. 同步在本文档中补充新页面的说明。

**页面组件模板**：
```tsx
// src/pages/my-feature/index.tsx
const PageMyFeature: FC = () => {
  const { t } = useTranslation()
  return (
    <div className="h-full bg-ground-2 p-4">
      <h1 className="text-fore text-lg">
        {t('myFeature.title', { defaultValue: '我的功能' })}
      </h1>
    </div>
  )
}

export default PageMyFeature
```
