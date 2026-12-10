import React from "react";
import InTransitTab from "@/components/inventory/InTransitTab";
import HardwareSettingsModal from "@/components/inventory/HardwareSettingsModal";

export default function InventoryPage() {
  return (
    <div className="space-y-4">
      <InTransitTab />
      <HardwareSettingsModal />
    </div>
  );
}
