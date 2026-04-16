---
name: frontend-standard
description: '前端开发编码规范。在编写任何前端代码（包括 TypeScript、React 组件、地图开发）时必须遵循此规范。涵盖基础编码规范、React 组件开发规范和地图开发规范。'
metadata:
  author: team
  version: '1.0.0'
---

# 前端开发编码规范（Frontend Standard）

在编写任何前端代码时，必须严格遵循以下规范。本规范覆盖三大领域：**基础编码规范**、**React 组件开发规范**、**地图开发规范**。

## 适用场景

- 编写新的 TypeScript / JavaScript 代码
- 编写或修改 React 组件
- 编写地图相关代码（Mapbox GL、Cesium、Deck.gl 等）
- 代码重构与优化
- Code Review

---

## 一、前端基础规范

### 1.1 代码格式化

- 使用 **Prettier** 统一代码风格，提交前确保代码已格式化
- 遵循项目中 `.prettierrc` 的配置，不要覆盖或绕过

### 1.2 语义化命名

| 场景 | 命名规则 | 示例 |
| --- | --- | --- |
| 变量、函数 | camelCase（驼峰） | `getUserInfo`, `isVisible` |
| 构造函数、类、React 组件 | PascalCase（帕斯卡） | `UserService`, `MapLayer` |
| 常量 | UPPER_SNAKE_CASE | `MAX_RETRY_COUNT`, `API_BASE_URL` |
| 文件、文件夹（通用） | camelCase | `utils/`, `mapHelper.ts` |
| 文件、文件夹（组件） | PascalCase | `UserCard/`, `MapPanel.tsx` |
| 布尔变量 | `is` / `has` / `should` / `can` 前缀 | `isLoading`, `hasPermission` |
| 事件处理函数 | `handle` + 事件名 或 `on` + 事件名 | `handleClick`, `onSubmit` |
| 自定义 Hook | `use` 前缀 | `useMapInstance`, `useEntityData` |
| 接口/类型 | PascalCase，不加 `I` 前缀 | `UserInfo`, `MapConfig` |
| 枚举 | PascalCase，成员 UPPER_SNAKE_CASE | `enum Status { ACTIVE, INACTIVE }` |

**命名原则：**

- 避免缩写歧义，名称应具备自解释性（如 `buttonElement` 而非 `btnEl`）
- 函数名应为动词或动词短语（如 `fetchData`、`calculateDistance`）
- 变量名应为名词或名词短语（如 `userList`、`currentIndex`）
- 避免单字母变量名（循环变量 `i`、`j`、`k` 除外）
- 避免使用 `data`、`info`、`item`、`temp` 等无意义命名，应携带业务语义

### 1.3 ES6+ 语法

- 使用 `const` 和 `let` 替代 `var`，优先使用 `const`
- 优先采用模块化 `import` / `export` 语法
- 利用解构简化对象/数组取值
- 使用模板字符串替代字符串拼接
- 使用箭头函数简化匿名函数（注意 `this` 绑定场景）
- 使用可选链 `?.` 和空值合并 `??` 替代冗长的判空逻辑
- 使用展开运算符 `...` 进行浅拷贝和合并
- 使用 `for...of` 替代 `for...in` 遍历数组
- 使用 `Array.from()` 或展开运算符转换类数组对象

```typescript
// ✅ Good
const { name, age } = user;
const fullName = `${firstName} ${lastName}`;
const address = user?.address?.city ?? 'Unknown';

// ❌ Bad
var name = user.name;
var fullName = firstName + ' ' + lastName;
var address =
  user && user.address && user.address.city ? user.address.city : 'Unknown';
```

### 1.4 模块化设计

- 遵循**单一职责原则**（SRP），每个模块/文件聚焦特定功能
- 一个文件的代码行数不宜超过 **300 行**，超过时应拆分
- 工具函数按领域分文件，避免一个 `utils.ts` 包含所有内容
- 导出保持最小化，只暴露外部需要的 API
- 避免循环依赖

### 1.5 注释规范

