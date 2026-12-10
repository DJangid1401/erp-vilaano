import React, { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock,
  Edit3,
  FileBadge2,
  Filter,
  History,
  ImagePlus,
  IndianRupee,
  Mail,
  MapPin,
  Package,
  Phone,
  Plus,
  Search,
  Sparkles,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  X,
} from "lucide-react";

const STORAGE_KEY = "vilaano_crm_leads_v1";
const OPERATOR_KEY = "vilaano_crm_operator_v1";

const STAGES = ["New", "Contacted", "Qualified", "Proposal Sent", "Won", "Lost"];

const STAGE_STYLES = {
  New: "bg-slate-100 text-slate-700 border-slate-200",
  Contacted: "bg-blue-50 text-blue-700 border-blue-200",
  Qualified: "bg-indigo-50 text-indigo-700 border-indigo-200",
  "Proposal Sent": "bg-amber-50 text-amber-700 border-amber-200",
  Won: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Lost: "bg-rose-50 text-rose-700 border-rose-200",
};

function formatDateTime(date = new Date()) {
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

function makeHistoryEntry(action, updatedBy, details = "") {
  const now = new Date();
  return {
    id: `hist-${now.getTime()}-${Math.random().toString(36).slice(2, 6)}`,
    action,
    details,
    updatedBy: String(updatedBy || "Deepak Jangid").trim() || "Deepak Jangid",
    dateTime: formatDateTime(now),
    iso: now.toISOString(),
  };
}

const INITIAL_LEADS = [
  {
    id: "vl-101",
    name: "Aarti Mehta",
    company: "Mehta Jewels & Boutique",
    phone: "+91 98204 11223",
    email: "aarti@mehtajewels.in",
    gst: "27AABCM1234F1Z5",
    address: "Shop 14, Zaveri Bazaar Lane, Kalbadevi",
    location: "Mumbai, Maharashtra",
    imageData: "",
    sampleRequest: true,
    sampleDetails: "Bridal Jewellery Box Sample Kit (3 pcs)",
    category: "Bridal Jewellery",
    source: "Instagram",
    stage: "Qualified",
    value: 85000,
    followUpDate: "2026-12-11",
    notes: "Interested in 50-pc festive packaging & custom Vilaano boxes.",
    followUpDone: false,
    history: [
      {
        id: "hist-init-101",
        action: "Customer Created",
        details: "Initial lead added with Sample Request",
        updatedBy: "Deepak Jangid",
        dateTime: "10 Dec 2026, 10:15:00 AM",
        iso: "2026-12-10T04:45:00.000Z",
      },
    ],
  },
  {
    id: "vl-102",
    name: "Rohan Kapoor",
    company: "Kapoor Retail Studio",
    phone: "+91 98190 44556",
    email: "rohan@kapoorstudio.com",
    gst: "24AABCK5678G1Z2",
    address: "Plot 22, Ring Road Textile Market",
    location: "Surat, Gujarat",
    imageData: "",
    sampleRequest: false,
    sampleDetails: "",
    category: "Fashion Packaging",
    source: "B2B Referral",
    stage: "Proposal Sent",
    value: 142000,
    followUpDate: "2026-12-10",
    notes: "Direct dispatch quote sent via Siona (as Vilaano) -> Client.",
    followUpDone: false,
    history: [
      {
        id: "hist-init-102",
        action: "Customer Created",
        details: "Proposal sent for Siona (as Vilaano) direct dispatch",
        updatedBy: "Deepak Jangid",
        dateTime: "10 Dec 2026, 11:30:00 AM",
        iso: "2026-12-10T06:00:00.000Z",
      },
    ],
  },
  {
    id: "vl-103",
    name: "Sneha Deshmukh",
    company: "Zaveri Craft House",
    phone: "+91 97650 88991",
    email: "sneha@zavericraft.in",
    gst: "27AABCZ9988H1Z9",
    address: "MG Road, Camp Area",
    location: "Pune, Maharashtra",
    imageData: "",
    sampleRequest: true,
    sampleDetails: "Velvet Pouch Swatch Card",
    category: "Velvet Pouches & Trays",
    source: "Walk-in (Goregaon)",
    stage: "Won",
    value: 64000,
    followUpDate: "2026-12-15",
    notes: "Repeat VIP buyer. Monthly reorder cycle.",
    followUpDone: true,
    history: [
      {
        id: "hist-init-103",
        action: "Customer Created",
        details: "Walk-in Goregaon buyer converted to Won",
        updatedBy: "Deepak Jangid",
        dateTime: "09 Dec 2026, 04:20:00 PM",
        iso: "2026-12-09T10:50:00.000Z",
      },
    ],
  },
];

function computeReminderInfo(followUpType, followUpDate, nowMs = Date.now()) {
  if (!followUpDate) return null;
  const raw = followUpDate.includes("T") ? followUpDate : `${followUpDate}T10:00`;
  const targetMs = new Date(raw).getTime();
  if (Number.isNaN(targetMs)) return null;
  const hoursBefore = followUpType === "Meeting" ? 24 : 3;
  const remindAtMs = targetMs - hoursBefore * 60 * 60 * 1000;
  return {
    hoursBefore,
    targetMs,
    remindAtMs,
    isDue: nowMs >= remindAtMs,
    remindLabel: formatDateTime(new Date(remindAtMs)),
  };
}

function captureGpsLocation() {
  return new Promise((resolve) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      resolve({ ok: false, error: "Geolocation not supported" });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        const accuracy = Math.round(pos.coords.accuracy || 0);
        resolve({
          ok: true,
          data: {
            lat,
            lng,
            accuracy,
            label: `${lat}, ${lng}`,
            mapsUrl: `https://maps.google.com/?q=${lat},${lng}`,
            capturedAt: formatDateTime(new Date()),
          },
        });
      },
      (err) => {
        resolve({ ok: false, error: err?.message || "Location permission denied" });
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 },
    );
  });
}

