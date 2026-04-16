# langs 目录说明

本目录 `src/langs/` 存放国际化（i18n）相关文件，包括 i18n 初始化配置和中英文翻译字典。

> **维护规则**：每次新增翻译键时，必须同步写入 `zh.yml` 和 `en.yml` 两个文件，并更新本文档的翻译键概览（如有重大新增）。

---

## 文件列表

| 文件 | 说明 |
|------|------|
| `i18n.ts` | i18next + react-i18next 初始化配置 |
| `zh.yml` | 中文翻译字典 |
| `en.yml` | 英文翻译字典 |

---

## i18n.ts

**用途**：初始化 i18n 实例，加载中英文翻译资源。默认语言从 `localStorage` 的 `lang` 键读取，未设置时默认中文。

**配置说明**：
- 翻译文件使用 YAML 格式，由 Vite 插件自动解析。
- 语言切换时，通过 `i18n.changeLanguage()` 切换，并写入 `localStorage.setItem('lang', lang)` 持久化。

---

## 翻译键规范

**使用方式**（`useTranslation` 已自动导入）：
```tsx
const { t } = useTranslation()
// key 对应 yml 中的嵌套路径，defaultValue 为找不到翻译时的回退值
t('common.clear', { defaultValue: '清空' })
```

**键名组织规则**：
- 使用命名空间前缀按功能模块分组，如 `common.xxx`、`login.xxx`、`situation.xxx`。
- 键名使用 `camelCase`。
- `defaultValue` 使用中文，与 `zh.yml` 中的值保持一致。

**新增翻译键操作步骤**：
1. 在 `zh.yml` 中添加中文翻译。
2. 在 `en.yml` 中添加对应英文翻译。
3. 在组件中使用 `t('your.new.key', { defaultValue: '中文默认值' })`。

**示例**：
```yaml
# zh.yml
myModule:
  title: 我的模块
  deleteConfirm: 确认删除？

# en.yml
myModule:
  title: My Module
  deleteConfirm: Confirm delete?
```
