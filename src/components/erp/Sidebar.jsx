import React from "react";
import {
  ArrowUpRight,
  Calendar,
  LayoutDashboard,
  Package,
  Target,
  X,
} from "lucide-react";
import { COMPANY_SOLID, WORKSPACES } from "@/components/erp/companyTheme";

const ALL_COMPANIES = [
  { id: "Vilaano", name: "Vilaano", short: "VL", sector: "Fashion & Jewellery" },
];

export function isSalesHiddenForCompany(selectedCompany, workspaceId) {
  return ["Siona Plasto", "Vilaano"].includes(selectedCompany) && workspaceId === "Sales";
}

const ICON_MAP = {
  Dashboard: LayoutDashboard,
  CRM: Target,
  Inventory: Package,
  Meetings: Calendar,
};

export default function Sidebar({
  activeRoute,
  onNavigate,
  mobileOpen = false,
  onCloseMobile,
  selectedCompany = "Vilaano",
}) {
  const moduleList = WORKSPACES.filter((ws) => !isSalesHiddenForCompany(selectedCompany, ws.id));
  const company = ALL_COMPANIES[0];

  const handleNav = (id) => {
    onNavigate(id);
    onCloseMobile?.();
  };

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-slate-800 bg-slate-950 text-slate-300 transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand / Company Header (Matches Siona Sidebar Top) */}
        <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-base font-bold text-white shadow-sm ${COMPANY_SOLID.Vilaano}`}
            >
              {company.short}
            </div>
            <div className="truncate">
              <div className="truncate text-sm font-bold text-white">{company.name}</div>
              <div className="truncate text-[11px] text-slate-400">{company.sector}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="text-slate-400 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Active Workspace Indicator */}
        <div className="px-3 pt-4 pb-2">
          <span className="mb-1.5 block px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Active Workspace
          </span>
          <div className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200">
            Vilaano (Goregaon · Mumbai)
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3 text-sm">
          <div className="px-2 pt-1 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Core Modules
          </div>

          {moduleList.map((ws) => {
            const Icon = ICON_MAP[ws.id] || ws.icon;
            const isActive = activeRoute === ws.id;
            return (
              <button
                key={ws.id}
                type="button"
                onClick={() => handleNav(ws.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left font-medium transition ${
                  isActive
                    ? "border border-purple-500/25 bg-purple-600/20 text-purple-300"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{ws.id === "CRM" ? "Vilaano CRM" : ws.title}</span>
              </button>
            );
          })}

          <div className="px-2 pt-4 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Master ERP Links
          </div>

          <a
            href="https://erp.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg px-3 py-2.5 text-slate-400 transition hover:bg-slate-900 hover:text-white"
          >
            <span>Master ERP Hub</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
          </a>
        </nav>

        {/* Bottom Admin Section */}
        <div className="border-t border-slate-800/80 p-3">
          <div className="flex items-center gap-2.5 px-2 pt-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-xs font-bold text-white">
              DJ
            </div>
            <div className="overflow-hidden">
              <p className="truncate text-xs font-semibold text-white">Deepak Jangid</p>
              <p className="truncate text-[10px] text-slate-400">Vilaano Admin</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
