# hooks 目录说明

本目录 `src/hooks/` 存放项目自定义 React Hooks，供所有组件复用。

> **维护规则**：每次在本目录新增或修改 Hook 时，必须同步更新本文档的对应章节。

---

## 文件列表

| 文件 | 导出 | 说明 |
|------|------|------|
| `useAppMsg.ts` | `useAppMsg`、`AppMsgContext`、`msgMitt` | 全局消息通知系统 |
| `useLoadingFn.ts` | `useLoadingFn`（默认导出） | 异步函数 Loading 状态管理 |

---

## useAppMsg

**文件**：`useAppMsg.ts`

**用途**：提供全局消息通知能力，基于 Ant Design `message` 实例和 `mitt` 事件总线实现。

**导出说明**：

| 导出项 | 类型 | 说明 |
|--------|------|------|
| `AppMsgContext` | `Context<MessageInstance \| null>` | React Context，在 `App.tsx` 根组件中提供 `MessageInstance` |
| `useAppMsg()` | Hook | 在组件内获取 `MessageInstance`，用于调用 `message.success/error` 等方法 |
| `msgMitt` | `Emitter` | 事件总线，在非组件环境（如拦截器、工具函数）中触发消息 |

**使用场景**：

```tsx
// 方式一：在组件中使用（需在 AppMsgContext.Provider 内）
import { useAppMsg } from '@/hooks/useAppMsg'

const MyComponent: FC = () => {
  const msg = useAppMsg()
  const handleClick = useMemoizedFn(() => {
    msg.success('操作成功')
  })
  return <button onClick={handleClick}>提交</button>
}

// 方式二：在非组件环境中使用（拦截器、工具函数等）
import { msgMitt } from '@/hooks/useAppMsg'

msgMitt.emit('open', { type: 'error', content: '请求失败' })
```

---

## useLoadingFn

**文件**：`useLoadingFn.ts`

**用途**：将任意异步函数包装为带 `loading` 状态的版本，自动在函数执行期间将 `loading` 置为 `true`，执行完毕（包括异常）后恢复为 `false`。

**签名**：
```tsx
function useLoadingFn<T extends (...args: any[]) => Promise<any>>(
  fn: T
): [T, boolean]
```

**返回值**：`[包装后的函数, loading状态]`

**使用示例**：
```tsx
import useLoadingFn from '@/hooks/useLoadingFn'
import { submitData } from '@/service/modules/my-module'

const MyForm: FC = () => {
  const [submit, isSubmitting] = useLoadingFn(submitData)

  return (
    <Button loading={isSubmitting} onClick={() => submit({ name: '测试' })}>
      提交
    </Button>
  )
}
```

---

## 新增 Hook 规范

- Hook 文件以 `use` 小驼峰开头，例如 `useMyFeature.ts`。
- 必须有完整的 TypeScript 类型，禁止使用 `any`。
- 新增后须在本文档中补充说明。
