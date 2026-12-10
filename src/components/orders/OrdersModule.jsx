import React, { useEffect, useMemo, useState } from "react";
import { ClipboardList, Plus, Search } from "lucide-react";

const STORAGE_KEY = "vilaano_orders_v1";

const INITIAL_ORDERS = [
  {
    id: "ORD-VL-401",
    client: "Mehta Jewels & Boutique",
    type: "Client Order",
    items: "Bridal Jewellery Boxes (50 pcs)",
    qty: 50,
    amount: 42500,
    status: "In Production",
    dueDate: "2026-12-14",
  },
  {
    id: "ORD-VL-402",
    client: "Kapoor Retail Studio",
    type: "Factory Production",
    items: "Velvet Ring Trays (120 pcs)",
    qty: 120,
    amount: 68000,
    status: "Ready",
    dueDate: "2026-12-12",
  },
  {
    id: "ORD-VL-403",
    client: "Zaveri Craft House",
    type: "Client Order",
    items: "Vilaano Luxury Pouches (200 pcs)",
    qty: 200,
    amount: 34000,
    status: "Pending",
    dueDate: "2026-12-16",
  },
  {
    id: "ORD-VL-404",
    client: "Malhotra Exports",
    type: "Factory Production",
    items: "Custom Rigid Gift Boxes (80 pcs)",
    qty: 80,
    amount: 54400,
    status: "Dispatched",
    dueDate: "2026-12-10",
  },
];

const STATUS_BADGE = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  "In Production": "bg-indigo-50 text-indigo-700 border-indigo-200",
  Ready: "bg-purple-50 text-purple-700 border-purple-200",
  Dispatched: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function OrdersModule() {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    client: "",
    type: "Client Order",
    items: "",
    qty: "",
    amount: "",
    dueDate: "",
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const matchStatus = statusFilter === "All" || o.status === statusFilter;
      const matchQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.client.toLowerCase().includes(q) ||
        o.items.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [orders, search, statusFilter]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.client.trim() || !form.items.trim()) return;
    const newOrder = {
      id: `ORD-VL-${Date.now().toString().slice(-3)}`,
      client: form.client.trim(),
      type: form.type,
      items: form.items.trim(),
      qty: Number(form.qty || 1),
      amount: Number(form.amount || 0),
      status: "Pending",
      dueDate: form.dueDate || "2026-12-18",
    };
    setOrders((prev) => [newOrder, ...prev]);
    setForm({ client: "", type: "Client Order", items: "", qty: "", amount: "", dueDate: "" });
    setShowAdd(false);
  };

  const updateStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-extrabold text-slate-900">Orders</h2>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
              {orders.length} Active
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Client & factory production orders for Vilaano
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> New Order
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order ID, client..."
            className="h-8 w-full rounded-lg border border-slate-200 pl-8 pr-3 text-xs outline-none focus:border-indigo-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold outline-none"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Production">In Production</option>
          <option value="Ready">Ready</option>
          <option value="Dispatched">Dispatched</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Client / Type</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3">Due Date</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((ord) => (
              <tr key={ord.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono font-bold text-indigo-700">{ord.id}</td>
                <td className="px-4 py-3">
                  <div className="font-bold text-slate-900">{ord.client}</div>
                  <div className="text-[11px] text-slate-500">{ord.type}</div>
                </td>
                <td className="px-4 py-3 text-slate-700">{ord.items}</td>
                <td className="px-4 py-3 text-slate-500">{ord.dueDate}</td>
                <td className="px-4 py-3 text-right font-bold text-slate-900">
                  ₹{Number(ord.amount || 0).toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3">
                  <select
                    value={ord.status}
                    onChange={(e) => updateStatus(ord.id, e.target.value)}
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold outline-none ${
                      STATUS_BADGE[ord.status] || STATUS_BADGE.Pending
                    }`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Production">In Production</option>
                    <option value="Ready">Ready</option>
                    <option value="Dispatched">Dispatched</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <form
            onSubmit={handleAdd}
            className="w-full max-w-md space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">New Vilaano Order</h3>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="text-xs font-bold text-slate-400 hover:text-slate-700"
              >
                Close
              </button>
            </div>
            <input
              required
              value={form.client}
              onChange={(e) => setForm({ ...form, client: e.target.value })}
              placeholder="Client / Party Name *"
              className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none"
            />
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs outline-none"
            >
              <option>Client Order</option>
              <option>Factory Production</option>
            </select>
            <input
              required
              value={form.items}
              onChange={(e) => setForm({ ...form, items: e.target.value })}
              placeholder="Items & Quantity Description *"
              className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="number"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                placeholder="Order Amount (₹)"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none"
              />
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="h-9 rounded-lg border border-slate-200 px-2.5 text-xs outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              Save Order
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
