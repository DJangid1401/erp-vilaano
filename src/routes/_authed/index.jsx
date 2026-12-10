import React from "react";
import { Building2, ClipboardList, Globe, Package, PackageCheck, Target, Truck } from "lucide-react";
import { COMPANIES, COMPANY_BADGE } from "@/components/erp/companyTheme";

const OPS = {
  Vilaano: { orders: "138 Retail Orders" },
};

export default function DashboardPage({ onNavigate }) {
  const vilaano = COMPANIES[0];

  return (
    <div className="space-y-6">
      {/* Dedicated Brand Banner */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border-l-4 border-purple-600 bg-white p-5 shadow-xs sm:flex-row sm:items-center">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600">
            Group ERP Hub • Vilaano Overview
          </span>
          <div className="mt-0.5 flex items-center gap-2.5">
            <h2 className="text-xl font-bold text-slate-900">{vilaano.altName}</h2>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${COMPANY_BADGE.Vilaano}`}
            >
              {vilaano.sector}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {vilaano.location} • {vilaano.fy} • Goregaon Branch • Shared stock with Siona Plasto
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate?.("CRM")}
          className="shrink-0 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
        >
          Open Vilaano CRM →
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <PackageCheck className="h-4 w-4 text-purple-600" /> Retail Volume
          </div>
          <div className="mt-2 text-xl font-bold text-slate-900">{OPS.Vilaano.orders}</div>
          <p className="mt-1 text-xs text-slate-500">Counter billing & direct customer dispatch</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Truck className="h-4 w-4 text-purple-600" /> Dispatch Flow
          </div>
          <div className="mt-2 text-xl font-bold text-slate-900">Siona (as Vilaano) → Client</div>
          <p className="mt-1 text-xs text-slate-500">1 In-Transit container • Direct dispatch</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Building2 className="h-4 w-4 text-purple-600" /> Inventory Source
          </div>
          <div className="mt-2 text-xl font-bold text-slate-900">Siona Plasto (Shared)</div>
          <p className="mt-1 text-xs text-slate-500">FIFO Packed / Ready bag deduction</p>
        </div>
      </div>

      {/* Quick Module Launchers */}
      <div>
        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
          Core Modules
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigate?.("Order")}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-indigo-300"
          >
            <div className="flex items-center justify-between">
              <ClipboardList className="h-5 w-5 text-indigo-600" />
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                4
              </span>
            </div>
            <div className="mt-3">
              <div className="text-sm font-bold text-slate-900">Orders</div>
              <div className="text-xs text-slate-500">Client & factory production</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate?.("CRM")}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-purple-300"
          >
            <div className="flex items-center justify-between">
              <Target className="h-5 w-5 text-purple-600" />
              <span className="rounded-full bg-purple-50 px-2 py-0.5 text-[10px] font-bold text-purple-700">
                CRM
              </span>
            </div>
            <div className="mt-3">
              <div className="text-sm font-bold text-slate-900">Vilaano CRM</div>
              <div className="text-xs text-slate-500">Leads, follow-ups & buyers</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate?.("Ecom")}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-purple-300"
          >
            <div className="flex items-center justify-between">
              <Globe className="h-5 w-5 text-purple-600" />
              <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-700">
                3
              </span>
            </div>
            <div className="mt-3">
              <div className="text-sm font-bold text-slate-900">Vilaano E-Com</div>
              <div className="text-xs text-slate-500">Amazon, Flipkart, Meesho</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate?.("Inventory")}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-indigo-300"
          >
            <div className="flex items-center justify-between">
              <Package className="h-5 w-5 text-indigo-600" />
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700">
                1 Transit
              </span>
            </div>
            <div className="mt-3">
              <div className="text-sm font-bold text-slate-900">Inventory</div>
              <div className="text-xs text-slate-500">Stock ledger & In-Transit</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
