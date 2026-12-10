import React, { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "@/components/erp/Sidebar";
import DashboardPage from "@/routes/_authed/index";
import OrdersRoute from "@/routes/_authed/orders";
import CrmRoute from "@/routes/_authed/crm";
import EcomRoute from "@/routes/_authed/ecom";
import InventoryPage from "@/routes/_authed/inventory";
import SalesPage from "@/routes/_authed/sales";
import OperationsModule from "@/components/erp/OperationsModule";

export default function App() {
  const [activeRoute, setActiveRoute] = useState("Dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-slate-50 text-slate-800">
      <Sidebar
        activeRoute={activeRoute}
        onNavigate={setActiveRoute}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      {/* Right Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile menu trigger only */}
        <header className="sticky top-0 z-20 flex h-12 items-center border-b border-slate-200 bg-white px-4 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeRoute === "Dashboard" && <DashboardPage onNavigate={setActiveRoute} />}
          {activeRoute === "Order" && <OrdersRoute />}
          {activeRoute === "CRM" && <CrmRoute />}
          {activeRoute === "Ecom" && <EcomRoute />}
          {activeRoute === "Inventory" && <InventoryPage />}
          {activeRoute === "Sales" && <SalesPage />}
          {["Purchase", "Production", "Quality", "JobWork"].includes(activeRoute) && (
            <OperationsModule moduleId={activeRoute} />
          )}
        </main>
      </div>
    </div>
  );
}
