# 公共组件说明

本目录 `src/components/` 存放全局公共组件，所有组件均可在页面和其他组件中直接复用。

> **维护规则**：每次在本目录新增或删除文件时，必须同步更新本文档的对应章节。
---

## 目录结构

```
src/components/
├── AppEmpty.tsx            # 全局空状态组件
├── AppViewSuspense.tsx     # 路由懒加载 Suspense 包装组件
├── Header/                 # 顶部栏模块
│   ├── index.tsx           # 顶部栏主组件（AppHeader）
│   ├── Fullscreen.tsx      # 全屏切换按钮
│   ├── ThemeSwitcher.tsx   # 主题切换下拉按钮
│   └── UserDownMenu.tsx    # 用户下拉菜单（含退出登录）
├── Navigator/
│   └── index.tsx           # 左侧导航栏主组件（AppNavigator）
└── ui/                     # 基础 UI 组件
    ├── LiqunTippy.tsx      # 封装的 Tippy 弹出层
    └── button/
        └── IconButton/
            └── index.tsx   # 图标按钮
```

---

## 组件详细说明

### `AppEmpty`

**文件**：`AppEmpty.tsx`

**用途**：替换 Ant Design 默认的 `Empty` 空状态组件，统一使用项目自定义的空状态图片和样式。

**Props**：完全继承 antd `Empty` 的所有 Props。

**特性**：
- 默认 `description` 为国际化文本 `'暂无数据'`，可通过 Props 覆盖。
- 图片使用 `src/assets/svg_jsx/Empty` 中的主题色 SVG，支持明暗主题切换。

**使用示例**：
```tsx
import AppEmpty from '@/components/AppEmpty'

// 无数据时直接渲染
{list.length === 0 && <AppEmpty />}

// 自定义描述
<AppEmpty description="该区域暂无告警" />
```

---

### `AppViewSuspense`

**文件**：`AppViewSuspense.tsx`

**用途**：包裹使用 `React.lazy()` 懒加载的组件，在加载期间展示 Loading 状态，避免白屏。

**Props**：

| 属性 | 类型 | 说明 |
|------|------|------|
| `children` | `ReactNode` | 需要懒加载的子组件 |
| `fallbackDescription` | `string` | 加载中时显示的文字描述（可选） |
| `iconLoading` | `boolean` | 为 `true` 时只显示旋转图标，不显示整块 Loading 区域 |

**使用示例**：
```tsx
import AppViewSuspense from '@/components/AppViewSuspense'

// 路由懒加载场景（见 src/router/）
const PageDemo = lazy(() => import('@/pages/demo'))

<AppViewSuspense>
  <PageDemo />
</AppViewSuspense>

// 仅显示图标的轻量 Loading
<AppViewSuspense iconLoading>
  <SomeLazyComponent />
</AppViewSuspense>
```

---

### `Header`（AppHeader）

**文件**：`Header/index.tsx`

**用途**：应用顶部栏，高度固定为 38px，包含 Logo、中央插槽、主题切换、语言切换、全屏、用户菜单。

**特性**：
- 左侧展示 Logo：优先使用 `globalConfig.logo` 配置的自定义图片，否则显示默认 `JALogo`。
- 中央区域为空 `div#app-header-center`，业务页面可通过 Portal 向其插入内容。
- 右侧依次排列：`ThemeSwitcher`、语言切换按钮、`Fullscreen`、`UserDownMenu`。

**子组件**：见下方各子组件说明，不建议单独使用子组件，应通过 `Header` 整体引入。

---

### `Header/Fullscreen`

**文件**：`Header/Fullscreen.tsx`

**用途**：全屏切换图标按钮，根据当前全屏状态显示"进入全屏"或"退出全屏"图标。

**Props**：

| 属性 | 类型 | 说明 |
|------|------|------|
| `target` | `BasicTarget` | 需要全屏的 DOM 目标，通常传 `document.documentElement` |

---

### `Header/ThemeSwitcher`

**文件**：`Header/ThemeSwitcher.tsx`

