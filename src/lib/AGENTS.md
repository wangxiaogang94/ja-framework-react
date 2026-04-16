# lib 目录说明

本目录 `src/lib/` 存放通用工具函数库，主要来源于 shadcn/ui 的脚手架约定。

> **维护规则**：每次在本目录新增或修改文件时，必须同步更新本文档的对应章节。

---

## 文件列表

| 文件 | 说明 |
|------|------|
| `utils.ts` | 通用工具函数 |

---

## utils.ts

**导出函数**：

### `cn(...inputs: ClassValue[]): string`

**用途**：合并 TailwindCSS 类名，同时解决类名冲突问题（基于 `clsx` + `tailwind-merge` 实现）。

**与 `clsx` 的区别**：
- `clsx`（已自动导入）：只做条件类名拼接，不解决 Tailwind 类名冲突。
- `cn`（需手动导入）：在 `clsx` 基础上，通过 `tailwind-merge` 智能去除冲突的 Tailwind 类。

**使用场景**：
- 当需要从外部接收 `className` prop 并与内部类名合并时，使用 `cn`。
- 纯内部条件类名拼接使用自动导入的 `clsx` 即可。

**使用示例**：
```tsx
import { cn } from '@/lib/utils'

// 合并外部传入的 className，内部类名优先级可被覆盖
<div className={cn('p-4 bg-ground-2 text-fore', className)} />

// 解决冲突：cn('p-2', 'p-4') → 'p-4'（tailwind-merge 会保留最后一个）
<div className={cn('p-2', isLarge && 'p-4')} />
```