- 函数、类、组件、类型使用 **JSDoc** 注释，配合 TypeScript 提供完整的类型提示
- 关键/复杂业务逻辑需要注释说明 **"为什么这样做"**，而非 **"做了什么"**
- 不重要的步骤或显而易见的逻辑不需要注释
- 临时性代码必须标注 `// TODO:` 或 `// FIXME:` 并说明原因和预期处理时间
- 不要保留被注释掉的代码块，应直接删除（Git 有历史记录）

```typescript
// ✅ Good
/**
 * 根据实体类型获取对应的图标资源路径
 * @param entityType - 实体类型枚举值
 * @returns 图标资源的 URL 路径，未匹配时返回默认图标
 */
function getEntityIcon(entityType: EntityType): string {
  // 卫星实体需要根据轨道类型进一步区分图标
  if (entityType === EntityType.SATELLITE) {
    return getSatelliteIconByOrbit(entityType);
  }
  return DEFAULT_ICON_MAP[entityType] ?? DEFAULT_ICON;
}

// ❌ Bad
// 获取图标
function getIcon(type: any) {
  // 判断类型
  if (type === 1) {
    return getIcon2(type);
  }
  return map[type];
}
```

### 1.6 性能优化

- 避免在循环中执行 DOM 操作或创建闭包
- 使用 `React.lazy()` + `Suspense` 进行懒加载与代码分割
- 大数据列表使用虚拟滚动（如 `react-window`、`react-virtuoso`）
- 避免在渲染路径中执行昂贵计算，应使用 `useMemo` 缓存
- 图片使用合适的格式（WebP）和尺寸，支持懒加载
- 避免在 `useEffect` 中进行无限制的数据获取或状态更新
- 使用 `Set` / `Map` 替代数组进行频繁的查找操作（O(1) vs O(n)）
- 合并多次 `filter` / `map` 为单次 `reduce` 或循环
- 频繁触发的事件（如 `scroll`、`resize`、`mousemove`）必须使用防抖（debounce）或节流（throttle）

### 1.7 提前返回（Early Return）

- 错误/异常/边界条件优先排除并 `return`，避免 `if-else` 深层嵌套
- 函数正常逻辑应处于最外层缩进

```typescript
// ✅ Good
function processEntity(entity: Entity | null) {
  if (!entity) return;
  if (!entity.isActive) return;
  if (entity.type === EntityType.UNKNOWN) return;

  // 主逻辑
  doSomething(entity);
}

// ❌ Bad
function processEntity(entity: Entity | null) {
  if (entity) {
    if (entity.isActive) {
      if (entity.type !== EntityType.UNKNOWN) {
        doSomething(entity);
      }
    }
  }
}
```

### 1.8 严格相等

- **禁止使用** `==` 和 `!=`，必须使用 `===` 和 `!==`
- 涉及 `NaN` 比较时使用 `Number.isNaN()` 或 `Object.is()`

```typescript
// ✅ Good
if (value === undefined) { ... }
if (Number.isNaN(value)) { ... }
if (Object.is(a, b)) { ... }

// ❌ Bad
if (value == null) { ... }
if (value != undefined) { ... }
```

### 1.9 异步编程

- 使用 `async/await` 替代 `.then()` 链式调用，提升可读性
- 回调函数用 `Promise` 封装，避免回调地狱
- 多个独立异步操作使用 `Promise.all()` 并行执行
- 有依赖关系的异步操作顺序执行，避免不必要的串行等待
- 所有异步操作必须有错误处理（`try/catch` 或 `.catch()`）
- 组件中的异步操作需要在卸载时取消（AbortController 或清理函数）

```typescript
// ✅ Good
async function loadDashboard() {
  try {
    const [users, config] = await Promise.all([fetchUsers(), fetchConfig()]);
    return { users, config };
  } catch (error) {
    console.error('Failed to load dashboard:', error);
    throw error;
  }
}

// ❌ Bad
function loadDashboard() {
  return fetchUsers().then((users) => {
    return fetchConfig().then((config) => {
      return { users, config };
    });
  });
}
```

### 1.10 TypeScript 类型规范

- **禁止使用 `any`**，必须指定明确类型。确实无法确定类型时使用 `unknown` 并配合类型守卫
- 优先使用 `interface` 定义对象类型，用 `type` 定义联合类型、交叉类型和工具类型
- 函数参数和返回值必须有明确类型注解
- 使用 `Record<K, V>` 替代 `{ [key: string]: T }`
- 使用 `Partial`、`Pick`、`Omit`、`Required` 等工具类型减少重复定义
- 枚举使用 `const enum` 或字面量联合类型，避免运行时开销

