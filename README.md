# IronLine Machinery

Demo storefront for selling heavy machinery (excavators, loaders, cranes, CNC machines, generators, forklifts), built with Next.js 14 (App Router), TypeScript and Tailwind CSS.

## Features

- Marketing home page with categories and featured stock
- Catalog with search, category / condition / brand / max-price filters and sorting
- Product detail pages with full spec tables and related machines
- Cart with quantity editing, persisted to `localStorage`
- Simulated checkout with client-side validation and an order reference — no payment provider is wired up
- Contact form (demo only, nothing is sent)

Product data is static and lives in `src/lib/products.ts`.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

Other scripts:

```bash
npm run lint
npm run build
npm start
```
