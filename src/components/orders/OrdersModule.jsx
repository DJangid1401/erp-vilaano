import React, { useEffect, useState } from "react";
import { Plus, Trash2, X } from "lucide-react";

const STORAGE_KEY = "siona_vilaano_orders_v1";

export const SIONA_GODOWN_STOCK = [
  { sku: "PRD-00441", name: "Golden Bead 6mm ABS", stock: 18, unit: "Kgs" },
  { sku: "PRD-00442", name: "Antique Jhumka Cap", stock: 1800, unit: "Pcs" },
  { sku: "PRD-00443", name: "Pendant Base Ring", stock: 9000, unit: "Pcs" },
  { sku: "PRD-00444", name: "Pearl Drop Spacer", stock: 45, unit: "Kgs" },
  { sku: "PRD-00445", name: "Designer Kundan Frame", stock: 600, unit: "Pcs" },
  { sku: "PRD-00446", name: "Matte Claw Hair Clip 8cm", stock: 2450, unit: "Pcs" },
  { sku: "PRD-00447", name: "Banana Hair Clip Glossy", stock: 500, unit: "Pcs" },
  { sku: "PRD-00448", name: "Pearl Tic-Tac Clip Pair", stock: 0, unit: "Pcs" },
];

const INITIAL_ORDERS = [
  {
    id: "ORD-1003",
    brand: "Vilaano",
    customerName: "Vilaano E-Com & Retail",
    priority: "Normal",
    targetDate: "2026-12-09",
    placedBy: "Vilaano Brand",
    notes: "Hair clip batch order",
    status: "In Production",
    lines: [
      {
        lineId: "ORD-1003-L1",
        sku: "PRD-00446",
        name: "Matte Claw Hair Clip 8cm",
        orderedQty: 3000,
        unit: "Pcs",
        sionaStock: 2450,
        lineStatus: "QC Pending",
        updatedBy: "Vijay Sharma",
        updatedAt: "05 Dec 2026, 05:10 PM",
        timeline: {
          powderIssuedKg: 18.0,
          powderBags: 0.72,
          q1: 10,
          q2: 0,
          q3: 8,
          yieldPer10Kg: 9.56,
          machine: "M-05",
          operator: "Vijay Sharma",
          shots: 750,
          shotWeightG: 24,
          mouldKvt: 4,
          actualKvt: 4,
          qc1Status: "Pending",
          outsourcing: "Yes (Vilaano Spring & Pin Unit)",
          returnPcsWt: 17.2,
          runnerWt: 0.8,
          qc2Status: "Pending",
          okWt: 17.2,
          rejectedWt: 0,
          inspector: "—",
          storedWt: 17.2,
          dispatchedWt: 0,
          dispatchNote: "Awaiting dispatch",
        },
        auditHistory: [
          {
            id: "aud-1",
            status: "Pending",
            note: "Hair clip batch order",
            actor: "Vilaano Brand",
            dateTime: "05 Dec 2026, 10:00 AM",
          },
          {
            id: "aud-2",
            status: "QC Pending",
            note: "Spring & pin fitting done, sent to QC",
            actor: "Vijay Sharma",
            dateTime: "05 Dec 2026, 05:10 PM",
          },
        ],
      },
    ],
  },
];