const EMPTY_FOLLOWUP_FORM = {
  leadId: "",
  followUpType: "Call",
  sampleRequest: false,
  sampleDetails: "",
  stage: "New",
  value: "",
  source: "Instagram",
  followUpDate: "",
  followUpImageData: "",
  notes: "",
};
const EMPTY_FORM = {
  name: "",
  company: "",
  phone: "",
  email: "",
  gst: "",
  address: "",
  location: "Mumbai",
  imageData: "",
};

export default function CrmModule() {
  const [leads, setLeads] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return INITIAL_LEADS;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed)
        ? parsed.map((item) => ({
            ...item,
            gst: item.gst || "",
            address: item.address || "",
            location: item.location || item.city || "Mumbai",
            imageData: item.imageData || "",
            sampleRequest: Boolean(item.sampleRequest),
            sampleDetails: item.sampleDetails || "",
            followUpType: item.followUpType || "Call",
            followUpImageData: item.followUpImageData || "",
            history: Array.isArray(item.history) ? item.history : [],
          }))
        : INITIAL_LEADS;
    } catch {
      return INITIAL_LEADS;
    }
  });

  const [operatorName, setOperatorName] = useState(() => {
    try {
      return localStorage.getItem(OPERATOR_KEY) || "Deepak Jangid";
    } catch {
      return "Deepak Jangid";
    }
  });

  const [crmTab, setCrmTab] = useState("pipeline");
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    gst: "",
    address: "",
    location: "Mumbai",
    imageData: "",
  });
  const [showFollowUpModal, setShowFollowUpModal] = useState(false);
  const [followUpSampleOnly, setFollowUpSampleOnly] = useState(false);
  const [followUpForm, setFollowUpForm] = useState(EMPTY_FOLLOWUP_FORM);
  const [gpsState, setGpsState] = useState({ status: "idle", data: null, error: "" });
  const [historyLeadId, setHistoryLeadId] = useState(null);
  const [followUpDetailLeadId, setFollowUpDetailLeadId] = useState(null);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [notifPermission, setNotifPermission] = useState(() =>
    typeof Notification !== "undefined" ? Notification.permission : "unsupported",
  );
  const [notifiedIds, setNotifiedIds] = useState({});

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // ignore storage quota errors
    }
  }, [leads]);

  useEffect(() => {
    try {
      localStorage.setItem(OPERATOR_KEY, operatorName);
    } catch {
      // ignore
    }
  }, [operatorName]);

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesStage = stageFilter === "All" || lead.stage === stageFilter;
      const matchesQuery =
        !q ||
        lead.name.toLowerCase().includes(q) ||
        (lead.company || "").toLowerCase().includes(q) ||
        (lead.phone || "").toLowerCase().includes(q) ||
        (lead.gst || "").toLowerCase().includes(q) ||
        (lead.location || "").toLowerCase().includes(q) ||
        (lead.category || "").toLowerCase().includes(q);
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
    const sampleRequests = leads.filter((l) => l.sampleRequest).length;
    const pendingFollowUps = leads.filter((l) => !l.followUpDone && l.stage !== "Lost").length;
    return {
      totalLeads: leads.length,
      totalPipeline,
      wonValue,
      sampleRequests,
      pendingFollowUps,
    };
  }, [leads]);

  const activeHistoryLead = useMemo(
    () => leads.find((l) => l.id === historyLeadId) || null,
    [leads, historyLeadId],
  );

  const activeFollowUpDetailLead = useMemo(
    () => leads.find((l) => l.id === followUpDetailLeadId) || null,
    [leads, followUpDetailLeadId],
  );

  const dueReminders = useMemo(() => {
    return leads
      .filter((l) => !l.followUpDone && l.stage !== "Lost" && l.followUpDate)
      .map((l) => {
        const info = computeReminderInfo(l.followUpType || "Call", l.followUpDate, nowMs);
        return info?.isDue ? { lead: l, info } : null;
      })
      .filter(Boolean);
  }, [leads, nowMs]);

  useEffect(() => {
    if (notifPermission !== "granted" || dueReminders.length === 0) return;
    dueReminders.forEach(({ lead, info }) => {
      const key = `${lead.id}-${lead.followUpDate}-${lead.followUpType || "Call"}`;
      if (notifiedIds[key]) return;
      try {
        new Notification(`Vilaano ${lead.followUpType || "Call"} Reminder`, {
          body: `${lead.name} (${lead.company}) — ${info.hoursBefore}h advance alert (${lead.followUpDate.replace("T", " ")})`,
        });
      } catch {
        // ignore notification errors
      }
      setNotifiedIds((prev) => ({ ...prev, [key]: true }));
    });
  }, [dueReminders, notifPermission, notifiedIds]);

  const requestBrowserNotifications = async () => {
    if (typeof Notification === "undefined") return;
    const res = await Notification.requestPermission();
    setNotifPermission(res);
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const openEditModal = (lead) => {
    setEditingId(lead.id);
    setForm({
      name: lead.name || "",
      company: lead.company || "",
      phone: lead.phone || "",
      email: lead.email || "",
      gst: lead.gst || "",
      address: lead.address || "",
      location: lead.location || "",
      imageData: lead.imageData || "",
    });
    setShowModal(true);
  };

  const triggerGpsCapture = async () => {
    setGpsState({ status: "capturing", data: null, error: "" });
    const res = await captureGpsLocation();
    if (res.ok) {
      setGpsState({ status: "captured", data: res.data, error: "" });
      return res.data;
    }
    setGpsState({ status: "error", data: null, error: res.error });
    return null;
  };

  const openFollowUpModal = (lead = null) => {
    const target = lead || leads[0] || null;
    setFollowUpForm({
      leadId: target?.id || "",
      followUpType: target?.followUpType || "Call",
      sampleRequest: Boolean(target?.sampleRequest),
      sampleDetails: target?.sampleDetails || "",
      stage: target?.stage || "New",
      value: target?.value ?? "",
      source: target?.source || "Instagram",
      followUpDate: target?.followUpDate || "",
      followUpImageData: target?.followUpImageData || "",
      notes: target?.notes || "",
    });
    setShowFollowUpModal(true);
    triggerGpsCapture();
  };

  const handleFollowUpImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFollowUpForm((prev) => ({ ...prev, followUpImageData: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveFollowUp = async (e) => {
    e.preventDefault();
    if (!followUpForm.leadId) return;

    let capturedLoc = gpsState.data;
    if (!capturedLoc) {
      capturedLoc = await triggerGpsCapture();
    }

    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== followUpForm.leadId) return lead;
        const changes = [];
        if ((lead.followUpType || "Call") !== followUpForm.followUpType) {
          changes.push(`Type: ${followUpForm.followUpType}`);
        }
        if (Boolean(lead.sampleRequest) !== Boolean(followUpForm.sampleRequest)) {
          changes.push(`Sample Request: ${followUpForm.sampleRequest ? "Yes" : "No"}`);
        }
        if (lead.stage !== followUpForm.stage) {
          changes.push(`Stage: ${lead.stage} → ${followUpForm.stage}`);
        }
        if (Number(lead.value || 0) !== Number(followUpForm.value || 0)) {
          changes.push(`Value: ₹${Number(followUpForm.value || 0).toLocaleString("en-IN")}`);
        }
        if ((lead.followUpDate || "") !== (followUpForm.followUpDate || "")) {
          changes.push(`Follow-up: ${followUpForm.followUpDate.replace("T", " ") || "Cleared"}`);
        }
        if ((lead.followUpImageData || "") !== (followUpForm.followUpImageData || "")) {
          changes.push("Follow-up Image updated");
        }
        if ((lead.notes || "") !== followUpForm.notes.trim()) {
          changes.push("Notes updated");
        }
        if (capturedLoc) {
          changes.push(`GPS: ${capturedLoc.label}`);
        }

        const entry = makeHistoryEntry(
          "Follow-up Logged",
          operatorName,
          changes.length ? changes.join(" • ") : "Follow-up details updated",
        );

        return {
          ...lead,
          followUpType: followUpForm.followUpType,
          sampleRequest: Boolean(followUpForm.sampleRequest),
          sampleDetails: followUpForm.sampleRequest ? followUpForm.sampleDetails.trim() : "",
          stage: followUpForm.stage,
          value: Number(followUpForm.value || 0),
          source: followUpForm.source,
          followUpDate: followUpForm.followUpDate,
          followUpImageData: followUpForm.followUpImageData,
          followUpLocation: capturedLoc || lead.followUpLocation || null,
          notes: followUpForm.notes.trim(),
          history: [entry, ...(lead.history || [])],
        };
      }),
    );

    setShowFollowUpModal(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, imageData: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCustomer = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const cleanGst = form.gst.trim().toUpperCase();

    if (editingId) {
      setLeads((prev) =>
        prev.map((lead) => {
          if (lead.id !== editingId) return lead;
          const changedFields = [];
          if (lead.name !== form.name.trim()) changedFields.push("Name");
          if (lead.phone !== form.phone.trim()) changedFields.push("Mobile");
          if (lead.email !== form.email.trim()) changedFields.push("Email");
          if ((lead.gst || "") !== cleanGst) changedFields.push("GST");
          if ((lead.address || "") !== form.address.trim()) changedFields.push("Address");
          if ((lead.location || "") !== form.location.trim()) changedFields.push("Location");
          if ((lead.imageData || "") !== (form.imageData || "")) changedFields.push("Image");

          const entry = makeHistoryEntry(
            "Customer Updated",
            operatorName,
            changedFields.length ? `Updated: ${changedFields.join(", ")}` : "Details saved",
          );

          return {
            ...lead,
            name: form.name.trim(),
            company: form.company.trim() || "Direct Retail Client",
            phone: form.phone.trim(),
            email: form.email.trim(),
            gst: cleanGst,
            address: form.address.trim(),
            location: form.location.trim() || "Mumbai",
            imageData: form.imageData,
            history: [entry, ...(lead.history || [])],
          };
        }),
      );
    } else {
      const entry = makeHistoryEntry(
        "Customer Created",
        operatorName,
        `Added customer (${form.location.trim() || "Mumbai"})`,
      );

      const newLead = {
        id: `vl-${Date.now().toString().slice(-5)}`,
        name: form.name.trim(),
        company: form.company.trim() || "Direct Retail Client",
        phone: form.phone.trim(),
        email: form.email.trim(),
        gst: cleanGst,
        address: form.address.trim(),
        location: form.location.trim() || "Mumbai",
        imageData: form.imageData,
        sampleRequest: false,
        sampleDetails: "",
        category: "Fashion & Jewellery",
        source: "Direct",
        stage: "New",
        value: 0,
        followUpDate: "",
        notes: "",
        followUpDone: false,
        history: [entry],
      };
      setLeads((prev) => [newLead, ...prev]);
    }

    setForm(EMPTY_FORM);
    setEditingId(null);
    setShowModal(false);
  };

  const updateStage = (id, nextStage) => {
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== id || l.stage === nextStage) return l;
        const entry = makeHistoryEntry(
          "Stage Changed",
          operatorName,
          `${l.stage} → ${nextStage}`,
        );
        return { ...l, stage: nextStage, history: [entry, ...(l.history || [])] };
      }),
    );
  };

  const toggleFollowUp = (id) => {
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        const nextDone = !l.followUpDone;
        const entry = makeHistoryEntry(
          "Follow-up Updated",
          operatorName,
          nextDone ? "Marked follow-up as Done" : "Reopened follow-up",
        );
        return { ...l, followUpDone: nextDone, history: [entry, ...(l.history || [])] };
      }),
    );
  };

  const deleteLead = (id) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  return (
    <div className="space-y-5">
      {/* CRM Action Bar */}
      <div className="flex flex-wrap items-center justify-end gap-2">
        {notifPermission === "default" && (
          <button
            type="button"
            onClick={requestBrowserNotifications}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100"
          >
            <Bell className="h-3.5 w-3.5" /> Enable Reminder Alerts
          </button>
        )}
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-purple-700"
        >
          <UserPlus className="h-4 w-4" />
          Add Customer
        </button>
      </div>

      {/* Active Follow-up Reminder Notifications */}
      {dueReminders.length > 0 && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900">
            <Bell className="h-4 w-4 text-amber-600" />
            <span>
              Upcoming Follow-up Reminders ({dueReminders.length})
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {dueReminders.map(({ lead, info }) => (
              <button
                key={lead.id}
                type="button"
                onClick={() => openFollowUpModal(lead)}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs hover:border-purple-400"
              >
                <span className="rounded bg-purple-100 px-1.5 py-0.5 text-[10px] font-bold text-purple-700">
                  {lead.followUpType || "Call"} ({info.hoursBefore}h alert)
                </span>
                <span className="font-bold">{lead.name}</span>
                <span className="text-[11px] text-slate-500">
                  {lead.followUpDate.replace("T", " ")}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="text-[11px] font-semibold text-slate-500">Stored Customers</div>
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
          <div className="text-[11px] font-semibold text-slate-500">Sample Requests</div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-xl font-extrabold text-purple-700">{stats.sampleRequests}</span>
            <Package className="h-4 w-4 text-purple-600" />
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
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: "pipeline", label: "Customers & Pipeline" },
            { id: "followups", label: "Follow-ups & Samples" },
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
              placeholder="Search name, GST, mobile, location..."
              className="h-8 w-56 rounded-lg border border-slate-200 pl-8 pr-3 text-xs outline-none focus:border-purple-500"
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

      {/* Pipeline / Stored Customers */}
      {crmTab === "pipeline" && (
        <div className="grid gap-3 md:grid-cols-2">
          {filteredLeads.map((lead) => {
            const latestLog = lead.history?.[0];
            return (
              <div
                key={lead.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-purple-300"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      {lead.imageData ? (
                        <img
                          src={lead.imageData}
                          alt={lead.name}
                          className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 object-cover"
                        />
                      ) : (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-sm font-extrabold text-purple-700">
                          {lead.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <h3 className="text-sm font-extrabold text-slate-900">{lead.name}</h3>
                        <p className="text-xs font-medium text-slate-500">{lead.company}</p>
                      </div>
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

                  {/* Contact, GST, Address & Location */}
                  <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-600 sm:grid-cols-2">
                    {lead.phone && (
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-purple-600" /> {lead.phone}
                      </span>
                    )}
                    {lead.email && (
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <Mail className="h-3.5 w-3.5 shrink-0 text-purple-600" /> {lead.email}
                      </span>
                    )}
                    {lead.gst && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                        <FileBadge2 className="h-3.5 w-3.5 shrink-0 text-indigo-600" /> GST: {lead.gst}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-purple-600" /> {lead.location}
                    </span>
                  </div>

                  {lead.address && (
                    <div className="flex items-start gap-1.5 text-xs text-slate-500">
                      <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>{lead.address}</span>
                    </div>
                  )}

                  {lead.sampleRequest && (
                    <div className="flex items-center gap-2 rounded-lg border border-purple-200 bg-purple-50 px-2.5 py-1.5 text-xs font-semibold text-purple-800">
                      <Package className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        Sample Request: {lead.sampleDetails || "Requested"}
                      </span>
                    </div>
                  )}

                  {lead.notes && (
                    <p className="rounded-lg bg-slate-50 p-2 text-xs text-slate-600">{lead.notes}</p>
                  )}

                  {latestLog && (
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                      <Clock className="h-3 w-3 shrink-0" />
                      <span className="truncate">
                        Last: <strong>{latestLog.updatedBy}</strong> • {latestLog.dateTime}
                      </span>
                    </div>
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
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openFollowUpModal(lead)}
                      title="Log Follow-up"
                      className="inline-flex items-center gap-1 rounded-md bg-purple-50 px-2 py-1 text-[11px] font-bold text-purple-700 hover:bg-purple-100"
                    >
                      <CalendarClock className="h-3 w-3" /> Follow-up
                    </button>
                    <button
                      type="button"
                      onClick={() => setHistoryLeadId(lead.id)}
                      title="Lifetime History"
                      className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                      <History className="h-3 w-3" /> History ({lead.history?.length || 0})
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(lead)}
                      title="Edit Customer"
                      className="rounded p-1 text-slate-500 hover:bg-purple-50 hover:text-purple-700"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteLead(lead.id)}
                      title="Delete customer"
                      className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Follow-ups Tab */}
      {crmTab === "followups" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-purple-200 bg-white p-3.5">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Follow-ups & Sample Requests</h3>
              <p className="text-[11px] text-slate-500">
                Sample requests, stage updates, estimated value, source, follow-up date & notes
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setFollowUpSampleOnly(false)}
                  className={`rounded-md px-2.5 py-1 transition ${
                    !followUpSampleOnly ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600"
                  }`}
                >
                  All Follow-ups
                </button>
                <button
                  type="button"
                  onClick={() => setFollowUpSampleOnly(true)}
                  className={`rounded-md px-2.5 py-1 transition ${
                    followUpSampleOnly ? "bg-purple-600 text-white shadow-2xs" : "text-slate-600"
                  }`}
                >
                  Sample Requests ({stats.sampleRequests})
                </button>
              </div>
              <button
                type="button"
                onClick={() => openFollowUpModal()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-purple-700"
              >
                <Plus className="h-3.5 w-3.5" /> Add Follow-up
              </button>
            </div>
          </div>

          {leads
            .filter((l) => l.stage !== "Lost" && (!followUpSampleOnly || l.sampleRequest))
            .map((lead) => {
              const rem = computeReminderInfo(lead.followUpType || "Call", lead.followUpDate, nowMs);
              return (
              <div
                key={lead.id}
                onClick={() => setFollowUpDetailLeadId(lead.id)}
                className="flex cursor-pointer flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-purple-300"
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFollowUp(lead.id);
                    }}
                    className={`rounded-full p-1 transition ${
                      lead.followUpDone
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-400 hover:text-purple-600"
                    }`}
                  >
                    <CheckCircle2 className="h-5 w-5" />
                  </button>
                  {lead.followUpImageData && (
                    <img
                      src={lead.followUpImageData}
                      alt="Follow-up"
                      className="h-10 w-10 shrink-0 rounded-lg border border-slate-200 object-cover"
                    />
                  )}
                  <div>
                    <div
                      className={`text-sm font-bold ${
                        lead.followUpDone ? "text-slate-400 line-through" : "text-slate-900"
                      }`}
                    >
                      {lead.name} — {lead.company}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                      <span>{lead.location} • {lead.phone || "No phone"}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                        {lead.followUpType || "Call"}
                      </span>
                      <span className="font-semibold text-purple-700">
                        {lead.followUpDate ? lead.followUpDate.replace("T", " ") : "Not scheduled"}
                      </span>
                      {rem && !lead.followUpDone && (
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            rem.isDue
                              ? "bg-amber-100 text-amber-800"
                              : "bg-indigo-50 text-indigo-700"
                          }`}
                        >
                          {rem.isDue ? `Reminder Due (${rem.hoursBefore}h alert)` : `Alert ${rem.hoursBefore}h before`}
                        </span>
                      )}
                      {lead.sampleRequest && (
                        <span className="rounded bg-purple-50 px-1.5 py-0.5 text-[10px] font-bold text-purple-700">
                          Sample: {lead.sampleDetails || "Yes"}
                        </span>
                      )}
                      {lead.followUpLocation && (
                        <a
                          href={lead.followUpLocation.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 hover:underline"
                        >
                          <MapPin className="h-3 w-3" /> {lead.followUpLocation.label}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                      STAGE_STYLES[lead.stage] || STAGE_STYLES.New
                    }`}
                  >
                    {lead.stage}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openFollowUpModal(lead);
                    }}
                    className="rounded-lg border border-purple-200 bg-purple-50 px-2.5 py-1 text-[11px] font-bold text-purple-700 hover:bg-purple-100"
                  >
                    Update Follow-up
                  </button>
                </div>
              </div>
              );
            })}
        </div>
      )}

      {/* Won Customers Directory */}
      {crmTab === "customers" && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Mobile / Email</th>
                <th className="px-4 py-3">GST</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Sample</th>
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
                    <td className="px-4 py-3 text-slate-600">
                      <div>{cust.phone}</div>
                      <div className="text-[11px] text-slate-400">{cust.email}</div>
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-slate-700">
                      {cust.gst || "—"}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{cust.location}</td>
                    <td className="px-4 py-3">
                      {cust.sampleRequest ? (
                        <span className="rounded-full bg-purple-50 px-2 py-0.5 text-[11px] font-semibold text-purple-700">
                          Yes
                        </span>
                      ) : (
                        "No"
                      )}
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

      {/* Add / Edit Customer Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <form
            onSubmit={handleSaveCustomer}
            className="my-8 w-full max-w-lg space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-base font-extrabold text-slate-900">
                {editingId ? "Update Customer Details" : "Add New Customer"}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Customer Name *"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <input
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Boutique / Company Name"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Mobile Number"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email Address"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <input
                value={form.gst}
                onChange={(e) => setForm({ ...form, gst: e.target.value.toUpperCase() })}
                placeholder="GST Number (e.g. 27AABCM1234F1Z5)"
                className="h-9 rounded-lg border border-slate-200 px-3 font-mono text-xs uppercase outline-none focus:border-purple-500"
              />
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Location (City / Area)"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <textarea
                rows={2}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Full Address"
                className="sm:col-span-2 rounded-lg border border-slate-200 p-2.5 text-xs outline-none focus:border-purple-500"
              />

              {/* Image Upload */}
              <div className="sm:col-span-2 flex items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3">
                <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-700 hover:text-purple-700">
                  <ImagePlus className="h-4 w-4 text-purple-600" />
                  <span>{form.imageData ? "Change Customer / Shop Image" : "Upload Image"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                {form.imageData && (
                  <div className="flex items-center gap-2">
                    <img
                      src={form.imageData}
                      alt="Preview"
                      className="h-10 w-10 rounded-lg border border-slate-200 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, imageData: "" })}
                      className="text-[11px] font-bold text-rose-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-purple-600" />
                {gpsState.status === "capturing" && "Capturing live GPS location..."}
                {gpsState.status === "captured" && gpsState.data && (
                  <span>
                    Location captured: <strong>{gpsState.data.label}</strong> (±{gpsState.data.accuracy}m)
                  </span>
                )}
                {gpsState.status === "error" && (
                  <span className="text-amber-700">GPS: {gpsState.error}</span>
                )}
                {gpsState.status === "idle" && "GPS will capture on save"}
              </span>
              <button
                type="button"
                onClick={triggerGpsCapture}
                className="font-bold text-purple-700 hover:underline"
              >
                Refresh GPS
              </button>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
              <span>
                Logging history as: <strong>{operatorName || "Deepak Jangid"}</strong>
              </span>
              <span>Auto Date & Time</span>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-purple-600 py-2.5 text-xs font-bold text-white hover:bg-purple-700"
            >
              <Plus className="h-4 w-4" />
              {editingId ? "Update Customer & Log History" : "Save Customer to Vilaano CRM"}
            </button>
          </form>
        </div>
      )}

      {/* Dedicated Follow-up Modal */}
      {showFollowUpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <form
            onSubmit={handleSaveFollowUp}
            className="my-8 w-full max-w-lg space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-base font-extrabold text-slate-900">Log / Update Follow-up</h3>
              <button
                type="button"
                onClick={() => setShowFollowUpModal(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] font-bold text-slate-600">
                  Select Customer *
                </label>
                <select
                  required
                  value={followUpForm.leadId}
                  onChange={(e) => {
                    const selected = leads.find((l) => l.id === e.target.value);
                    setFollowUpForm({
                      leadId: e.target.value,
                      followUpType: selected?.followUpType || "Call",
                      sampleRequest: Boolean(selected?.sampleRequest),
                      sampleDetails: selected?.sampleDetails || "",
                      stage: selected?.stage || "New",
                      value: selected?.value ?? "",
                      source: selected?.source || "Instagram",
                      followUpDate: selected?.followUpDate || "",
                      followUpImageData: selected?.followUpImageData || "",
                      notes: selected?.notes || "",
                    });
                  }}
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold outline-none"
                >
                  {leads.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} ({l.company})
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 space-y-2 rounded-xl border border-purple-200 bg-purple-50/50 p-3">
                <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-purple-900">
                  <input
                    type="checkbox"
                    checked={followUpForm.sampleRequest}
                    onChange={(e) =>
                      setFollowUpForm({ ...followUpForm, sampleRequest: e.target.checked })
                    }
                    className="h-4 w-4 rounded accent-purple-600"
                  />
                  <span>Sample Request Required</span>
                </label>
                {followUpForm.sampleRequest && (
                  <input
                    value={followUpForm.sampleDetails}
                    onChange={(e) =>
                      setFollowUpForm({ ...followUpForm, sampleDetails: e.target.value })
                    }
                    placeholder="Sample items / kit details..."
                    className="h-8 w-full rounded-lg border border-purple-200 bg-white px-3 text-xs outline-none focus:border-purple-500"
                  />
                )}
              </div>

              <select
                value={followUpForm.stage}
                onChange={(e) => setFollowUpForm({ ...followUpForm, stage: e.target.value })}
                className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold outline-none"
              >
                {STAGES.map((s) => (
                  <option key={s} value={s}>
                    Stage: {s}
                  </option>
                ))}
              </select>
              <input
                type="number"
                value={followUpForm.value}
                onChange={(e) => setFollowUpForm({ ...followUpForm, value: e.target.value })}
                placeholder="Est. Value (₹)"
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-purple-500"
              />
              <select
                value={followUpForm.source}
                onChange={(e) => setFollowUpForm({ ...followUpForm, source: e.target.value })}
                className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs outline-none"
              >
                <option>Instagram</option>
                <option>WhatsApp</option>
                <option>Walk-in (Goregaon)</option>
                <option>B2B Referral</option>
                <option>Website</option>
              </select>
              <select
                value={followUpForm.followUpType}
                onChange={(e) =>
                  setFollowUpForm({ ...followUpForm, followUpType: e.target.value })
                }
                className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-bold outline-none"
              >
                <option value="Call">Call (Reminder 3h before)</option>
                <option value="Meeting">Meeting (Reminder 24h before)</option>
              </select>
              <input
                type="datetime-local"
                value={followUpForm.followUpDate}
                onChange={(e) =>
                  setFollowUpForm({ ...followUpForm, followUpDate: e.target.value })
                }
                className="h-9 rounded-lg border border-slate-200 px-2.5 text-xs outline-none"
              />

              {(() => {
                const remPreview = computeReminderInfo(
                  followUpForm.followUpType,
                  followUpForm.followUpDate,
                );
                if (!remPreview) return null;
                return (
                  <div className="sm:col-span-2 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-900">
                    <Bell className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                    <span>
                      Auto Notification ({remPreview.hoursBefore}h before {followUpForm.followUpType}):{" "}
                      <strong>{remPreview.remindLabel}</strong>
                    </span>
                  </div>
                );
              })()}

              {/* Follow-up Image Upload */}
              <div className="sm:col-span-2 flex items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3">
                <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-700 hover:text-purple-700">
                  <ImagePlus className="h-4 w-4 text-purple-600" />
                  <span>
                    {followUpForm.followUpImageData ? "Change Follow-up Image" : "Upload Follow-up Image"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFollowUpImageUpload}
                    className="hidden"
                  />
                </label>
                {followUpForm.followUpImageData && (
                  <div className="flex items-center gap-2">
                    <img
                      src={followUpForm.followUpImageData}
                      alt="Follow-up Preview"
                      className="h-10 w-10 rounded-lg border border-slate-200 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setFollowUpForm({ ...followUpForm, followUpImageData: "" })}
                      className="text-[11px] font-bold text-rose-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              <textarea
                rows={2}
                value={followUpForm.notes}
                onChange={(e) => setFollowUpForm({ ...followUpForm, notes: e.target.value })}
                placeholder="Notes / requirement..."
                className="sm:col-span-2 rounded-lg border border-slate-200 p-2.5 text-xs outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-purple-600" />
                {gpsState.status === "capturing" && "Capturing live GPS location..."}
                {gpsState.status === "captured" && gpsState.data && (
                  <span>
                    Location captured: <strong>{gpsState.data.label}</strong> (±{gpsState.data.accuracy}m)
                  </span>
                )}
                {gpsState.status === "error" && (
                  <span className="text-amber-700">GPS: {gpsState.error}</span>
                )}
                {gpsState.status === "idle" && "GPS will capture on save"}
              </span>
              <button
                type="button"
                onClick={triggerGpsCapture}
                className="font-bold text-purple-700 hover:underline"
              >
                Refresh GPS
              </button>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
              <span>
                Logging history as: <strong>{operatorName || "Deepak Jangid"}</strong>
              </span>
              <span>Auto Date & Time</span>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-purple-600 py-2.5 text-xs font-bold text-white hover:bg-purple-700"
            >
              <CalendarClock className="h-4 w-4" /> Save Follow-up & Log History
            </button>
          </form>
        </div>
      )}

      {/* Follow-up Update Details Modal */}
      {activeFollowUpDetailLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-8 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-extrabold text-slate-900">
                    {activeFollowUpDetailLead.name}
                  </h3>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                      STAGE_STYLES[activeFollowUpDetailLead.stage] || STAGE_STYLES.New
                    }`}
                  >
                    {activeFollowUpDetailLead.stage}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {activeFollowUpDetailLead.company} • {activeFollowUpDetailLead.phone || "No phone"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFollowUpDetailLeadId(null)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Current Follow-up Snapshot */}
            <div className="grid grid-cols-2 gap-2 rounded-xl border border-purple-200 bg-purple-50/40 p-3 text-xs">
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">Type & Time</span>
                <div className="font-bold text-slate-900">
                  {activeFollowUpDetailLead.followUpType || "Call"} •{" "}
                  {activeFollowUpDetailLead.followUpDate
                    ? activeFollowUpDetailLead.followUpDate.replace("T", " ")
                    : "Not scheduled"}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">Est. Value & Source</span>
                <div className="font-bold text-purple-700">
                  ₹{Number(activeFollowUpDetailLead.value || 0).toLocaleString("en-IN")} •{" "}
                  {activeFollowUpDetailLead.source}
                </div>
              </div>
              <div className="col-span-2">
                <span className="text-[10px] font-bold uppercase text-slate-400">Sample Request</span>
                <div className="font-semibold text-slate-800">
                  {activeFollowUpDetailLead.sampleRequest
                    ? activeFollowUpDetailLead.sampleDetails || "Requested"
                    : "No"}
                </div>
              </div>
              {activeFollowUpDetailLead.notes && (
                <div className="col-span-2">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Notes</span>
                  <div className="text-slate-700">{activeFollowUpDetailLead.notes}</div>
                </div>
              )}
              {activeFollowUpDetailLead.followUpLocation && (
                <div className="col-span-2">
                  <span className="text-[10px] font-bold uppercase text-slate-400">
                    Captured GPS Location
                  </span>
                  <div>
                    <a
                      href={activeFollowUpDetailLead.followUpLocation.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:underline"
                    >
                      <MapPin className="h-3.5 w-3.5" />{" "}
                      {activeFollowUpDetailLead.followUpLocation.label} (Open in Maps)
                    </a>
                  </div>
                </div>
              )}
              {activeFollowUpDetailLead.followUpImageData && (
                <div className="col-span-2">
                  <span className="text-[10px] font-bold uppercase text-slate-400">
                    Follow-up Image
                  </span>
                  <img
                    src={activeFollowUpDetailLead.followUpImageData}
                    alt="Follow-up"
                    className="mt-1 max-h-40 rounded-lg border border-slate-200 object-contain"
                  />
                </div>
              )}
            </div>

            {/* What Was Updated Logs */}
            <div className="space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                What Was Updated ({activeFollowUpDetailLead.history?.length || 0})
              </div>
              <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                {(activeFollowUpDetailLead.history || []).map((log) => (
                  <div
                    key={log.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-indigo-700">{log.action}</span>
                      <span className="text-[10px] font-semibold text-slate-500">
                        {log.dateTime}
                      </span>
                    </div>
                    {log.details && <p className="text-slate-700">{log.details}</p>}
                    <div className="text-[11px] font-semibold text-purple-700">
                      Updated by: {log.updatedBy}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => {
                  const target = activeFollowUpDetailLead;
                  setFollowUpDetailLeadId(null);
                  openFollowUpModal(target);
                }}
                className="rounded-lg bg-purple-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-purple-700"
              >
                Update Follow-up
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lifetime History Modal */}
      {activeHistoryLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Lifetime History — {activeHistoryLead.name}
                </h3>
                <p className="text-[11px] text-slate-500">
                  {activeHistoryLead.company} • {activeHistoryLead.history?.length || 0} log entries
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHistoryLeadId(null)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 space-y-2.5 overflow-y-auto pr-1">
              {(activeHistoryLead.history || []).map((log) => (
                <div
                  key={log.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-indigo-700">{log.action}</span>
                    <span className="text-[10px] font-semibold text-slate-500">
                      {log.dateTime}
                    </span>
                  </div>
                  {log.details && <p className="text-slate-700">{log.details}</p>}
                  <div className="text-[11px] font-semibold text-purple-700">
                    Updated by: {log.updatedBy}
                  </div>
                </div>
              ))}
              {(!activeHistoryLead.history || activeHistoryLead.history.length === 0) && (
                <p className="py-6 text-center text-xs text-slate-400">No history recorded yet.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
