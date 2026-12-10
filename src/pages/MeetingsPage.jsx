import React from "react";
import { AlertTriangle } from "lucide-react";

export const VILAANO_MEETING_DEPARTMENTS = [
  "PRODUCTION (VILAANO / SWATI SPARKLES)",
  "SALES (VILAANO)",
  "Vilaano",
];

export default function MeetingsPage() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-base font-extrabold text-slate-900">Vilaano Meetings</h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Department syncs for {VILAANO_MEETING_DEPARTMENTS.join(" • ")}
        </p>
      </div>
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 space-y-2">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
          <AlertTriangle className="h-4 w-4 text-amber-600" /> Missed Meetings Alert
        </p>
        <span className="inline-block rounded border border-orange-300 bg-orange-100 px-2.5 py-1 text-[11px] font-bold text-orange-800">
          SALES (VILAANO)
        </span>
      </div>
    </div>
  );
}
