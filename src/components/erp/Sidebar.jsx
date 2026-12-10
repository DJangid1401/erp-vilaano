import React from "react";
import { COMPANY_SOLID, WORKSPACES } from "@/components/erp/companyTheme";

const ALL_COMPANIES = [
  { id: "Vilaano", name: "Vilaano", short: "VL", sector: "Brand & Sales" },
];

export function isSalesHiddenForCompany(selectedCompany, workspaceId) {
  return ["Siona Plasto", "Vilaano"].includes(selectedCompany) && workspaceId === "Sales";
}

export default function Sidebar({ activeRoute, onNavigate, selectedCompany = "Vilaano" }) {
  const moduleList = WORKSPACES.filter((ws) => !isSalesHiddenForCompany(selectedCompany, ws.id));
  const company = ALL_COMPANIES[0];

  return (
    <aside className="flex w-full flex-col border-b border-slate-200 bg-white md:w-64 md:border-b-0 md:border-r">
      <div className="flex items-center gap-3 border-b border-slate-200 p-4">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black text-white ${COMPANY_SOLID.Vilaano}`}
        >
          {company.short}
        </div>
        <div>
          <div className="text-sm font-extrabold text-slate-900">{company.name}</div>
          <div className="text-[11px] text-slate-500">{company.sector}</div>
        </div>
      </div>

      <nav className="flex flex-row gap-1 overflow-x-auto p-3 md:flex-col">
        {moduleList.map((ws) => {
          const Icon = ws.icon;
          const isActive = activeRoute === ws.id;
          return (
            <button
              key={ws.id}
              type="button"
              onClick={() => onNavigate(ws.id)}
              className={`flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-left text-xs font-bold transition ${
                isActive
                  ? "bg-purple-600 text-white"
                  : "text-slate-600 hover:bg-purple-50 hover:text-purple-800"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{ws.title}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
