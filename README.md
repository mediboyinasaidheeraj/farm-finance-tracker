# Farm Finance Tracker

A React dashboard for farm money management — income, expenses, inventory
and sales — inspired by **AGRIMAN**, the farm financial management system I
build professionally at Pirnav Software Solutions. Demo data for a fictional
14-acre farm in Telangana.

> **Screenshots:** run locally (below) — Dashboard (summary cards +
> cash-flow chart) and Finance (CRUD table) are the key views.

## Features

- **Dashboard** — income / expense / net-balance summary cards, low-stock
 alerts, weekly cash-flow chart (pure CSS)
- **Finance module** — full CRUD on transactions: add, edit, delete,
 filter by income/expense, validated form in a modal
- **Inventory module** — stock levels with reorder-level flagging
- **Sales module** — produce sales with buyer and payment status
- Indian number formatting (`₹1,32,450`), responsive layout

## Tech stack

React 18 · Vite · JavaScript (ES6+) · React Hooks (`useState`, `useMemo`) ·
plain CSS design system · Vitest + React Testing Library

## Run locally

```bash
npm install
npm run dev # http://localhost:5173
npm test
npm run build
```

## What this demonstrates

CRUD workflows with forms and UI validation, derived state and summary
calculations, tabbed module navigation, data tables, status badges, and
turning business requirements (farm finance) into a clean, usable UI.

---

Built by [Mediboyina Sai Dheeraj](https://github.com/mediboyinasaidheeraj) ·
[LinkedIn](https://www.linkedin.com/in/sai-dheeraj-mediboyina-5a4893399)
