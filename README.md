# Vilaano Brand Hub & CRM (`vilaano.vercel.app`)

Standalone **Vilaano** module extracted from `erp-siona`, enhanced with a dedicated **CRM Addon** for **Vilaano (Fashion & Jewellery, Mumbai)**.

## Included Modules
- **Vilaano Core (`src/vilaano/vilaanoConfig.js`, `src/vilaano/vilaanoServerLogic.js`)**:
  - Company & purple brand theme configuration (`VL`, Mumbai / Goregaon)
  - `Siona (as Vilaano) → Client` direct customer dispatch logic
  - `executeVilaanoSale` & `returnVilaanoSale` (Siona Plasto shared stock & `Packed / Ready` bag FIFO deduction)
- **Vilaano Dashboard & Dispatch Hub (`src/App.jsx`)**:
  - Overview KPIs, branch/dispatch rules, and Vilaano server logic summary
- **Vilaano CRM Addon (`src/components/CrmModule.jsx`)**:
  - Leads & Inquiries Pipeline (`New`, `Contacted`, `Qualified`, `Proposal Sent`, `Won`, `Lost`)
  - Add / Edit Lead modal with Source, Category, Estimated Value (₹), and Follow-up Date
  - Follow-ups & Reminders tracker
  - Customer Directory with VIP / Repeat tags & `localStorage` persistence

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment
```bash
npm run build
```
Push this repository to GitHub as `vilaano.vercel.app` and import it into Vercel (SPA routing is preconfigured in `vercel.json`).
