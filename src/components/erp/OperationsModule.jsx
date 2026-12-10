import React from "react";
import { Factory, Hammer, ShieldCheck, ShoppingBag, ShoppingCart } from "lucide-react";

const MODULE_META = {
  Purchase: {
    title: "Purchase",
    subtitle: "Raw material Q1/Q2/Q3 & 25kg QR",
    icon: ShoppingCart,
    badge: "Active",
    items: [
      { label: "Polymer & Resin Q1/Q2/Q3", detail: "25kg QR-coded bags inward", status: "Synced" },
      { label: "Jewellery Findings & Packaging", detail: "Vendor POs & GRN", status: "Pending" },
    ],
  },
  Production: {
    title: "Production",
    subtitle: "Floor machines, powder & Vilaano",
    icon: Factory,
    badge: "Running",
    items: [
      { label: "Floor Machines & Powder", detail: "Batch output → Packed / Ready bags", status: "Active" },
      { label: "Vilaano Packaging Line", detail: "Custom trays, pouches & gift boxes", status: "Running" },
    ],
  },
  Quality: {
    title: "Quality",
    subtitle: "Mandatory QC inspection gate",
    icon: ShieldCheck,
    badge: "6 Pending",
    items: [
      { label: "Incoming Raw Material QC", detail: "4 lots awaiting inspection", status: "Gate Hold" },
      { label: "Finished Vilaano Dispatch QC", detail: "2 batches awaiting approval", status: "Gate Hold" },
    ],
  },
  JobWork: {
    title: "Job Work",
    subtitle: "Outsourcing issue & return weights",
    icon: Hammer,
    badge: "Tracked",
    items: [
      { label: "Plating & Polishing Vendors", detail: "Issued weight vs return weight", status: "In Process" },
      { label: "Box Lamination Job Work", detail: "Challan & wastage reconciliation", status: "Returned" },
    ],
  },
  Sales: {
    title: "Sales (Retail)",
    subtitle: "Retail POS & B2B tax invoices",
    icon: ShoppingBag,
    badge: "Vilaano POS",
    items: [
      { label: "Vilaano Retail POS", detail: "Deducts from Siona Plasto shared stock", status: "Enabled" },
      { label: "B2B Tax Invoices", detail: "GST & split payment billing", status: "Enabled" },
    ],
  },
};

export default function OperationsModule({ moduleId }) {
  const meta = MODULE_META[moduleId] || MODULE_META.Production;
  const Icon = meta.icon;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">{meta.title}</h2>
            <p className="text-xs text-slate-500">{meta.subtitle}</p>
          </div>
        </div>
        <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
          {meta.badge}
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {meta.items.map((item) => (
          <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">{item.label}</h3>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                {item.status}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
