import React, { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "@/components/erp/Sidebar";
import DashboardPage from "@/routes/_authed/index";
import OrdersRoute from "@/routes/_authed/orders";
import CrmRoute from "@/routes/_authed/crm";
import EcomRoute from "@/routes/_authed/ecom";
import InventoryPage from "@/routes/_authed/inventory";
import OperationsModule from "@/components/erp/OperationsModule";

const ROUTE_TITLES = {
  Dashboard: "Vilaano Dashboard (Group ERP Hub)",
  Order: "Vilaano Orders",
  CRM: "Vilaano CRM & Leads",
  Ecom: "Vilaano E-Com (Amazon, Flipkart, Meesho & Website)",
  Purchase: "Vilaano Purchase",
  Production: "Vilaano Production",
  Quality: "Vilaano Quality (QC Gate)",
  JobWork: "Vilaano Job Work",
  Inventory: "Vilaano Inventory & In-Transit",
  Sales: "Vilaano Sales (Retail POS)",
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  const hostLabel =
    typeof window !== "undefined" && window.location.hostname
      ? window.location.hostname
      : "erp-vilaano.vercel.app";

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-slate-50 text-slate-800">
      <Sidebar
        activeRoute={activeRoute}
        onNavigate={setActiveRoute}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      {/* Right Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-base font-bold text-slate-900 sm:text-lg">
              {ROUTE_TITLES[activeRoute] || "Vilaano ERP"}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs text-slate-600 sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{hostLabel}</span>
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeRoute === "Dashboard" && <DashboardPage onNavigate={setActiveRoute} />}
          {activeRoute === "Order" && <OrdersRoute />}
          {activeRoute === "CRM" && <CrmRoute />}
          {activeRoute === "Ecom" && <EcomRoute />}
          {activeRoute === "Inventory" && <InventoryPage />}
          {["Purchase", "Production", "Quality", "JobWork", "Sales"].includes(activeRoute) && (
            <OperationsModule moduleId={activeRoute} />
          )}
        </main>
      </div>
    </div>
  );
}
