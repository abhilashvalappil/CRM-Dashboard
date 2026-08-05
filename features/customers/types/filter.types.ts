import { CustomerStatus } from "./index";

export interface DateRangeFilter {
  from?: string; // ISO date string YYYY-MM-DD
  to?: string;   // ISO date string YYYY-MM-DD
}

export interface CustomerFilterState {
  status: CustomerStatus[];
  companies: string[];
  dateRange: DateRangeFilter;
  phone: string;
  email: string;
}

export const DEFAULT_CUSTOMER_FILTERS: CustomerFilterState = {
  status: [],
  companies: [],
  dateRange: {},
  phone: "",
  email: "",
};

/**
 * Computes the number of active filter categories in the current state.
 */
export function countActiveFilters(filters: CustomerFilterState): number {
  let count = 0;
  if (filters.status.length > 0) count++;
  if (filters.companies.length > 0) count++;
  if (filters.dateRange.from || filters.dateRange.to) count++;
  if (filters.phone.trim() !== "") count++;
  if (filters.email.trim() !== "") count++;
  return count;
}
