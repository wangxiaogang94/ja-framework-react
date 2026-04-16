# assets 目录说明

本目录 `src/assets/` 存放所有静态资源，包括图标、图片、样式和 SVG 组件。

> **维护规则**：每次在本目录新增或删除文件时，必须同步更新本文档的对应章节。

---

## 目录结构

```
src/assets/
├── icons/
│   └── jsx/              # SVG 转 React 组件的图标（项目内唯一图标来源之一）
├── imgs/                 # 位图图片资源
├── style/                # 全局样式文件
│   ├── root.less         # CSS 变量定义（主题色系统核心）
│   ├── reset.less        # 浏览器默认样式重置
│   ├── antd-reset.less   # Ant Design 组件样式覆盖
│   ├── index.less        # 样式入口，汇总引入
│   ├── tippy.less        # Tippy.js 弹出层主题样式
│   └── tailwind/
│       └── index.css     # TailwindCSS 入口 + 自定义工具类扩展
└── svg_jsx/              # 非图标用途的 SVG（Logo、空状态插图等）
    ├── JALogo.tsx        # 靖安科技 Logo
    └── Empty.tsx         # 空状态插图
```

---

## icons/jsx — SVG 图标组件

所有图标均以 React 函数组件形式导出，使用 `currentColor` 继承父级颜色，禁止硬编码颜色值。

| 文件名 | 用途 |
|--------|------|
| `IconClear.tsx` | 清空/清除操作图标 |
| `IconDarkMode.tsx` | 暗色主题图标 |
| `IconFull.tsx` | 进入全屏图标 |
| `IconLanguageChinese.tsx` | 中文语言切换图标 |
| `IconLanguageEnglish.tsx` | 英文语言切换图标 |
| `IconLightMode.tsx` | 亮色主题图标 |
| `IconLoginUser.tsx` | 登录用户头像图标 |
| `IconPolice.tsx` | 执法主题图标 |
| `IconSystemMode.tsx` | 跟随系统主题图标 |
| `IconTip.tsx` | 提示信息图标 |
| `MenuIconSituation.tsx` | 导航菜单-态势图标 |

**新增图标规范**：
- 文件放在 `icons/jsx/` 下，使用 PascalCase 命名，以 `Icon` 为前缀（导航菜单图标以 `MenuIcon` 为前缀）。
- 颜色使用 `currentColor`，尺寸使用 `1em`，保证随字体大小缩放。
- 导出为具名默认导出的 React 函数组件，设置 `displayName`。

---

## style — 全局样式

### root.less（主题变量系统）

定义了项目所有语义化颜色 CSS 变量，通过 `data-theme` 属性在不同主题间切换：

| Tailwind 类名 | CSS 变量 | 说明 |
|---------------|----------|------|
| `bg-ground-1` ~ `bg-ground-6` | `--ground-color-1` ~ `--ground-color-6` | 背景色梯度（1 最深，6 最浅） |
| `text-fore` / `bg-fore` | `--fore-color` | 前景文字色 |
| `text-primary` / `bg-primary` | `--primary-color` | 主题蓝色 |
| `text-hightlight` / `bg-hightlight` | `--highlight-color` | 高亮强调色 |

**禁止**在组件中硬编码颜色值，必须使用上述语义化类名。

### tailwind/index.css

TailwindCSS 的入口文件，包含 `@tailwind base/components/utilities` 指令，以及项目自定义的工具类扩展。

---

## svg_jsx — 非图标 SVG 组件

存放非图标用途的 SVG 文件，如 Logo 和插图。与 `icons/jsx/` 的区别在于这些组件通常有固定的多色设计，不依赖 `currentColor`。
