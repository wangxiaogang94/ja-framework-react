# config 目录说明

本目录 `src/config/` 存放应用级配置文件，当前主要为 Ant Design 主题配置。

> **维护规则**：每次在本目录新增或修改文件时，必须同步更新本文档的对应章节。

---

## 文件列表

| 文件 | 说明 |
|------|------|
| `theme-config.ts` | Ant Design 全局主题 Token 配置 |

---

## theme-config.ts

**用途**：导出 `themeConfig` 对象，在 `src/main.tsx` 中传入 `ConfigProvider` 的 `theme` 属性，统一覆盖 Ant Design 所有组件的默认样式。

**当前配置要点**：

| 配置项 | 值 | 说明 |
|--------|----|------|
| `algorithm` | `theme.darkAlgorithm` | 全局使用暗色算法作为基础 |
| `colorPrimary` | `#4C90F0` | 主题蓝色 |
| `borderRadius` | `3` | 全局圆角 3px |
| `controlHeight` | `30` | 表单控件高度统一为 30px |
| `colorBgContainer` | `rgba(0,0,0,0)` | 容器背景透明，配合项目自定义背景色 |

**组件级覆盖**：对 `Message`、`Dropdown`、`Button`、`Radio`、`Collapse`、`Form`、`Input`、`InputNumber`、`Slider`、`Tabs`、`Segmented`、`DatePicker` 进行了组件级样式微调。

**修改注意事项**：
- 修改此文件会影响全局所有 Ant Design 组件外观，需谨慎评估影响范围。
- 颜色值应与 `src/assets/style/root.less` 中的 CSS 变量保持一致，避免两套色值体系冲突。
- 若只需覆盖单个组件样式，优先使用 `src/assets/style/antd-reset.less` 中的 CSS 覆盖方式，避免修改此文件。
