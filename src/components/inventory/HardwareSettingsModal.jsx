import React from "react";
import { MapPin } from "lucide-react";

export const VILAANO_BRANCH_LOCATIONS = [
  { value: "Goregaon", label: "Goregaon (Sudhi Impex & Vilaano)" },
];

export default function HardwareSettingsModal() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
      <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
        <MapPin className="h-4 w-4 text-purple-600" /> Branch & Scanner Location
      </div>
      <div className="rounded-lg border border-purple-200 bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-800">
        {VILAANO_BRANCH_LOCATIONS[0].label}
      </div>
    </div>
  );
}
