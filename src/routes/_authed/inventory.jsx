import React, { useState } from "react";
import { CheckCircle2, Package, Truck } from "lucide-react";
import InTransitTab from "@/components/inventory/InTransitTab";
import HardwareSettingsModal from "@/components/inventory/HardwareSettingsModal";

const INITIAL_IN_TRANSIT = [
  {
    id: "TRN-VL-109",
    from: "Siona Plasto (Surat)",
    sku: "PRD-00446",
    item: "Matte Claw Hair Clip 8cm",
    qty: 500,
    unit: "Pcs",
    status: "In Transit",
  },
];

const INITIAL_WAREHOUSE = [
  { sku: "PRD-00446", name: "Matte Claw Hair Clip 8cm", brand: "Vilaano", stock: 2450, min: 500, unit: "Pcs" },
  { sku: "PRD-00447", name: "Banana Hair Clip Glossy", brand: "Vilaano", stock: 500, min: 200, unit: "Pcs" },
  { sku: "PRD-00448", name: "Pearl Tic-Tac Clip Pair", brand: "Vilaano", stock: 0, min: 300, unit: "Pcs" },
  { sku: "VLN-BOPP-01", name: "BOPP Packing Pouches (Vilaano Printed)", brand: "Vilaano", stock: 12500, min: 3000, unit: "Pcs" },
  { sku: "VLN-SPR-01", name: "Stainless Steel Hair Clip Spring & Pin", brand: "Vilaano", stock: 18400, min: 5000, unit: "Sets" },
];

export default function InventoryPage() {
  const [shipments, setShipments] = useState(INITIAL_IN_TRANSIT);
  const [warehouse, setWarehouse] = useState(INITIAL_WAREHOUSE);

  const confirmReceived = (trn) => {
    setShipments((prev) =>
      prev.map((s) => (s.id === trn.id ? { ...s, status: "Received" } : s)),
    );
    setWarehouse((prev) =>
      prev.map((w) => (w.sku === trn.sku ? { ...w, stock: w.stock + trn.qty } : w)),
    );
  };

  return (
    <div className="space-y-5">
      {/* In-Transit Shipments */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-indigo-600" />
            <h2 className="text-sm font-extrabold text-slate-900">
              In-Transit Shipments Towards Vilaano
            </h2>
          </div>
          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
            {shipments.filter((s) => s.status === "In Transit").length} Transit
          </span>
        </div>

        <div className="space-y-2">
          {shipments.map((trn) => (
            <div
              key={trn.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs"
            >
              <div>
                <div className="font-bold text-slate-900">
                  <span className="font-mono text-indigo-700">{trn.id}</span> • {trn.sku} — {trn.item}
                </div>
                <div className="text-[11px] text-slate-500">
                  From: {trn.from} • Qty: <strong>{trn.qty} {trn.unit}</strong>
                </div>
              </div>

              {trn.status === "In Transit" ? (
                <button
                  type="button"
                  onClick={() => confirmReceived(trn)}
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  Confirm Received
                </button>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Received ✓
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Warehouse Stock & Confirmed Receipts */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3">
          <Package className="h-4 w-4 text-purple-600" />
          <h2 className="text-sm font-extrabold text-slate-900">
            Warehouse Stock & Confirmed Receipts
          </h2>
        </div>
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Item Name</th>
              <th className="px-4 py-3">Brand</th>
              <th className="px-4 py-3 text-right">Available Stock</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {warehouse.map((w) => {
              const status =
                w.stock <= 0 ? "Out of Stock" : w.stock <= w.min ? "Low Stock" : "Optimal";
              const badge =
                status === "Optimal"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : status === "Low Stock"
                    ? "bg-amber-50 text-amber-700 border-amber-200"
                    : "bg-rose-50 text-rose-700 border-rose-200";
              return (
                <tr key={w.sku} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-mono font-bold text-indigo-700">{w.sku}</td>
                  <td className="px-4 py-3 font-bold text-slate-900">{w.name}</td>
                  <td className="px-4 py-3 text-slate-600">{w.brand}</td>
                  <td className="px-4 py-3 text-right font-extrabold text-slate-900">
                    {w.stock.toLocaleString("en-IN")} {w.unit}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${badge}`}>
                      {status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <InTransitTab />
      <HardwareSettingsModal />
    </div>
  );
}
