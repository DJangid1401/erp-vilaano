import { LayoutDashboard, Package, Target, Users, Calendar } from "lucide-react";

export const COMPANIES = [
  {
    id: "Vilaano",
    name: "Vilaano",
    altName: "Vilaano Brand",
    short: "VL",
    sector: "Fashion & Jewellery",
    location: "Mumbai",
  },
];

export const WORKSPACES = [
  { id: "Dashboard", title: "Dashboard", desc: "Vilaano executive overview & live KPIs.", icon: LayoutDashboard, tint: "bg-purple-50 text-purple-700" },
  { id: "CRM", title: "CRM", desc: "Leads, follow-ups, pipeline & customer directory.", icon: Target, tint: "bg-rose-50 text-rose-700" },
  { id: "Inventory", title: "Inventory", desc: "Direct customer dispatch (Siona as Vilaano) & hardware.", icon: Package, tint: "bg-amber-50 text-amber-700" },
  { id: "Meetings", title: "Meetings", desc: "Production & Sales (Vilaano) syncs.", icon: Calendar, tint: "bg-indigo-50 text-indigo-700" },
  { id: "Sales", title: "Sales", desc: "Counter billing (disabled for Vilaano).", icon: Users, tint: "bg-slate-100 text-slate-600" },
];

export const COMPANY_BADGE = {
  Vilaano: "bg-purple-50 text-purple-700 border-purple-200",
};

export const COMPANY_SOLID = {
  Vilaano: "bg-purple-600",
};
