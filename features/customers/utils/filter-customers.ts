import { Customer } from "../types";
import { CustomerFilterState } from "../types/filter.types";

/**
 * Filters an array of customers based on the provided CustomerFilterState criteria.
 * Keeps filtering logic pure and separated from UI components.
 */
export function filterCustomers(
  customers: Customer[],
  filters: CustomerFilterState
): Customer[] {
  return customers.filter((customer) => {
    // 1. Status Filter (checkboxes)
    if (filters.status.length > 0) {
      if (!filters.status.includes(customer.status)) {
        return false;
      }
    }

    // 2. Company Filter (multi-select dropdown)
    if (filters.companies.length > 0) {
      if (!filters.companies.includes(customer.company)) {
        return false;
      }
    }

    // 3. Date Range Filter (Last Contact)
    if (filters.dateRange.from || filters.dateRange.to) {
      const contactTime = new Date(customer.lastContact).getTime();
      if (isNaN(contactTime)) {
        return false;
      }

      if (filters.dateRange.from) {
        const fromTime = new Date(filters.dateRange.from).setHours(0, 0, 0, 0);
        if (contactTime < fromTime) {
          return false;
        }
      }

      if (filters.dateRange.to) {
        const toTime = new Date(filters.dateRange.to).setHours(23, 59, 59, 999);
        if (contactTime > toTime) {
          return false;
        }
      }
    }

    // 4. Phone Number Filter (partial match)
    if (filters.phone.trim() !== "") {
      const phoneTerm = filters.phone.trim().toLowerCase();
      const customerPhone = customer.phone.toLowerCase();
      if (!customerPhone.includes(phoneTerm)) {
        return false;
      }
    }

    // 5. Email Filter (partial match)
    if (filters.email.trim() !== "") {
      const emailTerm = filters.email.trim().toLowerCase();
      const customerEmail = customer.email.toLowerCase();
      if (!customerEmail.includes(emailTerm)) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Extracts a unique, sorted list of company names from an array of customers.
 */
export function getUniqueCompanies(customers: Customer[]): string[] {
  const companySet = new Set<string>();
  customers.forEach((c) => {
    if (c.company) companySet.add(c.company);
  });
  return Array.from(companySet).sort((a, b) => a.localeCompare(b));
}
