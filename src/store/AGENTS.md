# store 目录说明

本目录 `src/store/` 存放基于 Zustand 的全局状态管理文件，命名规范为 `useXxx.store.ts`。

> **维护规则**：每次新增或修改 Store 时，必须同步更新本文档的对应章节。

---

## 目录结构

```
src/store/
├── useUser.store.ts              # 用户信息、Token、菜单权限
├── useTheme.store.ts             # 主题模式（light/dark/system/jh-police）
```

---

## Store 详细说明

### useUser.store.ts — 用户状态

**用途**：存储当前登录用户信息、Token 和菜单权限列表。

**状态字段**：

| 字段 | 类型 | 说明 |
|------|------|------|
| `token` | `string \| null` | Bearer Token，由 `initToken` 初始化 |
| `user` | `UserInfo \| null` | 用户信息（姓名、ID 等） |

**Actions**：
- `logout()`：清除 token 和用户信息，跳转到 4A 登录页。

**持久化**：Token 存储在 `localforage`（IndexedDB），不使用 Zustand persist 中间件。

---

### useTheme.store.ts — 主题状态

**用途**：管理当前主题模式，持久化到 `localStorage`。

**状态字段**：

| 字段 | 类型 | 说明 |
|------|------|------|
| `mode` | `ThemeSetting` | 当前主题：`system` / `light` / `dark` / `jh-police` |

**Actions**：
- `setMode(mode)`：切换主题，同步更新 `document.documentElement` 的 `data-theme` 属性，并持久化到 `localStorage`。

**持久化**：使用 Zustand `persist` 中间件，存储到 `localStorage` 的 `theme-storage` 键。

---

## 新增 Store 规范

- 文件命名：`useXxx.store.ts`，Store Hook 同名导出为默认导出。
- 类型声明：分别定义 `StateType` 和 `ActionsType`，传入 `create<StateType & ActionsType>()`。
- 必须使用 `devtools` 中间件，且 `enabled: import.meta.env.DEV`（仅开发环境启用）。
- 需要持久化时，在 `devtools` 内部嵌套 `persist` 中间件。
- 同步在本文档中补充新 Store 的说明。

**模板**：
```tsx
// src/store/useXxx.store.ts
import { create } from 'zustand'
import { devtools, persist, createJSONStorage } from 'zustand/middleware'

type StateType = { value: string }
type ActionsType = { setValue: (v: string) => void }

const useXxxStore = create<StateType & ActionsType>()(
  devtools(
    persist(
      (set) => ({
        value: '',
        setValue: (v) => set({ value: v }, false, 'setValue'),
      }),
      {
        name: 'xxx-storage',
        storage: createJSONStorage(() => localStorage),
      },
    ),
    { name: 'xxx-store', enabled: import.meta.env.DEV },
  ),
)

export default useXxxStore
```

## 使用规范

```tsx
// 组件内：选择器模式，只订阅需要的字段
const value = useXxxStore((s) => s.value)
const setValue = useXxxStore((s) => s.setValue)

// 组件外：getState() 读取，setState() 修改
const value = useXxxStore.getState().value
useXxxStore.setState({ value: 'new' })
```
