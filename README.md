# Vilaano Brand Hub & CRM (`vilaano.vercel.app`)

Standalone **Vilaano** project following the exact `erp-siona` code structure, enhanced with a **CRM Addon**.

## Project Structure (matching `erp-siona`)
```text
src/
├── components/
│   ├── crm/
│   │   └── CrmModule.jsx              # Vilaano CRM Addon (Leads, Follow-ups, Customers)
│   ├── erp/
│   │   ├── companyTheme.js            # Vilaano company, workspace & purple theme
│   │   └── Sidebar.jsx                # Sidebar navigation (hides Sales for Vilaano)
│   └── inventory/
│       ├── HardwareSettingsModal.jsx  # Goregaon (Sudhi Impex & Vilaano) branch
│       └── InTransitTab.jsx           # Siona (as Vilaano) -> Client dispatch UI
├── lib/
│   └── server-fns.js                  # Vilaano dispatch, FIFO bag sale & return logic
├── pages/
│   ├── CrmPage.jsx                    # CRM page wrapper
│   └── MeetingsPage.jsx               # Vilaano meeting departments
└── routes/
    └── _authed/
        ├── crm.jsx                    # CRM route
        ├── index.jsx                  # Vilaano Dashboard (138 Retail Orders)
        ├── inventory.jsx              # Vilaano Inventory & Dispatch route
        └── sales.jsx                  # Sales disabled notice for Vilaano
```

## Local Development & Build
```bash
npm install
npm run dev
npm run build
```
