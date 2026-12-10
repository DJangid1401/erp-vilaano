import React from "react";
import { Building2, Calendar, PackageCheck, Target, Truck } from "lucide-react";
import { COMPANIES, COMPANY_BADGE } from "@/components/erp/companyTheme";

const OPS = {
  Vilaano: { orders: "138 Retail Orders" },
};

export default function DashboardPage({ onNavigate }) {
  const vilaano = COMPANIES[0];

  return (
    <div className="space-y-6">
      {/* Dedicated Brand Banner */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border-l-4 border-purple-600 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600">
            Dedicated Brand Workspace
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
            {vilaano.location} · Goregaon Branch · Shared stock with Siona Plasto
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate?.("CRM")}
          className="shrink-0 rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-purple-700"
        >
          Open Vilaano CRM →
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <PackageCheck className="h-4 w-4 text-purple-600" /> Retail Volume
          </div>
          <div className="mt-2 text-xl font-bold text-slate-900">{OPS.Vilaano.orders}</div>
          <p className="mt-1 text-xs text-slate-500">Counter billing & direct customer dispatch</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Truck className="h-4 w-4 text-purple-600" /> Dispatch Flow
          </div>
          <div className="mt-2 text-xl font-bold text-slate-900">Siona (as Vilaano) → Client</div>
          <p className="mt-1 text-xs text-slate-500">Direct customer dispatch from Siona bags</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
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
          Quick Module Launchers
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <span className="rounded border border-purple-200 bg-purple-50 px-2 py-0.5 text-[11px] font-semibold text-purple-700">
                Vilaano CRM
              </span>
              <h4 className="mt-2 text-sm font-bold text-slate-900">Leads & Follow-ups</h4>
              <p className="mt-0.5 text-xs text-slate-500">Pipeline, stages & won buyers</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate?.("CRM")}
              className="rounded-lg bg-purple-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-purple-700"
            >
              Open →
            </button>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <span className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                Dispatch
              </span>
              <h4 className="mt-2 text-sm font-bold text-slate-900">Direct Client Dispatch</h4>
              <p className="mt-0.5 text-xs text-slate-500">Goregaon branch & billing brand</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate?.("Inventory")}
              className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-200"
            >
              Open →
            </button>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <span className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                Meetings
              </span>
              <h4 className="mt-2 text-sm font-bold text-slate-900">Vilaano Syncs</h4>
              <p className="mt-0.5 text-xs text-slate-500">Production & Sales (Vilaano)</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate?.("Meetings")}
              className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-200"
            >
              Open →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
