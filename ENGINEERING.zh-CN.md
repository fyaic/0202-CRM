# Fuyo CRM — 工程文档

> React 19 + Vite 7 单页应用；一个 mock 数据模块喂给所有页面，单文件构建能把整个 CRM 变成一个可携带的 HTML 文件。

[English](ENGINEERING.md) · **中文** — [用户指南 ›](README.zh-CN.md)

## 架构

```mermaid
flowchart TD
    subgraph Data
        MD["mockData.ts<br/>(带类型的演示数据集)"]
        MO["models.ts<br/>CustomerSummary"]
    end
    subgraph App
        RT["App.tsx<br/>react-router-dom v7"]
        LY["components/Layout.tsx<br/>侧边栏 + 漏斗导航"]
    end
    subgraph Pages
        DB["Dashboard"]
        CL["CustomerList"]
        CD["CustomerDetail<br/>(360° 视图)"]
        CP["CustomerPortal<br/>(/portal-preview/:id)"]
        PF["Lifecycle / Appraisal /<br/>Tiering"]
    end
    subgraph Output
        V["index.html + assets<br/>(vite build)"]
        SF["dist-standalone/<br/>单个 HTML 文件<br/>(vite-plugin-singlefile)"]
    end
    MD --> MO --> RT
    RT --> LY --> DB & CL & CD & CP & PF
    CL -- "URL 参数<br/>?type=lead|active|ka|risk" --> RT
    RT --> V
    RT --> SF
```

单向数据流：`mockData.ts` 导出带类型的 `CustomerSummary` 记录数组，各页面直接导入并在前端派生所有视图。没有状态库、没有网络层、没有持久化——整个应用是 mock 数据集的纯函数（外加一个会话内生效的 `CreateCustomerModal` 内存建客）。

## 功能实现机制

- **漏斗导航** — `Layout.tsx` 从静态菜单树渲染侧边栏，分组对应销售漏斗阶段（线索 → 潜在客户 → 成交客户 → 复购客户，另有黑名单）。每个入口都路由到同一个 `CustomerList` 页面，阶段筛选由 URL 携带（`/customer-profile?type=lead|active|ka|risk`），因此筛选视图可收藏、可分享。
- **客户 360° 视图** — `CustomerDetail.tsx` 从单条客户记录聚合四个版块（企业档案 / 契约规则 / 动态日志 / 价值管理）。决策链关键人、Shipping DNA、PACD 式活动日志都是记录上的嵌套字段。编辑刻意保持内联/弹窗——页面永不卸载。
- **驾驶舱** — `Dashboard.tsx` 用 Recharts 组合 KPI 与图表看板；品牌色集中约束（橙色/琥珀色阶，用自定义 HTML 图例替代图表默认图例）。
- **客户门户预览** — `/portal-preview/:id` 路由在内部 `Layout` 之外渲染 `CustomerPortal.tsx`，即客户端门面。
- **单文件构建** — `vite.standalone.config.ts` 换用 `vite-plugin-singlefile`，关闭 public 目录，连 favicon 都内联为 base64 data URL，产出 `dist-standalone/` 下的一个自包含 HTML 文件。

## 关键模块

| 路径 | 职责 |
| --- | --- |
| `crm-frontend/src/data/mockData.ts` | 全部演示数据——客户、联系人、活动日志 |
| `crm-frontend/src/models.ts` | `CustomerSummary` 类型：状态、阶段、健康分、核心优势 |
| `crm-frontend/src/components/Layout.tsx` | 侧边栏菜单树、漏斗导航、页面框架 |
| `crm-frontend/src/components/CreateCustomerModal.tsx` | 内存建客弹窗 |
| `crm-frontend/src/pages/CustomerList.tsx` | 按阶段过滤的名录 + 实时搜索 |
| `crm-frontend/src/pages/CustomerDetail.tsx` | 360° 客户聚合视图 |
| `crm-frontend/src/pages/Dashboard.tsx` | 驾驶舱看板与图表 |
| `crm-frontend/src/pages/CustomerPortal.tsx` | 面向客户的门户预览 |
| `crm-frontend/vite.standalone.config.ts` | 单文件便携构建 |

## 扩展方式

- **加一个漏斗阶段** — 在 `Layout.tsx` 菜单树加条目，给一个 `CustomerList.tsx` 处理的 `?type=` 值，并在 `models.ts` 里给客户打上对应状态。
- **加一个详情版块** — 在 `mockData.ts` 扩展客户记录，在 `CustomerDetail.tsx` 渲染新区块。
- **接入真实后端** — 数据层只是每页一处 import；把对 `mockData` 的直接导入换成 fetch 即可切到 live API，页面组件不用动。

## 开发与构建

```bash
cd crm-frontend
npm install
npm run dev               # 开发服务器 :5173
npm run build             # 类型检查 (tsc -b) + 生产构建 → dist/
npm run build:standalone  # 单个自包含 HTML → dist-standalone/
npm run lint              # eslint
```

## 测试

暂无自动化测试。验证方式是每次构建跑 `tsc -b` 类型检查，加上对每条路由（`/`、`/customer-profile`、`/customer-profile/:id`、`/performance/*`、`/portal-preview/:id`）的人工走查。

## 仓库历史

`main` 是当前 React 19 + Tailwind 实现。更早的 AntD 6 + axios 原型保留在 `legacy` 分支。仓库根目录的设计文档（`CustomerCRMDesignSummary.md`、`0209-tommy反馈 CRM.md`、`数据关联.md`）描述了产品意图。
