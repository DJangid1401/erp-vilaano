import React from "react";

export default function SalesPage({ selectedCompany = "Vilaano" }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-2">
      <h2 className="text-base font-extrabold text-slate-900">
        Sales Module Not Active for {selectedCompany}
      </h2>
      <p className="text-xs text-slate-500">
        Retail counter billing sirf <strong>Sudhi Impex</strong> aur <strong>Swati Enterprise</strong> ke liye active hai.
      </p>
    </div>
  );
}