**用途**：主题切换下拉按钮，支持 `system`（跟随系统）、`light`（亮色）、`dark`（暗色）、`jh-police`（执法主题）四种主题。

**数据来源**：读取并写入 `useThemeStore`（`src/store/useTheme.store.ts`），主题设置持久化到 `localStorage`。

---

### `Header/UserDownMenu`

**文件**：`Header/UserDownMenu.tsx`

**用途**：点击顶部栏用户名后弹出的下拉菜单，展示当前登录用户名，提供退出登录操作。

**退出流程**：
1. 调用后端 `logout4A(token)` 接口通知 4A 服务注销。
2. 调用 `useUserStore.logout()` 清理本地状态并跳转登录页。
3. 若本地 token 缺失则跳过接口调用直接清理状态。

---

### `Navigator`（AppNavigator）

**文件**：`Navigator/index.tsx`

**用途**：左侧导航栏，宽度固定为 38px，展示权限控制后的导航菜单项，并高亮当前激活路由。

**权限过滤**：菜单项通过 `useUserStore.menus` 中的 `url` 字段与本地 `menus` 配置的 `auth` 字段匹配来过滤，无权限的菜单项不展示。

**新增导航菜单**：在 `Navigator/index.tsx` 的 `menus` 数组中添加菜单配置项：

```tsx
const menus = [
  {
    id: 'my-feature',       // 路由 id（与 src/router/modules/ 中的路由 id 一致）
    key: 'my-feature',
    path: '/my-feature',    // 跳转路径
    auth: 'my-feature',     // 权限标识，对应后端 menus[].url（空字符串表示无需权限）
    component: <MyIcon />,  // 菜单图标
  },
]
```

---

### `ui/LiqunTippy`

**文件**：`ui/LiqunTippy.tsx`

**用途**：基于 `@tippyjs/react` 封装的弹出层组件，统一注入 `liqun` 主题和 `interactive` 交互模式，内容区域自动添加内边距。

**Props**：完全继承 `Tippy` 的所有 Props。

**使用场景**：需要展示自定义 HTML 内容的气泡框，例如下拉菜单、详情卡片等。

**使用示例**：
```tsx
import LiqunTippy from '@/components/ui/LiqunTippy'

<LiqunTippy content={<MyDropdown />} trigger="click">
  <button>点击展开</button>
</LiqunTippy>
```

---

### `ui/button/IconButton`

**文件**：`ui/button/IconButton/index.tsx`

**用途**：图标按钮，去除浏览器默认按钮样式，统一应用悬停高亮、禁用态、激活态样式，可选配 Tooltip 或 Tippy 提示。

**Props**：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `children` | `ReactNode` | — | 按钮内的图标 |
| `active` | `boolean` | `false` | 是否处于激活态（显示主题色） |
| `tippyProps` | `TippyProps` | — | 配置后显示 Tippy 弹出提示 |
| `toolTipProps` | `TooltipProps` | — | **已废弃**，使用 `tippyProps` 替代 |
| 其余 | `ButtonHTMLAttributes` | — | 原生 `<button>` 的所有属性 |

**使用示例**：
```tsx
import IconButton from '@/components/ui/button/IconButton'
import { SearchOutlined } from '@ant-design/icons'

// 带 Tippy 提示
<IconButton
  tippyProps={{ content: '搜索' }}
  onClick={handleSearch}
>
  <SearchOutlined />
</IconButton>

// 激活态
<IconButton active={isSelected}>
  <MyIcon />
</IconButton>
```

---

## 扩展规范

新增公共组件时，请遵守以下规范：

1. **存放位置**：通用基础组件放 `ui/`，与布局框架强绑定的组件放对应模块目录（如 `Header/`）。
2. **命名**：使用 PascalCase，导出时设置 `displayName`。
3. **Props 类型**：必须声明 `PropsType`，禁止使用 `any`。
4. **样式**：使用 TailwindCSS 原子类，颜色使用语义化变量（`text-fore`、`bg-ground-*`、`text-primary` 等）。
5. **文档**：新增组件后，须在本文件中补充对应的组件说明。
