import React from "react";
import { Building2, PackageCheck, Truck } from "lucide-react";
import { COMPANIES, COMPANY_BADGE } from "@/components/erp/companyTheme";

const OPS = {
  Vilaano: { orders: "138 Retail Orders" },
};

export default function DashboardPage() {
  const vilaano = COMPANIES[0];
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-extrabold text-slate-900">{vilaano.name} Brand Hub</h1>
            <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${COMPANY_BADGE.Vilaano}`}>
              {vilaano.sector}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            {vilaano.altName} • {vilaano.location}
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <PackageCheck className="h-4 w-4 text-purple-600" /> Retail Volume
          </div>
          <div className="mt-1.5 text-lg font-extrabold text-slate-900">{OPS.Vilaano.orders}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <Truck className="h-4 w-4 text-purple-600" /> Dispatch Flow
          </div>
          <div className="mt-1.5 text-lg font-extrabold text-slate-900">Siona (as Vilaano) → Client</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <Building2 className="h-4 w-4 text-purple-600" /> Inventory Source
          </div>
          <div className="mt-1.5 text-lg font-extrabold text-slate-900">Siona Plasto (Shared)</div>
        </div>
      </div>
    </div>
  );
}
