import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Globe, Package, Plus, Send, Truck } from "lucide-react";

const ECOM_STORAGE_KEY = "vilaano_ecom_orders_v1";
const ECOM_STOCK_KEY = "vilaano_ecom_stock_v1";
const ORDERS_STORAGE_KEY = "siona_vilaano_orders_v1";

const VILAANO_SKUS = [
  { sku: "PRD-00446", name: "Matte Claw Hair Clip 8cm", price: 18 },
  { sku: "PRD-00447", name: "Banana Hair Clip Glossy", price: 21 },
  { sku: "PRD-00448", name: "Pearl Tic-Tac Clip Pair", price: 11.5 },
];

const INITIAL_STOCK = {
  readyKaam: 2450,
  boppPouches: 12500,
  springPinSets: 18400,
};

const INITIAL_ECOM_ORDERS = [
  {
    id: "AMZ-408-992104",
    channel: "Amazon",
    customer: "Priya Nair (Bengaluru)",
    payment: "Prepaid",
    amount: 2160,
    sku: "PRD-00446",
    product: "Matte Claw Hair Clip 8cm",
    qty: 120,
    courier: "ATS Amazon Shipping",
    awb: "ATS99281741",
    status: "New Order",
  },
  {
    id: "FLP-OD33291044",
    channel: "Flipkart",
    customer: "Sneha Kulkarni (Pune)",
    payment: "COD",
    amount: 1680,
    sku: "PRD-00447",
    product: "Banana Hair Clip Glossy",
    qty: 80,
    courier: "Ekart Logistics",
    awb: "EKT77412098",
    status: "Packed (BOPP)",
  },
  {
    id: "MSH-88120491",
    channel: "Meesho",
    customer: "Anjali Verma (Jaipur)",
    payment: "Prepaid",
    amount: 32200,
    sku: "PRD-00448",
    product: "Pearl Tic-Tac Clip Pair",
    qty: 2800,
    courier: "Delhivery",
    awb: "DLV55109283",
    status: "Stock Shortage -> Production",
    linkedOrder: "ORD-1003",
  },
  {
    id: "VLN-WEB-1042",
    channel: "Vilaano.in",
    customer: "Rhea Kapoor (Mumbai)",
    payment: "Prepaid",
    amount: 720,
    sku: "PRD-00446",
    product: "Matte Claw Hair Clip 8cm",
    qty: 36,
    courier: "BlueDart",
    awb: "BD88219044",
    status: "Manifested / Out",
  },
];

const CHANNEL_BADGE = {
  Amazon: "bg-amber-50 text-amber-800 border-amber-200",
  Flipkart: "bg-blue-50 text-blue-700 border-blue-200",
  Meesho: "bg-pink-50 text-pink-700 border-pink-200",
  "Vilaano.in": "bg-purple-50 text-purple-700 border-purple-200",
};

