import React, { useEffect, useMemo, useState } from "react";
import {
  CalendarClock,
  CheckCircle2,
  Filter,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  Plus,
  Search,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";

const STORAGE_KEY = "vilaano_crm_leads_v1";

const STAGES = ["New", "Contacted", "Qualified", "Proposal Sent", "Won", "Lost"];

const STAGE_STYLES = {
  New: "bg-slate-100 text-slate-700 border-slate-200",
  Contacted: "bg-blue-50 text-blue-700 border-blue-200",
  Qualified: "bg-indigo-50 text-indigo-700 border-indigo-200",
  "Proposal Sent": "bg-amber-50 text-amber-700 border-amber-200",
  Won: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Lost: "bg-rose-50 text-rose-700 border-rose-200",
};

const INITIAL_LEADS = [
  {
    id: "vl-101",
    name: "Aarti Mehta",
    company: "Mehta Jewels & Boutique",
    phone: "+91 98204 11223",
    email: "aarti@mehtajewels.in",
    city: "Mumbai",
    category: "Bridal Jewellery",
    source: "Instagram",
    stage: "Qualified",
    value: 85000,
    followUpDate: "2026-12-11",
    notes: "Interested in 50-pc festive packaging & custom Vilaano boxes.",
    followUpDone: false,
  },
  {
    id: "vl-102",
    name: "Rohan Kapoor",
    company: "Kapoor Retail Studio",
    phone: "+91 98190 44556",
    email: "rohan@kapoorstudio.com",
    city: "Surat",
    category: "Fashion Packaging",
    source: "B2B Referral",
    stage: "Proposal Sent",
    value: 142000,
    followUpDate: "2026-12-10",
    notes: "Direct dispatch quote sent via Siona (as Vilaano) -> Client.",
    followUpDone: false,
  },
  {
    id: "vl-103",
    name: "Sneha Deshmukh",
    company: "Zaveri Craft House",
    phone: "+91 97650 88991",
    email: "sneha@zavericraft.in",
    city: "Pune",
    category: "Velvet Pouches & Trays",
    source: "Walk-in (Goregaon)",
    stage: "Won",
    value: 64000,
    followUpDate: "2026-12-15",
    notes: "Repeat VIP buyer. Monthly reorder cycle.",
    followUpDone: true,
  },
  {
    id: "vl-104",
    name: "Karan Malhotra",
    company: "Malhotra Exports",
    phone: "+91 98211 77330",
    email: "karan@malhotraexports.com",
    city: "Mumbai",
    category: "Luxury Gift Boxes",
    source: "WhatsApp",
    stage: "New",
    value: 95000,
    followUpDate: "2026-12-12",
    notes: "Requested Vilaano catalog & sample kit.",
    followUpDone: false,
  },
];

const EMPTY_FORM = {
  name: "",
  company: "",
  phone: "",
  email: "",
  city: "Mumbai",
  category: "Fashion & Jewellery",
  source: "Instagram",
  stage: "New",
  value: "",
  followUpDate: "",
  notes: "",
};

export default function CrmModule() {
  const [leads, setLeads] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_LEADS;
    } catch {
      return INITIAL_LEADS;
    }
  });

  const [crmTab, setCrmTab] = useState("pipeline");
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // ignore storage errors
    }
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesStage = stageFilter === "All" || lead.stage === stageFilter;
      const matchesQuery =
        !q ||
        lead.name.toLowerCase().includes(q) ||
        lead.company.toLowerCase().includes(q) ||
        lead.city.toLowerCase().includes(q) ||
        lead.category.toLowerCase().includes(q);
      return matchesStage && matchesQuery;
    });
  }, [leads, search, stageFilter]);

  const stats = useMemo(() => {
    const totalPipeline = leads
      .filter((l) => l.stage !== "Lost")
      .reduce((sum, l) => sum + Number(l.value || 0), 0);
    const wonValue = leads
      .filter((l) => l.stage === "Won")
      .reduce((sum, l) => sum + Number(l.value || 0), 0);
    const pendingFollowUps = leads.filter((l) => !l.followUpDone && l.stage !== "Lost").length;
    return {
      totalLeads: leads.length,
      totalPipeline,
      wonValue,
      pendingFollowUps,
    };
  }, [leads]);

  const handleAddLead = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const newLead = {
      id: `vl-${Date.now().toString().slice(-5)}`,
      name: form.name.trim(),
      company: form.company.trim() || "Direct Retail Client",
      phone: form.phone.trim(),
      email: form.email.trim(),
      city: form.city.trim() || "Mumbai",
      category: form.category.trim() || "Fashion & Jewellery",
      source: form.source,
      stage: form.stage,
      value: Number(form.value || 0),
      followUpDate: form.followUpDate,
      notes: form.notes.trim(),
      followUpDone: form.stage === "Won",
    };
    setLeads((prev) => [newLead, ...prev]);
    setForm(EMPTY_FORM);
    setShowModal(false);
  };

  const updateStage = (id, stage) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, stage } : l)));
  };

  const toggleFollowUp = (id) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, followUpDone: !l.followUpDone } : l)),
    );
  };

  const deleteLead = (id) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  return (
    <div className="space-y-5">
      {/* CRM Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-purple-200 bg-white p-4 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-extrabold text-slate-900">Vilaano CRM Addon</h2>
            <span className="rounded-full border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-[11px] font-bold text-purple-700">
              Fashion & Jewellery
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Manage retail & B2B leads, follow-ups, and Vilaano customer relationships.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-purple-700"
        >
          <UserPlus className="h-4 w-4" />
          Add New Lead
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="text-[11px] font-semibold text-slate-500">Total Leads</div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-xl font-extrabold text-slate-900">{stats.totalLeads}</span>
            <Users className="h-4 w-4 text-purple-600" />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="text-[11px] font-semibold text-slate-500">Active Pipeline</div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-xl font-extrabold text-slate-900">
              ₹{stats.totalPipeline.toLocaleString("en-IN")}
            </span>
            <IndianRupee className="h-4 w-4 text-indigo-600" />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="text-[11px] font-semibold text-slate-500">Won Revenue</div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-xl font-extrabold text-emerald-700">
              ₹{stats.wonValue.toLocaleString("en-IN")}
            </span>
            <Sparkles className="h-4 w-4 text-emerald-600" />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="text-[11px] font-semibold text-slate-500">Pending Follow-ups</div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-xl font-extrabold text-amber-600">{stats.pendingFollowUps}</span>
            <CalendarClock className="h-4 w-4 text-amber-600" />
          </div>
        </div>
      </div>

      {/* Sub-navigation + Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
        <div className="flex items-center gap-1.5">
          {[
            { id: "pipeline", label: "Leads Pipeline" },
            { id: "followups", label: "Follow-ups" },
            { id: "customers", label: "Won Customers" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCrmTab(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                crmTab === tab.id
                  ? "bg-purple-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search lead, city, category..."
              className="h-8 rounded-lg border border-slate-200 pl-8 pr-3 text-xs outline-none focus:border-purple-500"
            />
          </div>
          {crmTab === "pipeline" && (
            <div className="flex items-center gap-1">
              <Filter className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={stageFilter}
                onChange={(e) => setStageFilter(e.target.value)}
                className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold outline-none focus:border-purple-500"
              >
                <option value="All">All Stages</option>
                {STAGES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Tab Content */}
      {crmTab === "pipeline" && (
        <div className="grid gap-3 md:grid-cols-2">
          {filteredLeads.map((lead) => (
            <div
              key={lead.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-purple-300"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">{lead.name}</h3>
                    <p className="text-xs font-medium text-slate-500">{lead.company}</p>
                  </div>
                  <select
                    value={lead.stage}
                    onChange={(e) => updateStage(lead.id, e.target.value)}
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold outline-none ${
                      STAGE_STYLES[lead.stage] || STAGE_STYLES.New
                    }`}
                  >
                    {STAGES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                  {lead.phone && (
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3 w-3 text-purple-600" /> {lead.phone}
                    </span>
                  )}
                  {lead.email && (
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3 w-3 text-purple-600" /> {lead.email}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-purple-600" /> {lead.city}
                  </span>
                </div>

                {lead.notes && (
                  <p className="rounded-lg bg-slate-50 p-2 text-xs text-slate-600">{lead.notes}</p>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-purple-700">
                    ₹{Number(lead.value || 0).toLocaleString("en-IN")}
                  </span>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                    {lead.source}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {lead.followUpDate && (
                    <span className="text-[11px] text-slate-500">Next: {lead.followUpDate}</span>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteLead(lead.id)}
                    title="Delete lead"
                    className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {filteredLeads.length === 0 && (
            <div className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-xs text-slate-500">
              No leads match your current filter.
            </div>
          )}
        </div>
      )}

      {crmTab === "followups" && (
        <div className="space-y-2.5">
          {leads
            .filter((l) => l.stage !== "Lost")
            .map((lead) => (
              <div
                key={lead.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleFollowUp(lead.id)}
                    className={`rounded-full p-1 transition ${
                      lead.followUpDone
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-400 hover:text-purple-600"
                    }`}
                  >
                    <CheckCircle2 className="h-5 w-5" />
                  </button>
                  <div>
                    <div
                      className={`text-sm font-bold ${
                        lead.followUpDone ? "text-slate-400 line-through" : "text-slate-900"
                      }`}
                    >
                      {lead.name} — {lead.company}
                    </div>
                    <div className="text-xs text-slate-500">
                      {lead.category} • {lead.phone || "No phone"} • Follow-up:{" "}
                      <span className="font-semibold text-purple-700">
                        {lead.followUpDate || "Not scheduled"}
                      </span>
                    </div>
                  </div>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                    STAGE_STYLES[lead.stage] || STAGE_STYLES.New
                  }`}
                >
                  {lead.stage}
                </span>
              </div>
            ))}
        </div>
      )}

      {crmTab === "customers" && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3 text-right">Order Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leads
                .filter((l) => l.stage === "Won")
                .map((cust) => (
                  <tr key={cust.id} className="hover:bg-purple-50/40">
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-900">{cust.name}</div>
                      <div className="text-[11px] text-slate-500">{cust.company}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{cust.city}</td>
                    <td className="px-4 py-3 text-slate-600">{cust.category}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-purple-50 px-2 py-0.5 text-[11px] font-semibold text-purple-700">
                        {cust.source}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-extrabold text-emerald-700">
                      ₹{Number(cust.value || 0).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Lead Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <form
            onSubmit={handleAddLead}
            className="w-full max-w-md space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">New Vilaano CRM Lead</h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-xs font-bold text-slate-400 hover:text-slate-700"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Contact Name *"
                className="col-span-2 h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <input
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Boutique / Company"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Phone Number"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <input
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="City"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <input
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="Category (e.g. Bridal Jewellery)"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <input
                type="number"
                value={form.value}
                onChange={(e) => setForm({ ...form, value: e.target.value })}
                placeholder="Est. Value (₹)"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <select
                value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
                className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs outline-none focus:border-purple-500"
              >
                <option>Instagram</option>
                <option>WhatsApp</option>
                <option>Walk-in (Goregaon)</option>
                <option>B2B Referral</option>
                <option>Website</option>
              </select>
              <input
                type="date"
                value={form.followUpDate}
                onChange={(e) => setForm({ ...form, followUpDate: e.target.value })}
                className="h-9 rounded-lg border border-slate-200 px-2.5 text-xs outline-none focus:border-purple-500"
              />
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Notes / requirement..."
                className="col-span-2 rounded-lg border border-slate-200 p-2.5 text-xs outline-none focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-purple-600 py-2 text-xs font-bold text-white hover:bg-purple-700"
            >
              <Plus className="h-4 w-4" /> Save Lead to Vilaano CRM
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
