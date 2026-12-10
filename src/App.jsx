import React, { useState } from "react";
import Sidebar from "@/components/erp/Sidebar";
import DashboardPage from "@/routes/_authed/index";
import CrmRoute from "@/routes/_authed/crm";
import InventoryPage from "@/routes/_authed/inventory";
import MeetingsPage from "@/pages/MeetingsPage";

export default function App() {
  const [activeRoute, setActiveRoute] = useState("CRM");

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 md:flex-row">
      <Sidebar activeRoute={activeRoute} onNavigate={setActiveRoute} />
      <main className="flex-1 p-4 md:p-6">
        <div className="mx-auto max-w-6xl">
          {activeRoute === "Dashboard" && <DashboardPage />}
          {activeRoute === "CRM" && <CrmRoute />}
          {activeRoute === "Inventory" && <InventoryPage />}
          {activeRoute === "Meetings" && <MeetingsPage />}
        </div>
      </main>
    </div>
  );
}
