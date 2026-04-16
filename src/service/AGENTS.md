# service 目录说明

本目录 `src/service/` 存放所有 HTTP 请求相关代码，采用三层架构组织。

> **维护规则**：每次新增 API 模块时，必须同步更新本文档的对应章节。

---

## 目录结构

```
src/service/
├── modules/              # 业务 API 函数（按功能模块拆分）
│   └── user/             # 用户相关 API
│       ├── index.ts      # API 函数定义
│       └── types.d.ts    # 类型声明（declare namespace 形式）
└── servers/              # Axios 实例与拦截器基础设施
    ├── interceptors.ts   # 通用请求/响应拦截器函数
    ├── server4A.ts       # 4A 认证服务的 Axios 实例（主要使用）
    └── liqunAxios/       # 自定义 LiqunAxios 封装类
```

---

## servers 层说明

### server4A.ts — 主 Axios 实例

**用途**：与 4A 认证后端通信的 Axios 实例，是业务开发中**最常用的请求实例**。

**配置**：
- `baseURL`：`/proxyApi`（由 Vite 开发代理或 Nginx 生产反向代理转发到后端）
- `timeout`：20 秒

**已注册拦截器**（按执行顺序）：
1. `withToken`（请求拦截）：自动在请求头中注入 `Authorization: Bearer <token>`。
2. `unAuthorized`（响应拦截）：检测 401 或业务登录超时码，自动执行登出跳转。
3. 业务校验拦截器：`code !== 'SUCCESS'` 时自动弹出错误消息并 `reject`。

### interceptors.ts — 拦截器函数

| 函数 | 说明 |
|------|------|
| `withToken` | 请求拦截器：注入 Bearer Token，并附加 `_origin_target_host` 请求头 |
| `unAuthorized` | 响应拦截器：处理 401 及 `NOT LOGIN`/`LOGIN TIMEOUT` 等登录失效状态 |
| `shouldShowError` | 工具函数：判断是否需要自动弹出错误消息（通过 `msgMitt` 发送） |

### liqunAxios/ — Axios 泛型封装

`LiqunAxios` 是对 Axios 的泛型封装，通过泛型参数 `T` 控制响应数据类型解析方式：

| 泛型参数 | 响应解析方式 |
|----------|-------------|
| `'common'` | 解析为 `{ code: string; message: string; data: T }` |
| `'dbApi'` | 解析为 `{ success: boolean; data: T \| null; msg?: string }` |
| `'axios'` | 原始 `AxiosResponse<T>` |
| `T`（直接类型） | 直接返回数据 |

---

## modules 层说明（API 模块列表）

### user/ — 用户模块

| 文件 | 说明 |
|------|------|
| `user/index.ts` | 用户相关 API：`getUserInfo`（获取用户信息）、`getUserMenus`（获取菜单权限）、`logout`（登出） |
| `user/types.d.ts` | 用户 API 类型声明（`declare namespace API_USER`） |

---

## 新增 API 模块规范

1. 在 `modules/` 下新建目录，如 `modules/my-module/`。
2. 创建 `types.d.ts`，使用 `declare namespace API_MY_MODULE` 定义请求/响应类型。
3. 创建 `index.ts`，导入 `server4A` 编写 API 函数。
4. 在组件中通过 `useQuery`/`useMutation` 调用，不在组件外直接调用。
5. 同步在本文档的模块列表中补充新模块说明。

**模板**：
```tsx
// modules/my-module/types.d.ts
declare namespace API_MY_MODULE {
  namespace req {
    interface GetListReq { page: number; pageSize: number }
  }
  namespace res {
    interface GetListRes { rows: { id: number; name: string }[]; total: number }
  }
}

// modules/my-module/index.ts
import server4A from '@/service/servers/server4A'

export const getMyList = (data: API_MY_MODULE.req.GetListReq) =>
  server4A.post<API_MY_MODULE.res.GetListRes>('/myModule/list', data)
```