```typescript
// ✅ Good
interface UserInfo {
  id: string;
  name: string;
  role: UserRole;
}

type UserRole = 'admin' | 'editor' | 'viewer';

function getUser(id: string): Promise<UserInfo> { ... }

// ❌ Bad
function getUser(id: any): any { ... }
```

### 1.11 错误处理

- 不要吞掉错误（空的 `catch` 块），至少记录日志
- 自定义错误类继承 `Error`，提供有意义的错误消息
- API 请求必须有统一的错误处理机制
- 用户可见的错误应展示友好提示，开发者信息记录到控制台

### 1.12 导入顺序

导入语句按以下顺序排列，各组之间用空行分隔：

1. React / 框架核心库
2. 第三方库
3. 项目内部模块（`@/` 路径）
4. 相对路径模块
5. 类型导入（`import type`）
6. 样式文件

```typescript
import React, { useState, useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';
import { Button, Modal } from 'antd';
import { useMemoizedFn } from 'ahooks';

import { useEntityStore } from '@/stores/entityStore';
import { formatDate } from '@/utils/date';

import EntityCard from './EntityCard';

import type { EntityInfo } from '@/types/entity';

import './styles.css';
```

---

## 二、React 组件开发规范

### 2.1 基本规范

- **只使用函数式组件**，禁止使用 class 组件
- 技术栈组合：**React** + **ahooks** + **TailwindCSS** + **@tanstack/react-query (useQuery)** + **Ant Design** + **zustand**
- 组件必须有 `displayName`（便于 React DevTools 调试）
- 组件 Props 必须定义 TypeScript 接口，并使用 JSDoc 注释关键属性
- 使用 `React.FC<Props>` 或直接函数签名均可，但项目内保持统一

```typescript
interface EntityCardProps {
  /** 实体唯一标识 */
  id: string;
  /** 实体数据 */
  data: EntityInfo;
  /** 卡片点击回调 */
  onClick?: (id: string) => void;
}

/** 实体信息卡片，展示实体基本属性和状态 */
const EntityCard: React.FC<EntityCardProps> = ({ id, data, onClick }) => {
  const handleClick = useMemoizedFn(() => {
    onClick?.(id);
  });

  return (
    <div className="rounded-lg bg-white p-4 shadow-md" onClick={handleClick}>
      <h3 className="text-lg font-semibold">{data.name}</h3>
      <p className="text-sm text-gray-500">{data.description}</p>
    </div>
  );
};

EntityCard.displayName = 'EntityCard';
export default EntityCard;
```

### 2.2 性能优化

- 使用 `useMemo` 缓存昂贵的计算结果
- 使用 `useMemoizedFn`（来自 ahooks）包裹回调函数，**严禁使用 `useCallback`**
  - `useMemoizedFn` 始终返回同一引用且能访问最新闭包值，无需手动管理依赖项
- 使用 `React.memo()` 包裹纯展示组件，避免父组件渲染时不必要的子组件重渲染
- 传递给子组件的对象/数组必须用 `useMemo` 包裹，避免每次渲染创建新引用
- 避免在 JSX 中内联创建对象或数组（如 `style={{ color: 'red' }}`），应提前声明或 `useMemo`
- 条件渲染使用三元表达式，不要使用 `&&`（防止 `0`、`''` 等 falsy 值意外渲染）

```typescript
// ✅ Good
const sortedList = useMemo(
  () => list.sort((a, b) => a.name.localeCompare(b.name)),
  [list],
);

const handleSubmit = useMemoizedFn((values: FormValues) => {
  submitData(values);
});

{isVisible ? <Panel /> : null}

// ❌ Bad
const handleSubmit = useCallback((values) => {
  submitData(values);
}, [submitData]);

{isVisible && <Panel />}
```

### 2.3 组件拆分

- 单个组件文件不超过 **500 行**，超过时应拆分为子组件或者将逻辑拆分为hooks
- 将复杂组件拆分为多个职责单一的小组件
- 组件目录结构：

