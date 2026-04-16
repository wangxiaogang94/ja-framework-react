# JA Framework React — 项目 AGENTS 规则

> **所有 AI 回复和代码注释必须使用中文。**

---

## 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 构建工具 | Vite | ^7.2.4 |
| 前端框架 | React | ^18.3.1 |
| 类型系统 | TypeScript | ~5.6.2 |
| UI 组件库 | Ant Design (antd) | ^5.22.5 |
| CSS 方案 | TailwindCSS + Less | ^3.4.17 |
| 路由 | React Router | ^7.0.2 |
| 状态管理 | Zustand | ^5.0.2 |
| 服务端状态 | @tanstack/react-query | ^5.62.8 |
| 国际化 | i18next + react-i18next | ^25.7.3 / ^16.5.0 |
| 工具库 | ahooks、dayjs、clsx、tailwind-merge、mitt | — |
| HTTP 客户端 | Axios | ^1.7.9 |
| 包管理器 | pnpm | — |

---

## 路径别名

项目使用 `@/*` 映射到 `./src/*`（在 `tsconfig.json` 和 Vite 配置中均已设置）。

**所有导入路径必须使用 `@/` 别名**，禁止使用相对路径跨目录引用（同目录文件内的相对引用除外）。

---

## 自动导入规则

项目通过 `unplugin-auto-import` 插件（配置见 `plugins/auto-import.ts`）在全局自动注入以下标识符，**不得手动 import**：

### React 核心
`memo`、`useState`、`useEffect`、`useMemo`、`useContext`、`useRef`

### React 类型（type-only）
`FC`、`ReactNode`

### ahooks
`useMemoizedFn`、`useBoolean`

### React Router
`useHref`、`useInRouterContext`、`useLocation`、`useNavigate`、`useNavigationType`、`useOutlet`、`useOutletContext`、`useParams`、`useResolvedPath`、`useRoutes`

### React Query
`useQuery`、`useMutation`、`useQueryClient`

### 工具
- `clsx` — 类名条件拼接（`clsx` 包的默认导出）
- `dayjs` — 日期处理（通过 `@/utils/pkg-transport` 中转导出）
- `globalConfig` — 全局运行时配置（`@/global/config` 默认导出）
- `local` — 本地存储（`localforage` 命名空间导入）
- `useTranslation` — 国际化 Hook（`react-i18next`）

> 如果在代码中手动 import 以上标识符，将与自动导入冲突，导致 ESLint 报错或运行时异常。

---

## 国际化规则

1. 翻译文件使用 YAML 格式，位于 `src/langs/zh.yml` 和 `src/langs/en.yml`。
2. 新增翻译键时，**必须同时写入 `zh.yml` 和 `en.yml`**。
3. 使用方式：`const { t } = useTranslation()`，然后 `t('namespace.key', { defaultValue: '中文默认值' })`。
4. `defaultValue` 始终为中文，与 `zh.yml` 保持一致。
5. 键名组织规则：`common.xxx`、`login.xxx`、`situation.xxx` 等命名空间前缀。

---

## 空值安全规则

- 访问后端返回的数据时，必须使用可选链 `?.` 和空值合并 `??`。
- 数组默认值使用 `src/constant/data.ts` 中的 `emtpyArray` 常量，避免在渲染中重复创建空数组引用。
- 禁止对可能为 `null`/`undefined` 的值直接调用方法或访问属性。

---

## 代码风格

### 整洁要求
- 禁止提交 `console.log`（调试用途除外，需在 PR 前清理）。
- 禁止使用 `any` 类型，必须声明明确的 TypeScript 类型。
- 禁止硬编码颜色值，必须使用语义化 Tailwind 类名（`text-fore`、`bg-ground-*`、`text-primary`、`bg-hightlight` 等）。

### React Hooks
- 事件处理函数使用 `useMemoizedFn`（ahooks）包裹，替代 `useCallback`。
- 数据请求优先使用 `useQuery` / `useMutation`（React Query），不在组件外直接调用 API 函数。

