import {
  ClipboardList,
  Factory,
  Globe,
  Hammer,
  LayoutDashboard,
  Package,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Target,
} from "lucide-react";

export const COMPANIES = [
  {
    id: "Vilaano",
    name: "Vilaano",
    altName: "Vilaano Brand",
    short: "VL",
    sector: "Fashion & Jewellery",
    location: "Mumbai",
    fy: "FY 2026-27",
  },
];

export const WORKSPACES = [
  {
    id: "Dashboard",
    title: "Dashboard",
    subtitle: "Vilaano executive overview & KPIs",
    icon: LayoutDashboard,
  },
  {
    id: "Order",
    title: "Order",
    subtitle: "Client & factory production orders",
    badge: "4",
    badgeTone: "bg-slate-100 text-slate-700",
    icon: ClipboardList,
  },
  {
    id: "CRM",
    title: "CRM",
    subtitle: "Leads, follow-ups & buyer pipeline",
    icon: Target,
  },
  {
    id: "Ecom",
    title: "Vilaano E-Com",
    subtitle: "Amazon, Flipkart, Meesho & Website",
    badge: "3",
    badgeTone: "bg-purple-100 text-purple-700",
    icon: Globe,
  },
  {
    id: "Purchase",
    title: "Purchase",
    subtitle: "Raw material Q1/Q2/Q3 & 25kg QR",
    icon: ShoppingCart,
  },
  {
    id: "Production",
    title: "Production",
    subtitle: "Floor machines, powder & Vilaano",
    icon: Factory,
  },
  {
    id: "Quality",
    title: "Quality",
    subtitle: "Mandatory QC inspection gate",
    badge: "6",
    badgeTone: "bg-rose-100 text-rose-700",
    icon: ShieldCheck,
  },
  {
    id: "JobWork",
    title: "Job Work",
    subtitle: "Outsourcing issue & return weights",
    icon: Hammer,
  },
  {
    id: "Inventory",
    title: "Inventory",
    subtitle: "Stock ledger & In-Transit",
    badge: "1 Transit",
    badgeTone: "bg-indigo-50 text-indigo-700",
    icon: Package,
  },
  {
    id: "Sales",
    title: "Sales (Retail)",
    subtitle: "Retail POS & B2B tax invoices",
    icon: ShoppingBag,
  },
];

export const COMPANY_BADGE = {
  Vilaano: "bg-purple-50 text-purple-700 border-purple-200",
};

export const COMPANY_SOLID = {
  Vilaano: "bg-purple-600",
};
