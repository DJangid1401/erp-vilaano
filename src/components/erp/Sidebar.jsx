import React from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { COMPANIES, COMPANY_SOLID, WORKSPACES } from "@/components/erp/companyTheme";

const HIDDEN_SIDEBAR_IDS = ["Purchase", "Production", "Quality", "JobWork"];

export default function Sidebar({
  activeRoute,
  onNavigate,
  collapsed = false,
  onToggleCollapse,
  mobileOpen = false,
  onCloseMobile,
}) {
  const company = COMPANIES[0];
  const visibleWorkspaces = WORKSPACES.filter((ws) => !HIDDEN_SIDEBAR_IDS.includes(ws.id));

  const handleNav = (id) => {
    onNavigate(id);
    onCloseMobile?.();
  };

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex shrink-0 flex-col border-r border-slate-200 bg-white text-slate-800 transition-all duration-200 ease-in-out lg:static lg:translate-x-0 ${
          collapsed ? "w-20" : "w-72"
        } ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Top Brand Header */}
        <div className="flex items-center justify-between px-4 pt-4 pb-3">
          <div className={`flex items-center gap-3 ${collapsed ? "mx-auto" : ""}`}>
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white shadow-xs ${COMPANY_SOLID.Vilaano}`}
            >
              {company.short}
            </div>
            {!collapsed && (
              <div>
                <div className="text-sm font-extrabold text-slate-900">{company.name}</div>
                <div className="text-[11px] font-medium text-slate-500">
                  {company.location} • {company.fy}
                </div>
              </div>
            )}
          </div>

          {!collapsed && (
            <button
              type="button"
              onClick={() => onToggleCollapse?.()}
              title="Collapse sidebar"
              className="hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:block"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {collapsed && (
          <div className="hidden justify-center pb-2 lg:flex">
            <button
              type="button"
              onClick={() => onToggleCollapse?.()}
              title="Expand sidebar"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 pb-4">
          <nav className="space-y-1">
            {visibleWorkspaces.map((ws) => {
              const Icon = ws.icon;
              const isActive = activeRoute === ws.id;
              return (
                <button
                  key={ws.id}
                  type="button"
                  title={collapsed ? ws.title : undefined}
                  onClick={() => handleNav(ws.id)}
                  className={`flex w-full items-center ${
                    collapsed ? "justify-center px-2 py-2.5" : "justify-between gap-2 px-3 py-2.5"
                  } rounded-xl text-left transition ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <div className={`flex min-w-0 items-center ${collapsed ? "" : "gap-3"}`}>
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? "text-white" : "text-slate-500"
                      }`}
                    />
                    {!collapsed && (
                      <div className="min-w-0">
                        <div
                          className={`truncate text-xs font-bold ${
                            isActive ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {ws.title}
                        </div>
                        <div
                          className={`truncate text-[11px] ${
                            isActive ? "text-indigo-100" : "text-slate-500"
                          }`}
                        >
                          {ws.subtitle}
                        </div>
                      </div>
                    )}
                  </div>

                  {!collapsed && ws.badge && (
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isActive ? "bg-white/20 text-white" : ws.badgeTone
                      }`}
                    >
                      {ws.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