```
ComponentName/
├── index.tsx          // 主组件（仅编排子组件和 Hook）
├── components/        // 子组件目录
│   ├── Header.tsx
│   └── Content.tsx
├── hooks/             // 组件专属 Hook
│   └── useComponentLogic.ts
├── types.ts           // 类型定义（可选）
├── constants.ts       // 常量定义（可选）
└── utils.ts           // 工具函数（可选）
```

### 2.4 状态管理策略

按状态使用范围选择管理方式：

| 作用范围 | 方案 | 适用场景 |
| --- | --- | --- |
| 组件内部 | `useState` / `useReducer` | 表单状态、UI 开关 |
| 父子通信 | `props` + 回调函数 | 直接上下级关系 |
| 多层穿透 | `React.createContext` | 主题、语言、地图实例等 |
| 全局共享 | `zustand` store | 用户信息、实体数据、全局配置 |
| 服务端数据 | `useQuery` (@tanstack/react-query) | API 数据获取与缓存 |

**状态管理原则：**

- 状态就近原则：状态应放在最近的使用层级
- 避免冗余状态：能从现有状态派生的值不要存为独立状态
- 使用 `useQuery` 管理服务端数据，不要手动在 `useEffect` 中 `fetch` + `setState`

### 2.5 Zustand Store 规范

- 按功能领域拆分 store，**不要把所有状态放在一个 store 中**
- 命名格式：`use[Domain]Store`，如 `useEntityStore`、`useMapStore`
- 使用选择器（selector）按需订阅，避免组件订阅整个 store

```typescript
// ✅ Good - 按功能拆分
// stores/entityStore.ts
interface EntityState {
  entities: EntityInfo[];
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  fetchEntities: () => Promise<void>;
}

const useEntityStore = create<EntityState>((set) => ({
  entities: [],
  selectedId: null,
  setSelectedId: (id) => set({ selectedId: id }),
  fetchEntities: async () => {
    const data = await api.getEntities();
    set({ entities: data });
  },
}));

// 组件中按需订阅
const selectedId = useEntityStore((s) => s.selectedId);

// ❌ Bad - 订阅整个 store
const store = useEntityStore();
```

### 2.6 逻辑拆分（自定义 Hook）

- 可复用的逻辑或复杂的业务逻辑应从组件中抽离为自定义 Hook
- Hook 文件统一放置在 `hooks/` 目录下
- Hook 命名必须以 `use` 开头
- 一个 Hook 只负责一件事
- Hook 内部也应遵循提前返回、错误处理等基础规范

```typescript
// ✅ Good - 抽离地图交互逻辑
function useMapClick(mapRef: React.RefObject<mapboxgl.Map>) {
  const handleClick = useMemoizedFn((e: mapboxgl.MapMouseEvent) => {
    const features = mapRef.current?.queryRenderedFeatures(e.point);
    if (!features?.length) return;
    // 处理点击逻辑...
  });

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    map.on('click', handleClick);
    return () => {
      map.off('click', handleClick);
    };
  }, [mapRef]);
}
```

### 2.7 副作用管理

- `useEffect` 必须有清理函数（当涉及订阅、定时器、事件监听等时）
- `useEffect` 的依赖数组必须完整且精确，禁止使用 `// eslint-disable-next-line` 忽略依赖警告
- 数据获取优先使用 `useQuery`，避免在 `useEffect` 中手动处理加载/错误/缓存状态
- 多个不相关的副作用应拆分为多个 `useEffect`，不要合并在一起

### 2.8 事件处理

- 事件处理函数使用 `useMemoizedFn` 包裹，保持引用稳定
- 事件处理函数命名使用 `handle` 前缀（内部），`on` 前缀（Props 回调）
- 避免在 JSX 中直接写内联箭头函数（尤其在列表渲染中）

```typescript
// ✅ Good
const handleItemClick = useMemoizedFn((id: string) => {
  setSelectedId(id);
});

return items.map((item) => (
  <Item key={item.id} onClick={() => handleItemClick(item.id)} />
));

// 更优 - 如果列表很大，让子组件自己处理
return items.map((item) => (
  <Item key={item.id} id={item.id} onClick={handleItemClick} />
));
```

---

