import React, { useState } from "react";
import { Globe, PackageCheck, Plus, ShoppingCart } from "lucide-react";

const CHANNELS = ["All", "Amazon", "Flipkart", "Meesho", "Website"];

const INITIAL_ECOM_ORDERS = [
  {
    id: "AMZ-90412",
    channel: "Amazon",
    sku: "VL-RING-04",
    product: "Vilaano Kundan Bridal Set",
    customer: "Priya Sharma (Delhi)",
    amount: 2499,
    status: "Ready to Ship",
  },
  {
    id: "FLK-55108",
    channel: "Flipkart",
    sku: "VL-NECK-11",
    product: "Vilaano Pearl Choker",
    customer: "Neha Verma (Jaipur)",
    amount: 1799,
    status: "Packed",
  },
  {
    id: "MSH-22019",
    channel: "Meesho",
    sku: "VL-EAR-09",
    product: "Vilaano Oxidised Jhumka",
    customer: "Ritu Patel (Ahmedabad)",
    amount: 649,
    status: "Pending Label",
  },
  {
    id: "WEB-10084",
    channel: "Website",
    sku: "VL-BOX-02",
    product: "Vilaano Festive Gift Hamper",
    customer: "Ananya Nair (Mumbai)",
    amount: 3200,
    status: "Shipped",
  },
];

const CHANNEL_BADGE = {
  Amazon: "bg-amber-50 text-amber-800 border-amber-200",
  Flipkart: "bg-blue-50 text-blue-700 border-blue-200",
  Meesho: "bg-pink-50 text-pink-700 border-pink-200",
  Website: "bg-purple-50 text-purple-700 border-purple-200",
};

export default function EcomModule() {
  const [orders, setOrders] = useState(INITIAL_ECOM_ORDERS);
  const [channel, setChannel] = useState("All");

  const filtered =
    channel === "All" ? orders : orders.filter((o) => o.channel === channel);

  const advanceStatus = (id) => {
    const flow = ["Pending Label", "Packed", "Ready to Ship", "Shipped"];
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;
        const idx = flow.indexOf(o.status);
        return { ...o, status: flow[Math.min(flow.length - 1, idx + 1)] };
      }),
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-purple-200 bg-white p-4 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-purple-600" />
            <h2 className="text-lg font-extrabold text-slate-900">Vilaano E-Com</h2>
            <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-bold text-purple-700">
              3 Pending Sync
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Amazon, Flipkart, Meesho & Vilaano Website multi-channel orders
          </p>
        </div>
      </div>

      {/* Channel Summary Cards */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {["Amazon", "Flipkart", "Meesho", "Website"].map((ch) => {
          const count = orders.filter((o) => o.channel === ch).length;
          return (
            <button
              key={ch}
              type="button"
              onClick={() => setChannel(ch)}
              className={`rounded-xl border p-3.5 text-left transition ${
                channel === ch
                  ? "border-purple-500 bg-purple-50/70"
                  : "border-slate-200 bg-white hover:border-purple-200"
              }`}
            >
              <div className="text-xs font-bold text-slate-500">{ch}</div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-lg font-extrabold text-slate-900">{count} Orders</span>
                <ShoppingCart className="h-4 w-4 text-purple-600" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Channel Filter Pills */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-3">
        {CHANNELS.map((ch) => (
          <button
            key={ch}
            type="button"
            onClick={() => setChannel(ch)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              channel === ch
                ? "bg-purple-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {ch}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-2.5">
        {filtered.map((ord) => (
          <div
            key={ord.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-900">{ord.id}</span>
                <span
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                    CHANNEL_BADGE[ord.channel]
                  }`}
                >
                  {ord.channel}
                </span>
                <span className="text-[11px] font-semibold text-slate-400">{ord.sku}</span>
              </div>
              <div className="text-sm font-bold text-slate-900">{ord.product}</div>
              <div className="text-xs text-slate-500">{ord.customer}</div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-sm font-extrabold text-slate-900">
                  ₹{ord.amount.toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] font-semibold text-purple-700">{ord.status}</div>
              </div>
              {ord.status !== "Shipped" ? (
                <button
                  type="button"
                  onClick={() => advanceStatus(ord.id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  <Plus className="h-3.5 w-3.5" /> Next Step
                </button>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-700">
                  <PackageCheck className="h-3.5 w-3.5" /> Shipped
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