function formatNow() {
  return new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function OrdersModule() {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [brand, setBrand] = useState("Vilaano (Hair Clips)");
  const [customerName, setCustomerName] = useState("");
  const [priority, setPriority] = useState("Normal");
  const [targetDate, setTargetDate] = useState("2026-12-10");
  const [placedBy, setPlacedBy] = useState("");
  const [orderNotes, setOrderNotes] = useState("");

  const [rows, setRows] = useState([
    { sku: "PRD-00441", name: "Golden Bead 6mm ABS", qty: 50, unit: "Kgs", sionaStock: 18 },
  ]);
  const [activeRowIdx, setActiveRowIdx] = useState(0);
  const [selectedTimeline, setSelectedTimeline] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setOrders(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const fillFromStock = (item) => {
    setRows((prev) =>
      prev.map((r, idx) =>
        idx === activeRowIdx
          ? { ...r, sku: item.sku, name: item.name, unit: item.unit, sionaStock: item.stock }
          : r,
      ),
    );
  };

  const addAnotherItem = () => {
    const nextIdx = rows.length;
    setRows((prev) => [...prev, { sku: "", name: "", qty: 10, unit: "Pcs", sionaStock: 0 }]);
    setActiveRowIdx(nextIdx);
  };

  const updateRow = (idx, patch) => {
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  const removeRow = (idx) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((_, i) => i !== idx));
    setActiveRowIdx(0);
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const validRows = rows.filter((r) => r.sku.trim() && r.name.trim() && Number(r.qty) > 0);
    if (!validRows.length) return;

    const nowStr = formatNow();
    const orderId = `ORD-${1004 + orders.length}`;
    const actor = placedBy.trim() || "Vilaano Brand";

    const newOrder = {
      id: orderId,
      brand: brand.startsWith("Vilaano") ? "Vilaano" : brand,
      customerName: customerName.trim() || "Vilaano E-Com & Retail",
      priority,
      targetDate,
      placedBy: actor,
      notes: orderNotes.trim() || "Production order placed to Siona Plasto",
      status: "Pending",
      lines: validRows.map((r, i) => ({
        lineId: `${orderId}-L${i + 1}`,
        sku: r.sku.trim().toUpperCase(),
        name: r.name.trim(),
        orderedQty: Number(r.qty),
        unit: r.unit,
        sionaStock: Number(r.sionaStock || 0),
        lineStatus: "Pending",
        updatedBy: actor,
        updatedAt: nowStr,
        timeline: {
          powderIssuedKg: 0,
          powderBags: 0,
          q1: 0,
          q2: 0,
          q3: 0,
          yieldPer10Kg: 0,
          machine: "—",
          operator: "—",
          shots: 0,
          shotWeightG: 0,
          mouldKvt: 0,
          actualKvt: 0,
          qc1Status: "Pending",
          outsourcing: "Pending",
          returnPcsWt: 0,
          runnerWt: 0,
          qc2Status: "Pending",
          okWt: 0,
          rejectedWt: 0,
          inspector: "—",
          storedWt: 0,
          dispatchedWt: 0,
          dispatchNote: "Queued for Siona Production",
        },
        auditHistory: [
          {
            id: `aud-${Date.now()}-${i}`,
            status: "Pending",
            note: orderNotes.trim() || "Order placed from Vilaano to Siona Plasto",
            actor,
            dateTime: nowStr,
          },
        ],
      })),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCustomerName("");
    setOrderNotes("");
  };

  return (
    <div className="space-y-5">
      {/* Place Production Order to Siona Plasto */}
      <form
        onSubmit={handleSubmitOrder}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Place Production Order to Siona Plasto
            </h2>
            <p className="text-xs text-slate-500">
              Vilaano orders are sent directly to Siona Plasto production with live stock & shortfall check
            </p>
          </div>
          <button
            type="button"
            onClick={addAnotherItem}
            className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
          >
            <Plus className="h-3.5 w-3.5" /> Add Another Item
          </button>
        </div>

        {/* Top Order Metadata */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
          <div>
            <label className="mb-1 block text-[11px] font-bold text-slate-600">
              Ordering Brand / Company
            </label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold outline-none"
            >
              <option>Vilaano (Hair Clips)</option>
              <option>Vilaano (Jewellery)</option>
              <option>Vilaano (Packaging)</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold text-slate-600">
              Customer Name (Optional)
            </label>
            <input
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Optional (blank = Retail Stock)"
              className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-xs outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold text-slate-600">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold outline-none"
            >
              <option>Normal</option>
              <option>High</option>
              <option>Urgent</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold text-slate-600">
              Target Delivery Date
            </label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-xs outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold text-slate-600">
              Placed By (Name)
            </label>
            <input
              value={placedBy}
              onChange={(e) => setPlacedBy(e.target.value)}
              placeholder="e.g. Amit / Store Desk"
              className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-xs outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold text-slate-600">Order Notes</label>
            <input
              value={orderNotes}
              onChange={(e) => setOrderNotes(e.target.value)}
              placeholder="Packing or colour instructions"
              className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-xs outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* SIONA GODOWN READY STOCK */}
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-900">
              Siona Godown Ready Stock (Available Right Now)
            </span>
            <span className="text-[11px] font-semibold text-indigo-600">
              Click any item to fill in row
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {SIONA_GODOWN_STOCK.map((item) => (
              <button
                key={item.sku}
                type="button"
                onClick={() => fillFromStock(item)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs shadow-2xs transition hover:border-indigo-400"
              >
                <span className="font-mono text-[11px] font-bold text-indigo-700">{item.sku}</span>
                <span className="font-semibold text-slate-800">{item.name}</span>
                <span
                  className={`font-bold ${
                    item.stock > 0 ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {item.stock} {item.unit}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Line Item Rows */}
        <div className="space-y-2.5">
          {rows.map((row, idx) => {
            const shortfall = Math.max(0, Number(row.qty || 0) - Number(row.sionaStock || 0));
            return (
              <div
                key={idx}
                onClick={() => setActiveRowIdx(idx)}
                className={`rounded-xl border p-3 space-y-2.5 transition ${
                  activeRowIdx === idx
                    ? "border-indigo-300 bg-slate-50/80"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                  <input
                    value={row.sku}
                    onChange={(e) => updateRow(idx, { sku: e.target.value })}
                    placeholder="SKU"
                    className="h-9 rounded-lg border border-slate-200 bg-white px-3 font-mono text-xs sm:col-span-3"
                  />
                  <input
                    value={row.name}
                    onChange={(e) => updateRow(idx, { name: e.target.value })}
                    placeholder="Item Name"
                    className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs sm:col-span-5"
                  />
                  <input
                    type="number"
                    min="1"
                    value={row.qty}
                    onChange={(e) => updateRow(idx, { qty: Number(e.target.value) })}
                    placeholder="Qty"
                    className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold sm:col-span-2"
                  />
                  <div className="flex gap-1.5 sm:col-span-2">
                    <select
                      value={row.unit}
                      onChange={(e) => updateRow(idx, { unit: e.target.value })}
                      className="h-9 flex-1 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold"
                    >
                      <option>Kgs</option>
                      <option>Pcs</option>
                    </select>
                    {rows.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeRow(idx)}
                        className="rounded-lg border border-slate-200 px-2 text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                  <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-blue-700">
                    Siona Stock: {row.sionaStock} {row.unit}
                  </span>
                  {shortfall > 0 && (
                    <span className="rounded-md bg-rose-50 px-2.5 py-0.5 text-rose-700">
                      Shortfall (Extra Needed): {shortfall} {row.unit}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-700"
          >
            Submit Order to Siona Production
          </button>
        </div>
      </form>

      {/* Orders & Line Items */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-slate-900">
            Orders & Line Items ({orders.length})
          </h3>
          <span className="text-xs font-medium text-slate-400">
            Click any item to view 9-step timeline
          </span>
        </div>

        <div className="space-y-3">
          {orders.map((ord) => (
            <div key={ord.id} className="space-y-2.5 rounded-xl border border-slate-200 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-extrabold text-indigo-700">{ord.id}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                    {ord.priority}
                  </span>
                  <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-bold text-purple-700">
                    {ord.brand}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                    Customer: {ord.customerName}
                  </span>
                  <span className="text-[11px] text-slate-500">Target: {ord.targetDate}</span>
                </div>
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                  {ord.status}
                </span>
              </div>

              <div className="space-y-2">
                {ord.lines.map((line) => {
                  const extra = Math.max(0, Number(line.orderedQty) - Number(line.sionaStock || 0));
                  return (
                    <button
                      key={line.lineId}
                      type="button"
                      onClick={() => setSelectedTimeline({ order: ord, line })}
                      className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-white p-3.5 text-left transition hover:border-indigo-400 hover:bg-indigo-50/20"
                    >
                      <div className="space-y-1">
                        <div className="text-xs font-extrabold text-slate-900">
                          <span className="font-mono text-indigo-700">{line.sku}</span> • {line.name}
                        </div>
                        <div className="text-[11px] text-slate-600">
                          Ordered: <strong>{line.orderedQty} {line.unit}</strong> • Siona Stock:{" "}
                          <strong>{line.sionaStock}</strong>
                          {extra > 0 && (
                            <span className="ml-1 font-bold text-rose-600">
                              • Extra Needed: {extra} {line.unit}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          Updated by {line.updatedBy} ({line.updatedAt})
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700">
                          {line.lineStatus}
                        </span>
                        <span className="rounded-lg bg-slate-900 px-3 py-1.5 text-[11px] font-bold text-white">
                          9-Step Timeline
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 9-Step Timeline Modal */}
      {selectedTimeline && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-8 w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-5">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="font-mono text-xs font-bold text-indigo-700">
                  {selectedTimeline.order.id} • {selectedTimeline.line.sku}
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {selectedTimeline.line.name}
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedTimeline.order.brand} • Customer: {selectedTimeline.order.customerName} •
                  Ordered: {selectedTimeline.line.orderedQty} {selectedTimeline.line.unit}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTimeline(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 9-Step Vertical Timeline */}
            {(() => {
              const l = selectedTimeline.line;
              const t = l.timeline;
              const steps = [
                {
                  dot: "bg-indigo-600",
                  title: `1. Status: `,
                  highlight: l.lineStatus,
                  highlightClass: "text-indigo-700",
                  sub: `By ${l.updatedBy} at ${l.updatedAt}`,
                },
                {
                  dot: "bg-purple-600",
                  title: `2. Powder Issued: ${Number(t.powderIssuedKg).toFixed(2)} kg (${t.powderBags} Bags)`,
                  sub: `Q1: ${t.q1}kg • Q2: ${t.q2}kg • Q3: ${t.q3}kg | Per 10kg Yield: ${t.yieldPer10Kg} kg`,
                },
                {
                  dot: "bg-amber-500",
                  title: `3. Machine: ${t.machine}`,
                  sub: `Aaj Ka Operator: ${t.operator}`,
                },
                {
                  dot: "bg-emerald-600",
                  title: `4. Shots & Cavity: ${t.shots} Shots @ ${t.shotWeightG}g`,
                  sub: `Mould KVT: ${t.mouldKvt} • Actual KVT: ${t.actualKvt}`,
                  extra: `QC-1 (After Shots): ${t.qc1Status}`,
                },
                {
                  dot: "bg-orange-500",
                  title: `5 & 6. Outsourcing: ${t.outsourcing}`,
                  sub: `Return Pcs Wt: ${t.returnPcsWt} kg • Runner Wt: ${t.runnerWt} kg`,
                },
                {
                  dot: "bg-rose-600",
                  title: `7. Final Quality Check (QC-2): `,
                  highlight: t.qc2Status,
                  highlightClass: "text-rose-600",
                  sub: `OK Wt: ${t.okWt} kg • Rejected: ${t.rejectedWt} kg • Inspector: ${t.inspector}`,
                },
                {
                  dot: "bg-emerald-500",
                  title: `8 & 9. Stock & Dispatch: Stored ${t.storedWt} • Dispatched ${t.dispatchedWt}`,
                  sub: t.dispatchNote,
                },
              ];

              return (
                <div className="relative space-y-4 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-0.5 before:bg-slate-200">
                  {steps.map((st, idx) => (
                    <div key={idx} className="relative">
                      <span
                        className={`absolute -left-6 top-1 h-3.5 w-3.5 rounded-full border-2 border-white ${st.dot}`}
                      />
                      <div className="text-xs font-extrabold text-slate-900">
                        {st.title}
                        {st.highlight && (
                          <span className={st.highlightClass}>{st.highlight}</span>
                        )}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">{st.sub}</div>
                      {st.extra && (
                        <div className="mt-0.5 text-[11px] font-bold text-emerald-700">
                          {st.extra}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* STATUS & TIMESTAMP AUDIT HISTORY */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Status & Timestamp Audit History
              </div>
              <div className="space-y-1.5">
                {(selectedTimeline.line.auditHistory || []).map((aud) => (
                  <div
                    key={aud.id}
                    className="flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <strong className="text-slate-900">{aud.status}</strong>
                      <span className="text-slate-500"> — {aud.note}</span>
                    </div>
                    <span className="text-[11px] text-slate-400">
                      {aud.actor} • {aud.dateTime}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
