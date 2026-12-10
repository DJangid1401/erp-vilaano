/**
 * Vilaano Company, Theme, Sidebar & Branch Configuration
 * Extracted from erp-siona
 */

export const VILAANO_COMPANY = {
  id: "Vilaano",
  name: "Vilaano",
  altName: "Vilaano Brand",
  short: "VL",
  sector: "Fashion & Jewellery",
  location: "Mumbai",
  branch: "Goregaon (Sudhi Impex & Vilaano)",
};

export const VILAANO_THEME = {
  badge: "bg-purple-50 text-purple-700 border-purple-200",
  solid: "bg-purple-600",
  soft: "bg-purple-50",
  text: "text-purple-700",
  border: "border-purple-200",
};

export const VILAANO_DASHBOARD_OPS = {
  orders: "138 Retail Orders",
  stockOwner: "Siona Plasto (Shared Inventory)",
  dispatchFlow: "Siona (as Vilaano) → Client",
};

export const VILAANO_MEETING_DEPARTMENTS = [
  "PRODUCTION (VILAANO / SWATI SPARKLES)",
  "SALES (VILAANO)",
  "Vilaano",
];

export function isSalesHiddenForCompany(selectedCompany, workspaceId) {
  return ["Siona Plasto", "Vilaano"].includes(selectedCompany) && workspaceId === "Sales";
}
