# automation-web

基于 **Vite 5**、**React 18** 与 **TypeScript** 的单页应用，使用 **Tailwind CSS** 与 **shadcn/ui**（Radix UI）组件库，路由由 **React Router v6** 管理，服务端状态使用 **TanStack Query**。

## 环境要求

- Node.js（建议与当前 Vite 5 兼容的版本）
- npm 或兼容的包管理器

## 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器（默认 `http://[::]:8080`，HMR 关闭错误浮层） |
| `npm run build` | 生产构建 |
| `npm run build:dev` | development 模式构建 |
| `npm run preview` | 预览构建产物 |
| `npm run lint` | ESLint 检查 |
| `npm test` | Vitest 单测（一次性） |
| `npm run test:watch` | Vitest 监听模式 |

依赖中还包含 `@playwright/test`，可按需在项目中补充 E2E 脚本与配置。

## 目录结构

```
automation-web/
├── public/              # 静态资源
├── src/
│   ├── assets/          # 图片等资源
│   ├── components/      # 布局与业务组件
│   │   ├── ui/          # shadcn/ui 封装组件
│   │   ├── AppSidebar.tsx
│   │   ├── MainLayout.tsx
│   │   └── ...
│   ├── hooks/           # React Hooks
│   ├── lib/             # 工具函数（如 `cn`）
│   ├── pages/           # 页面
│   │   ├── Login.tsx
│   │   ├── NotFound.tsx
│   │   └── dashboard/   # 控制台各功能页
│   ├── App.tsx          # 路由与全局 Provider
│   ├── main.tsx         # 入口
│   └── index.css        # 全局样式
├── index.html
├── vite.config.ts       # Vite：端口 8080、`@` → `./src`
├── package.json
└── ...
```

## 路由说明

| 路径 | 页面 |
|------|------|
| `/` | 登录 |
| `/dashboard` | 平台概览（默认子路由） |
| `/dashboard/test-sets` | 测试集与执行 |
| `/dashboard/requirements` | 需求解析 |
| `/dashboard/analysis` | 测试分析 |
| `/dashboard/test-cases` | 测试用例 |
| `/dashboard/knowledge-browse` | 知识浏览 |
| `/dashboard/knowledge-entry` | 知识录入 |
| `/dashboard/automation` | 自动化总览 |
| `/dashboard/http-studio` | HTTP 工作室 |
| `*` | 404 |

控制台布局与侧栏导航见 `components/MainLayout.tsx`、`components/AppSidebar.tsx`。

## 路径别名

源码中可使用 `@/` 指向 `src/`（在 `vite.config.ts` 的 `resolve.alias` 中配置）。

## 技术栈摘要

- UI：Radix UI、Tailwind CSS、`class-variance-authority`、`lucide-react`
- 表单与校验：`react-hook-form`、`zod`、`@hookform/resolvers`
- 图表：`recharts`
- 主题：`next-themes`
- 开发插件：开发模式下可选 `lovable-tagger`（见 Vite 配置）