## 三、地图开发规范

### 3.1 避免响应式包裹地图对象

- **禁止**将地图实例（`mapboxgl.Map`、`Cesium.Viewer` 等）存入 `useState` / `zustand` 等响应式系统
- 地图实例应使用 `useRef` 存储，或通过 Context 传递（值不变即可）
- 图层对象、Source 对象同理，不要变为响应式对象，避免不必要的代理和深度追踪

```typescript
// ✅ Good
const mapRef = useRef<mapboxgl.Map | null>(null);

// ❌ Bad
const [map, setMap] = useState<mapboxgl.Map | null>(null);
```

### 3.2 对象生命周期管理

- 地图相关对象（图层、Source、Primitive、Entity 等）不要频繁创建和销毁
- 优先**更新数据**而非销毁重建（如 `source.setData()` 而非移除再添加）
- 组件卸载时必须清理所有地图资源（图层、事件监听、定时器等），防止内存泄漏
- 使用对象池（Object Pool）模式管理高频创建/销毁的对象

```typescript
// ✅ Good - 更新已有 Source 数据
useEffect(() => {
  const source = map.getSource('entities') as mapboxgl.GeoJSONSource;
  if (source) {
    source.setData(geojsonData);
  }
}, [geojsonData]);

// ❌ Bad - 每次都删除重建
useEffect(() => {
  if (map.getLayer('entities-layer')) {
    map.removeLayer('entities-layer');
    map.removeSource('entities');
  }
  map.addSource('entities', { type: 'geojson', data: geojsonData });
  map.addLayer({ id: 'entities-layer', source: 'entities', ... });
}, [geojsonData]);
```

### 3.3 性能优先策略

- **减少 Draw Call**：
  - Mapbox GL：将类似数据合并到一个 `GeoJSON Source`，使用 `filter` 表达式区分样式
  - Cesium：使用 `Primitive API` + `PerInstanceColor` 替代 `Entity API` 进行批量渲染
  - Cesium：使用实例化绘制（`GeometryInstance`）合并大量同类几何体
  - Deck.gl：合理使用 `Layer` 合并策略，避免每个数据点一个 Layer
- 大量点位使用**聚合（Cluster）**策略，避免一次性渲染上万个标记
- 视口外的数据不需要渲染，合理使用视口裁剪（Frustum Culling）
- 3D 模型使用 LOD（Level of Detail）策略，远距离使用简化模型
- 纹理和模型资源需要预加载和缓存，避免运行时反复请求

### 3.4 数据更新策略

- 高频数据更新（如实时轨迹）使用 `requestAnimationFrame` 节流
- 批量数据更新合并为一次操作，避免逐条更新触发多次重绘
- GeoJSON 数据超过 **10000** 条时，考虑使用 `Mapbox Vector Tiles` 或服务端瓦片切片
- 使用 Web Worker 处理大量地理数据计算（坐标转换、轨迹插值等），避免阻塞主线程

### 3.5 事件处理

- 地图事件监听必须在组件卸载时移除
- 高频地图事件（`mousemove`、`render`、`moveend`）必须防抖或节流
- 事件回调中避免复杂计算，如需要则使用 `requestIdleCallback` 或 Web Worker

---

## 四、代码检查清单（Quick Checklist）

在提交或 Review 代码时，对照以下清单快速检查：

- [ ] 是否使用了 `var`、`==`、`!=`、`any`、`useCallback`？（禁止）
- [ ] 命名是否语义化？是否遵循驼峰/帕斯卡/全大写规则？
- [ ] 函数/组件是否有 JSDoc 注释？
- [ ] 是否有提前返回，避免深层嵌套？
- [ ] 异步操作是否有错误处理？
- [ ] `useEffect` 是否有必要的清理函数？依赖数组是否完整？
- [ ] 回调函数是否使用 `useMemoizedFn` 包裹？
- [ ] 昂贵计算是否用 `useMemo` 缓存？
- [ ] 传给子组件的对象/数组引用是否稳定？
- [ ] 组件是否超过 400 行？是否需要拆分？
- [ ] 地图对象是否避免了响应式包裹？
- [ ] 地图资源是否在卸载时正确清理？
- [ ] 是否有不必要的重复创建/销毁？
