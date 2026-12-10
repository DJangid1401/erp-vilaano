import React, { useState } from "react";
import { Plus, Receipt } from "lucide-react";

const VILAANO_SALES_SKUS = [
  { sku: "PRD-00446", name: "Matte Claw Hair Clip 8cm", rate: 14 },
  { sku: "PRD-00447", name: "Banana Hair Clip Glossy", rate: 18 },
  { sku: "PRD-00448", name: "Pearl Tic-Tac Clip Pair", rate: 11.5 },
];

const INITIAL_INVOICES = [
  {
    invoiceNo: "INV-VLN-001",
    customer: "Glamour Accessories, Bandra",
    sku: "PRD-00446",
    itemName: "Matte Claw Hair Clip 8cm",
    qty: 200,
    rate: 14,
    gstPercent: 3,
    total: 2884,
    date: "10 Dec 2026",
  },
];

export default function SalesPage() {
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [customer, setCustomer] = useState("");
  const [sku, setSku] = useState("PRD-00446");
  const [qty, setQty] = useState(100);

  const selectedSku = VILAANO_SALES_SKUS.find((s) => s.sku === sku) || VILAANO_SALES_SKUS[0];
  const subtotal = Number(qty || 0) * selectedSku.rate;
  const gstAmt = Number((subtotal * 0.03).toFixed(2));
  const grandTotal = Number((subtotal + gstAmt).toFixed(2));

  const handleCreateInvoice = (e) => {
    e.preventDefault();
    if (!customer.trim() || Number(qty) <= 0) return;
    const invNo = `INV-VLN-00${invoices.length + 1}`;
    setInvoices((prev) => [
      {
        invoiceNo: invNo,
        customer: customer.trim(),
        sku: selectedSku.sku,
        itemName: selectedSku.name,
        qty: Number(qty),
        rate: selectedSku.rate,
        gstPercent: 3,
        total: grandTotal,
        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      },
      ...prev,
    ]);
    setCustomer("");
  };

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleCreateInvoice}
        className="rounded-2xl border border-purple-200 bg-white p-5 shadow-xs space-y-4"
      >
        <div>
          <h2 className="text-base font-extrabold text-slate-900">
            Retail & B2B Tax Invoice (3% GST Jewellery & Accessories)
          </h2>
          <p className="text-xs text-slate-500">
            Billing Company: <strong>Vilaano</strong> • Auto 3% GST calculation
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
          <input
            required
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            placeholder="Customer / Boutique Name *"
            className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
          />

          <select
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold outline-none"
          >
            {VILAANO_SALES_SKUS.map((s) => (
              <option key={s.sku} value={s.sku}>
                {s.sku} — {s.name} (₹{s.rate})
              </option>
            ))}
          </select>

          <input
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            placeholder="Qty (Pcs)"
            className="h-9 rounded-lg border border-slate-200 px-3 text-xs font-bold outline-none focus:border-purple-500"
          />

          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-purple-600 px-3 text-xs font-bold text-white hover:bg-purple-700"
          >
            <Plus className="h-4 w-4" /> Generate Invoice (₹{grandTotal.toLocaleString("en-IN")})
          </button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3">
          <Receipt className="h-4 w-4 text-purple-600" />
          <h3 className="text-sm font-extrabold text-slate-900">Vilaano Tax Invoices</h3>
        </div>
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Invoice No</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3 text-right">Qty</th>
              <th className="px-4 py-3 text-right">GST</th>
              <th className="px-4 py-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((inv) => (
              <tr key={inv.invoiceNo} className="hover:bg-slate-50/70">
                <td className="px-4 py-3 font-mono font-bold text-purple-700">{inv.invoiceNo}</td>
                <td className="px-4 py-3 font-bold text-slate-900">{inv.customer}</td>
                <td className="px-4 py-3 text-slate-600">
                  {inv.sku} • {inv.itemName}
                </td>
                <td className="px-4 py-3 text-right font-semibold">{inv.qty} Pcs</td>
                <td className="px-4 py-3 text-right text-slate-500">{inv.gstPercent}%</td>
                <td className="px-4 py-3 text-right font-extrabold text-emerald-700">
                  ₹{Number(inv.total).toLocaleString("en-IN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
