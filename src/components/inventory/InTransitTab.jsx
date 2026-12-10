import React, { useState } from "react";
import { UserCheck } from "lucide-react";

export default function InTransitTab() {
  const [billingBrand, setBillingBrand] = useState("Vilaano");
  const [customerName, setCustomerName] = useState("");
  const [dispatchedNotice, setDispatchedNotice] = useState("");

  const handleDispatch = (e) => {
    e.preventDefault();
    if (!customerName.trim()) return;
    setDispatchedNotice(`Prepared Siona (as ${billingBrand}) → ${customerName.trim()}`);
    setCustomerName("");
  };

  return (
    <form onSubmit={handleDispatch} className="rounded-xl border border-purple-200 bg-white p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-purple-950">
            <UserCheck className="h-4 w-4 text-purple-600" /> Direct Customer Dispatch
          </div>
          <p className="text-[11px] text-slate-500">Siona (as Vilaano) → Client</p>
        </div>
        <span className="rounded-full border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-[10px] font-bold text-purple-700">
          Brand: {billingBrand}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <select
          value={billingBrand}
          onChange={(e) => setBillingBrand(e.target.value)}
          className="h-9 rounded-lg border border-purple-300 bg-white px-2.5 text-xs font-bold outline-none"
        >
          <option value="Vilaano">Brand: Vilaano</option>
        </select>
        <input
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Customer / Party Name"
          className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
        />
        <button
          type="submit"
          className="h-9 rounded-lg bg-purple-600 px-3 text-xs font-bold text-white hover:bg-purple-700"
        >
          Queue Customer Dispatch
        </button>
      </div>

      {dispatchedNotice && (
        <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
          {dispatchedNotice}
        </div>
      )}
    </form>
  );
}
