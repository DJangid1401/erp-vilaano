import React, { useState } from "react";
import {
  Building2,
  LayoutDashboard,
  MapPin,
  PackageCheck,
  Target,
  Truck,
} from "lucide-react";
import CrmModule from "./components/CrmModule";
import {
  VILAANO_COMPANY,
  VILAANO_DASHBOARD_OPS,
  VILAANO_MEETING_DEPARTMENTS,
  VILAANO_THEME,
} from "./vilaano/vilaanoConfig";

export default function App() {
  const [activeTab, setActiveTab] = useState("crm");

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black text-white ${VILAANO_THEME.solid}`}
            >
              {VILAANO_COMPANY.short}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold text-slate-900">{VILAANO_COMPANY.name}</h1>
                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${VILAANO_THEME.badge}`}>
                  {VILAANO_COMPANY.sector}
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                {VILAANO_COMPANY.branch} • {VILAANO_COMPANY.location}
              </p>
            </div>
          </div>

          <nav className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("crm")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                activeTab === "crm"
                  ? "bg-purple-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Target className="h-3.5 w-3.5" /> CRM
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                activeTab === "overview"
                  ? "bg-purple-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" /> Brand Hub
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        {activeTab === "crm" ? (
          <CrmModule />
        ) : (
          <div className="space-y-5">
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <PackageCheck className="h-4 w-4 text-purple-600" /> Retail Volume
                </div>
                <div className="mt-1.5 text-lg font-extrabold text-slate-900">
                  {VILAANO_DASHBOARD_OPS.orders}
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Counter billing & direct customer dispatch orders
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <Truck className="h-4 w-4 text-purple-600" /> Dispatch Flow
                </div>
                <div className="mt-1.5 text-lg font-extrabold text-slate-900">
                  {VILAANO_DASHBOARD_OPS.dispatchFlow}
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {VILAANO_DASHBOARD_OPS.stockOwner}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <MapPin className="h-4 w-4 text-purple-600" /> Branch Mapping
                </div>
                <div className="mt-1.5 text-lg font-extrabold text-slate-900">Goregaon</div>
                <p className="mt-1 text-xs text-slate-500">{VILAANO_COMPANY.branch}</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <Building2 className="h-4 w-4 text-purple-600" /> Extracted Vilaano ERP Rules
              </div>
              <ul className="list-disc space-y-1.5 pl-5 text-xs text-slate-600">
                <li>
                  <strong>Shared Inventory:</strong> Vilaano invoices deduct stock from{" "}
                  <code>Siona Plasto</code> and consume <code>Packed / Ready</code> bags FIFO.
                </li>
                <li>
                  <strong>Returns:</strong> <code>returnVilaanoSale</code> restores returned items
                  back to <code>Siona Plasto</code>.
                </li>
                <li>
                  <strong>Meeting Departments:</strong>{" "}
                  {VILAANO_MEETING_DEPARTMENTS.join(" • ")}
                </li>
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