const STATUS_BADGE = {
  "New Order": "bg-indigo-50 text-indigo-700 border-indigo-200",
  "Packed (BOPP)": "bg-amber-50 text-amber-700 border-amber-200",
  "Stock Shortage -> Production": "bg-rose-50 text-rose-700 border-rose-200",
  "Manifested / Out": "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function EcomModule() {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ECOM_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_ECOM_ORDERS;
    } catch {
      return INITIAL_ECOM_ORDERS;
    }
  });

  const [stock, setStock] = useState(() => {
    try {
      const saved = localStorage.getItem(ECOM_STOCK_KEY);
      return saved ? JSON.parse(saved) : INITIAL_STOCK;
    } catch {
      return INITIAL_STOCK;
    }
  });

  const [channelFilter, setChannelFilter] = useState("All");
  const [form, setForm] = useState({
    channel: "Amazon",
    orderId: "",
    customer: "",
    sku: "PRD-00446",
    qty: 60,
    payment: "Prepaid",
  });
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(ECOM_STORAGE_KEY, JSON.stringify(orders));
      localStorage.setItem(ECOM_STOCK_KEY, JSON.stringify(stock));
    } catch {
      // ignore
    }
  }, [orders, stock]);

  const filtered = useMemo(
    () => (channelFilter === "All" ? orders : orders.filter((o) => o.channel === channelFilter)),
    [orders, channelFilter],
  );

  const handleSyncOrder = (e) => {
    e.preventDefault();
    const skuObj = VILAANO_SKUS.find((s) => s.sku === form.sku) || VILAANO_SKUS[0];
    const qty = Math.max(1, Number(form.qty || 1));
    const prefixMap = {
      Amazon: "AMZ",
      Flipkart: "FLP",
      Meesho: "MSH",
      "Vilaano.in": "VLN-WEB",
    };
    const courierMap = {
      Amazon: "ATS Amazon Shipping",
      Flipkart: "Ekart Logistics",
      Meesho: "Delhivery",
      "Vilaano.in": "Shiprocket / BlueDart",
    };
    const generatedId =
      form.orderId.trim() || `${prefixMap[form.channel]}-${Date.now().toString().slice(-6)}`;
    const isShort = qty > stock.readyKaam;

    const newOrder = {
      id: generatedId,
      channel: form.channel,
      customer: form.customer.trim() || "Walk-in Online Buyer",
      payment: form.payment,
      amount: Math.round(qty * skuObj.price),
      sku: skuObj.sku,
      product: skuObj.name,
      qty,
      courier: courierMap[form.channel],
      awb: `AWB${Date.now().toString().slice(-8)}`,
      status: isShort ? "Stock Shortage -> Production" : "New Order",
    };

    setOrders((prev) => [newOrder, ...prev]);
    setForm((prev) => ({ ...prev, orderId: "", customer: "" }));
    setToast(
      isShort
        ? `Order ${generatedId} flagged for Siona Production (Ready-Kaam short).`
        : `Order ${generatedId} synced to Vilaano E-Com.`,
    );
  };

  const handlePack = (ord) => {
    setStock((prev) => ({
      ...prev,
      readyKaam: Math.max(0, prev.readyKaam - ord.qty),
      boppPouches: Math.max(0, prev.boppPouches - ord.qty),
    }));
    setOrders((prev) =>
      prev.map((o) => (o.id === ord.id ? { ...o, status: "Packed (BOPP)" } : o)),
    );
    setToast(`Packed ${ord.id}: Deducted ${ord.qty} Ready-Kaam & ${ord.qty} BOPP Pouches.`);
  };

  const handleManifest = (ord) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === ord.id ? { ...o, status: "Manifested / Out" } : o)),
    );
    setToast(`Manifested ${ord.id} with ${ord.courier} (${ord.awb}).`);
  };

  const handleSendToSiona = (ord) => {
    try {
      const existing = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || "[]");
      const newProdId = `ORD-${1004 + existing.length}`;
      const nowStr = new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      const prodOrder = {
        id: newProdId,
        brand: "Vilaano",
        customerName: `${ord.channel} (${ord.id})`,
        priority: "High",
        targetDate: new Date().toISOString().slice(0, 10),
        placedBy: "Vilaano E-Com",
        notes: `Auto-sent from E-Com shortage (${ord.customer})`,
        status: "Pending",
        lines: [
          {
            lineId: `${newProdId}-L1`,
            sku: ord.sku,
            name: ord.product,
            orderedQty: ord.qty,
            unit: "Pcs",
            sionaStock: stock.readyKaam,
            lineStatus: "Pending",
            updatedBy: "Vilaano E-Com",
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
                id: `aud-${Date.now()}`,
                status: "Pending",
                note: `Triggered from ${ord.channel} order ${ord.id}`,
                actor: "Vilaano E-Com",
                dateTime: nowStr,
              },
            ],
          },
        ],
      };
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([prodOrder, ...existing]));
      setOrders((prev) =>
        prev.map((o) => (o.id === ord.id ? { ...o, linkedOrder: newProdId } : o)),
      );
      setToast(`Sent ${ord.id} to Siona Production as ${newProdId}.`);
    } catch {
      setToast("Sent to Siona Production.");
    }
  };

  return (
    <div className="space-y-5">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span>Ready - Kaam (Dispatchable)</span>
            <span className="rounded bg-purple-50 px-1.5 py-0.5 text-[10px] text-purple-700">
              Vilaano Godown
            </span>
          </div>
          <div className="mt-1.5 text-xl font-extrabold text-slate-900">
            {stock.readyKaam.toLocaleString("en-IN")} Pcs
          </div>
          <p className="mt-0.5 text-[11px] text-slate-500">Instant dispatch pool for online orders</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span>BOPP Packing Pouches</span>
            <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] text-indigo-700">
              Packing
            </span>
          </div>
          <div className="mt-1.5 text-xl font-extrabold text-slate-900">
            {stock.boppPouches.toLocaleString("en-IN")} Pcs
          </div>
          <p className="mt-0.5 text-[11px] text-slate-500">Auto-deducted when order is packed</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span>Spring & Pin Stock</span>
            <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] text-emerald-700">
              Assembly
            </span>
          </div>
          <div className="mt-1.5 text-xl font-extrabold text-slate-900">
            {stock.springPinSets.toLocaleString("en-IN")} Sets
          </div>
          <p className="mt-0.5 text-[11px] text-slate-500">Ready for new Siona production batches</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span>Active E-Com Orders</span>
            <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] text-amber-700">
              SLA Today
            </span>
          </div>
          <div className="mt-1.5 text-xl font-extrabold text-slate-900">{orders.length}</div>
          <p className="mt-0.5 text-[11px] text-slate-500">
            Amazon • Flipkart • Meesho • Vilaano.in
          </p>
        </div>
      </div>

      {/* Sync / Log Vilaano E-Commerce Order Form */}
      <form
        onSubmit={handleSyncOrder}
        className="rounded-2xl border border-purple-200 bg-white p-5 shadow-xs space-y-3.5"
      >
        <div>
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-purple-600" />
            <h2 className="text-sm font-extrabold text-slate-900">
              Sync / Log Vilaano E-Commerce Order
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Auto-checks Ready-Kaam stock: if available → Pack with BOPP & Manifest; if short → 1-Click Send to Siona Production
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
          <select
            value={form.channel}
            onChange={(e) => setForm({ ...form, channel: e.target.value })}
            className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-bold outline-none"
          >
            <option value="Amazon">Amazon</option>
            <option value="Flipkart">Flipkart</option>
            <option value="Meesho">Meesho</option>
            <option value="Vilaano.in">Vilaano.in (Website)</option>
          </select>

          <input
            value={form.orderId}
            onChange={(e) => setForm({ ...form, orderId: e.target.value })}
            placeholder="Auto or AMZ-..."
            className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
          />

          <input
            value={form.customer}
            onChange={(e) => setForm({ ...form, customer: e.target.value })}
            placeholder="e.g. Kavita Joshi (Delhi)"
            className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
          />

          <select
            value={form.sku}
            onChange={(e) => setForm({ ...form, sku: e.target.value })}
            className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold outline-none"
          >
            {VILAANO_SKUS.map((s) => (
              <option key={s.sku} value={s.sku}>
                {s.sku} — {s.name}
              </option>
            ))}
          </select>

          <div className="flex gap-1.5">
            <input
              type="number"
              min="1"
              value={form.qty}
              onChange={(e) => setForm({ ...form, qty: Number(e.target.value) })}
              className="h-9 w-20 rounded-lg border border-slate-200 px-2.5 text-xs font-bold outline-none"
            />
            <select
              value={form.payment}
              onChange={(e) => setForm({ ...form, payment: e.target.value })}
              className="h-9 flex-1 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold outline-none"
            >
              <option>Prepaid</option>
              <option>COD</option>
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-purple-600 px-3 text-xs font-bold text-white hover:bg-purple-700"
          >
            <Plus className="h-3.5 w-3.5" /> Sync E-Com Order
          </button>
        </div>

        {toast && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
            {toast}
          </div>
        )}
      </form>

      {/* Channel Filter Pills */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-3">
        {["All", "Amazon", "Flipkart", "Meesho", "Vilaano.in"].map((ch) => (
          <button
            key={ch}
            type="button"
            onClick={() => setChannelFilter(ch)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              channelFilter === ch
                ? "bg-purple-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {ch}
          </button>
        ))}
      </div>

      {/* E-Com Fulfillment Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Channel & Order ID</th>
              <th className="px-4 py-3">Customer & Payment</th>
              <th className="px-4 py-3">Hair Clip Item & Qty</th>
              <th className="px-4 py-3">Courier / AWB</th>
              <th className="px-4 py-3">Fulfillment Status</th>
              <th className="px-4 py-3 text-right">Workflow Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((ord) => (
              <tr key={ord.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                      CHANNEL_BADGE[ord.channel] || CHANNEL_BADGE["Vilaano.in"]
                    }`}
                  >
                    {ord.channel}
                  </span>
                  <div className="mt-1 font-mono font-bold text-slate-900">{ord.id}</div>
                </td>
                <td className="px-4 py-3">
                  <div className="font-bold text-slate-900">{ord.customer}</div>
                  <div className="text-[11px] text-slate-500">
                    {ord.payment} • ₹{Number(ord.amount || 0).toLocaleString("en-IN")}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="font-bold text-slate-900">
                    <span className="font-mono text-indigo-700">{ord.sku}</span> • {ord.product}
                  </div>
                  <div className="text-[11px] text-slate-500">Qty: {ord.qty} Pcs</div>
                </td>
                <td className="px-4 py-3">
                  <div className="font-semibold text-slate-800">{ord.courier}</div>
                  <div className="font-mono text-[11px] text-slate-400">{ord.awb}</div>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                      STATUS_BADGE[ord.status] || STATUS_BADGE["New Order"]
                    }`}
                  >
                    {ord.status}
                  </span>
                  {ord.linkedOrder && (
                    <div className="mt-1 text-[10px] font-bold text-indigo-600">
                      Linked: {ord.linkedOrder}
                    </div>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  {ord.status === "New Order" && (
                    <button
                      type="button"
                      onClick={() => handlePack(ord)}
                      className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-indigo-700"
                    >
                      <Package className="h-3.5 w-3.5" /> Pack (Deduct BOPP & Ready)
                    </button>
                  )}
                  {ord.status === "Packed (BOPP)" && (
                    <button
                      type="button"
                      onClick={() => handleManifest(ord)}
                      className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-amber-700"
                    >
                      <Truck className="h-3.5 w-3.5" /> Manifest / Courier Out
                    </button>
                  )}
                  {ord.status === "Stock Shortage -> Production" && (
                    <button
                      type="button"
                      onClick={() => handleSendToSiona(ord)}
                      className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-rose-700"
                    >
                      <Send className="h-3.5 w-3.5" /> Send to Siona Production
                    </button>
                  )}
                  {ord.status === "Manifested / Out" && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Dispatched ✓
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