### 样式
- 优先使用 TailwindCSS 原子类。
- 需要条件拼接类名时使用自动导入的 `clsx`。
- 需要合并外部传入的 `className`（解决 Tailwind 冲突）时使用 `cn`（需手动 `import { cn } from '@/lib/utils'`）。
- 主题色系统定义在 `src/assets/style/root.less`，通过 `data-theme` 属性切换。

### 图标使用
- 项目内自定义图标放在 `src/assets/icons/jsx/`，以 `Icon` 前缀命名，使用 `currentColor` 和 `1em` 尺寸。
- 导航菜单图标以 `MenuIcon` 前缀命名。
- 通用图标可使用 `@ant-design/icons`。

---

## 项目目录结构

```
ja-framework-react/
├── public/                    # 静态资源（config.js 运行时配置等）
├── plugins/                   # Vite 插件配置
│   └── auto-import.ts         # unplugin-auto-import 配置
├── vite-config/               # Vite 构建配置（分环境）
├── src/
│   ├── main.tsx               # 应用入口
│   ├── App.tsx                # 根布局组件（Header + Navigator + Outlet）
│   ├── assets/                # 静态资源（图标、图片、样式）       → 详见 src/assets/AGENTS.md
│   ├── components/            # 全局公共组件                       → 详见 src/components/AGENTS.md
│   ├── config/                # 应用级配置（antd 主题等）           → 详见 src/config/AGENTS.md
│   ├── constant/              # 全局常量                           → 详见 src/constant/AGENTS.md
│   ├── global/                # 全局初始化逻辑（Token、配置等）     → 详见 src/global/AGENTS.md
│   ├── hooks/                 # 自定义 React Hooks                 → 详见 src/hooks/AGENTS.md
│   ├── langs/                 # 国际化翻译文件                     → 详见 src/langs/AGENTS.md
│   ├── lib/                   # 通用工具库（cn 函数等）             → 详见 src/lib/AGENTS.md
│   ├── pages/                 # 页面级组件                         → 详见 src/pages/AGENTS.md
│   ├── router/                # 路由配置                           → 详见 src/router/AGENTS.md
│   ├── service/               # HTTP 请求（Axios 实例 + API 模块） → 详见 src/service/AGENTS.md
│   ├── store/                 # Zustand 全局状态                   → 详见 src/store/AGENTS.md
│   └── utils/                 # 通用工具函数                       → 详见 src/utils/AGENTS.md
├── tailwind.config.js         # TailwindCSS 配置（语义化颜色扩展）
├── tsconfig.json              # TypeScript 配置
├── eslint.config.js           # ESLint 配置
└── package.json               # 依赖与脚本
```

---

## 目录文档维护规则

每个 `src/` 子目录均有各自的 `AGENTS.md`，记录该目录的文件清单、用法说明和扩展规范。

**AI 每次在某目录新增、删除或重命名文件时，必须同步更新该目录的 `AGENTS.md`。**

---

## 新增功能模块标准文件结构

新增一个完整的功能模块通常涉及以下文件（按创建顺序）：

1. **页面组件**：`src/pages/my-feature/index.tsx`
2. **路由配置**：`src/router/modules/my-feature.tsx`（使用 `React.lazy` 懒加载）
3. **路由注册**：在 `src/router/index.tsx` 的 `children` 中添加
4. **导航菜单**：在 `src/components/Navigator/index.tsx` 的 `menus` 数组中添加
5. **API 模块**（如需）：`src/service/modules/my-feature/index.ts` + `types.d.ts`
6. **国际化**（如需）：在 `src/langs/zh.yml` 和 `en.yml` 中添加翻译键
7. **状态管理**（如需）：`src/store/useMyFeature.store.ts`

---

## 常用脚本

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动本地开发服务器 |
| `pnpm build` | TypeScript 编译 + Vite 生产构建 |
| `pnpm ts` | 仅运行 TypeScript 类型检查（`tsc --noEmit`） |
| `pnpm lint` | ESLint 代码检查 |
| `pnpm preview` | 预览生产构建产物 |

---

## 完成任务前验收检查

每次完成代码修改后，必须确保以下两项通过：

```bash
pnpm ts      # TypeScript 类型检查无错误
pnpm lint    # ESLint 检查无错误
```
