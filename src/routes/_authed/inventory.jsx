import React from "react";
import InTransitTab from "@/components/inventory/InTransitTab";
import HardwareSettingsModal from "@/components/inventory/HardwareSettingsModal";

export default function InventoryPage() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <h1 className="text-lg font-extrabold text-slate-900">Vilaano Inventory & Dispatch</h1>
        <p className="mt-0.5 text-xs text-slate-500">
          Vilaano customer dispatch & Goregaon branch hardware mapping
        </p>
      </div>
      <InTransitTab />
      <HardwareSettingsModal />
    </div>
  );
}
