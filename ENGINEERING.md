# Fuyo CRM — Engineering

> React 19 + Vite 7 single-page app; one mock-data module feeds every screen, and a single-file build turns the whole CRM into one portable HTML file.

**English** · [中文](ENGINEERING.zh-CN.md) — [User guide ›](README.md)

## Architecture

```mermaid
flowchart TD
    subgraph Data
        MD["mockData.ts<br/>(typed demo dataset)"]
        MO["models.ts<br/>CustomerSummary"]
    end
    subgraph App
        RT["App.tsx<br/>react-router-dom v7"]
        LY["components/Layout.tsx<br/>sidebar + funnel navigation"]
    end
    subgraph Pages
        DB["Dashboard"]
        CL["CustomerList"]
        CD["CustomerDetail<br/>(360° view)"]
        CP["CustomerPortal<br/>(/portal-preview/:id)"]
        PF["Lifecycle / Appraisal /<br/>Tiering"]
    end
    subgraph Output
        V["index.html + assets<br/>(vite build)"]
        SF["dist-standalone/<br/>single HTML file<br/>(vite-plugin-singlefile)"]
    end
    MD --> MO --> RT
    RT --> LY --> DB & CL & CD & CP & PF
    CL -- "URL param<br/>?type=lead|active|ka|risk" --> RT
    RT --> V
    RT --> SF
```

One-directional data flow: `mockData.ts` exports a typed array of `CustomerSummary` records; pages import it directly and derive all views client-side. There is no state library, no network layer, and no persistence — the entire app is a pure function of the mock dataset (plus a `CreateCustomerModal` that adds records in-memory for the session).

## How the features work

- **Funnel navigation** — `Layout.tsx` renders the sidebar from a static menu tree whose groups mirror the sales-funnel stages (线索 → 潜在客户 → 成交客户 → 复购客户, plus 黑名单). Each entry routes to the same `CustomerList` page; the stage filter arrives via the URL (`/customer-profile?type=lead|active|ka|risk`), so a filtered view is bookmarkable and shareable.
- **Customer 360° view** — `CustomerDetail.tsx` aggregates four sections (企业档案 / 契约规则 / 动态日志 / 价值管理) from a single customer record. Decision-chain people, shipping DNA, and PACD-style activity logs are nested fields on the record. Editing stays inline/in-dialog by design — the page never unmounts.
- **Cockpit** — `Dashboard.tsx` composes KPI and chart boards with Recharts; brand palette is enforced centrally (orange/amber scale, custom HTML legends instead of default chart legends).
- **Customer portal preview** — the `/portal-preview/:id` route renders `CustomerPortal.tsx` outside the internal `Layout`, i.e. the client-facing chrome.
- **Single-file build** — `vite.standalone.config.ts` swaps in `vite-plugin-singlefile`, disables the public dir, inlines even the favicon as a base64 data URL, and emits `dist-standalone/` containing one self-contained HTML file.

## Key modules

| Path | Responsibility |
| --- | --- |
| `crm-frontend/src/data/mockData.ts` | The entire demo dataset — customers, contacts, activity logs |
| `crm-frontend/src/models.ts` | `CustomerSummary` type: status, stage, health score, core advantages |
| `crm-frontend/src/components/Layout.tsx` | Sidebar menu tree, funnel navigation, page chrome |
| `crm-frontend/src/components/CreateCustomerModal.tsx` | In-memory customer creation |
| `crm-frontend/src/pages/CustomerList.tsx` | Stage-filtered directory + live search |
| `crm-frontend/src/pages/CustomerDetail.tsx` | 360° aggregated customer view |
| `crm-frontend/src/pages/Dashboard.tsx` | Cockpit boards and charts |
| `crm-frontend/src/pages/CustomerPortal.tsx` | Client-facing portal preview |
| `crm-frontend/vite.standalone.config.ts` | Single-file portable build |

## Extending it

- **Add a funnel stage** — add an entry to the menu tree in `Layout.tsx`, give it a `?type=` value handled by `CustomerList.tsx`, and tag customers with the matching status in `models.ts`.
- **Add a detail section** — extend the customer record in `mockData.ts` and render a new block in `CustomerDetail.tsx`.
- **Swap in a real backend** — the data layer is one import site per page; replace the direct `mockData` imports with fetches to move to a live API without touching page components.

## Dev & build

```bash
cd crm-frontend
npm install
npm run dev               # dev server on :5173
npm run build             # type-check (tsc -b) + production build → dist/
npm run build:standalone  # single self-contained HTML → dist-standalone/
npm run lint              # eslint
```

## Testing

No automated test suite yet. Verification is `tsc -b` type-checking on every build plus manual walkthrough of each route (`/`, `/customer-profile`, `/customer-profile/:id`, `/performance/*`, `/portal-preview/:id`).

## Repo history

`main` holds the current React 19 + Tailwind implementation. The earlier AntD 6 + axios-based prototype lives on the `legacy` branch. Design docs at the repo root (`CustomerCRMDesignSummary.md`, `0209-tommy反馈 CRM.md`, `数据关联.md`) describe the intended product.
