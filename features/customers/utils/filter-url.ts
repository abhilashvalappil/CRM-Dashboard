import { CustomerFilterState, DEFAULT_CUSTOMER_FILTERS } from "../types/filter.types";
import { CustomerStatus } from "../types";

const STORAGE_KEY = "crm_customer_filters_persist_v1";

/**
 * Parses filter state from URLSearchParams.
 */
export function parseFiltersFromUrl(searchParams: URLSearchParams): CustomerFilterState {
  const statusParam = searchParams.get("status");
  const status = statusParam
    ? (statusParam.split(",") as CustomerStatus[]).filter(
        (s) => s === "active" || s === "inactive"
      )
    : [];

  const companiesParam = searchParams.get("company");
  const companies = companiesParam
    ? companiesParam.split(",").filter(Boolean)
    : [];

  const from = searchParams.get("fromDate") || undefined;
  const to = searchParams.get("toDate") || undefined;

  const phone = searchParams.get("phone") || "";
  const email = searchParams.get("email") || "";

  return {
    status,
    companies,
    dateRange: { from, to },
    phone,
    email,
  };
}

/**
 * Serializes filter state to URLSearchParams.
 */
export function syncFiltersToUrlParams(
  filters: CustomerFilterState,
  searchTerm: string,
  searchParams: URLSearchParams
): URLSearchParams {
  const params = new URLSearchParams(searchParams.toString());

  if (searchTerm.trim()) {
    params.set("search", searchTerm.trim());
  } else {
    params.delete("search");
  }

  if (filters.status.length > 0) {
    params.set("status", filters.status.join(","));
  } else {
    params.delete("status");
  }

  if (filters.companies.length > 0) {
    params.set("company", filters.companies.join(","));
  } else {
    params.delete("company");
  }

  if (filters.dateRange.from) {
    params.set("fromDate", filters.dateRange.from);
  } else {
    params.delete("fromDate");
  }

  if (filters.dateRange.to) {
    params.set("toDate", filters.dateRange.to);
  } else {
    params.delete("toDate");
  }

  if (filters.phone.trim()) {
    params.set("phone", filters.phone.trim());
  } else {
    params.delete("phone");
  }

  if (filters.email.trim()) {
    params.set("email", filters.email.trim());
  } else {
    params.delete("email");
  }

  return params;
}

/**
 * Save filters to LocalStorage for persistence across sessions
 */
export function saveFiltersToLocalStorage(filters: CustomerFilterState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
  } catch (e) {
    console.error("Failed to save filters to localStorage", e);
  }
}

/**
 * Load filters from LocalStorage if available
 */
export function loadFiltersFromLocalStorage(): CustomerFilterState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CustomerFilterState;
  } catch (e) {
    console.error("Failed to load filters from localStorage", e);
    return null;
  }
}
