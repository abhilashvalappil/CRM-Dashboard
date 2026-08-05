"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Customer } from "../types";
import {
  CustomerFilterState,
  DEFAULT_CUSTOMER_FILTERS,
  countActiveFilters,
} from "../types/filter.types";
import { filterCustomers, getUniqueCompanies } from "../utils/filter-customers";
import {
  parseFiltersFromUrl,
  syncFiltersToUrlParams,
  saveFiltersToLocalStorage,
  loadFiltersFromLocalStorage,
} from "../utils/filter-url";

export interface UseCustomerFiltersOptions {
  initialFilters?: CustomerFilterState;
  searchTerm?: string;
}

export function useCustomerFilters(
  customers: Customer[],
  options: UseCustomerFiltersOptions = {}
) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Initialize filters from URL parameters or localStorage or fallback to defaults
  const [appliedFilters, setAppliedFilters] = useState<CustomerFilterState>(() => {
    if (options.initialFilters) return options.initialFilters;

    const fromUrl = parseFiltersFromUrl(searchParams);
    if (countActiveFilters(fromUrl) > 0) {
      return fromUrl;
    }

    const fromStorage = loadFiltersFromLocalStorage();
    if (fromStorage && countActiveFilters(fromStorage) > 0) {
      return fromStorage;
    }

    return DEFAULT_CUSTOMER_FILTERS;
  });

  const [draftFilters, setDraftFilters] = useState<CustomerFilterState>(appliedFilters);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Synchronize applied filters with URL Search Params and LocalStorage
  const updateUrlAndStorage = useCallback(
    (newFilters: CustomerFilterState) => {
      saveFiltersToLocalStorage(newFilters);
      if (typeof window !== "undefined") {
        const currentSearchTerm = options.searchTerm || searchParams.get("search") || "";
        const updatedParams = syncFiltersToUrlParams(newFilters, currentSearchTerm, searchParams);
        const newUrl = `${pathname}?${updatedParams.toString()}`;
        router.replace(newUrl, { scroll: false });
      }
    },
    [router, pathname, searchParams, options.searchTerm]
  );

  // Sync draft filters when opening the sidebar
  const openSidebar = useCallback(() => {
    setDraftFilters(appliedFilters);
    setIsSidebarOpen(true);
  }, [appliedFilters]);

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  const toggleSidebar = useCallback(() => {
    if (isSidebarOpen) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }, [isSidebarOpen, openSidebar, closeSidebar]);

  // Apply draft filters to applied state and update URL / storage
  const applyFilters = useCallback(() => {
    setAppliedFilters(draftFilters);
    updateUrlAndStorage(draftFilters);
    setIsSidebarOpen(false);
  }, [draftFilters, updateUrlAndStorage]);

  // Clear all filters from both draft and applied states and update URL / storage
  const clearAllFilters = useCallback(() => {
    setAppliedFilters(DEFAULT_CUSTOMER_FILTERS);
    setDraftFilters(DEFAULT_CUSTOMER_FILTERS);
    updateUrlAndStorage(DEFAULT_CUSTOMER_FILTERS);
  }, [updateUrlAndStorage]);

  // Apply a specific saved filter preset to both draft and applied states
  const applyPresetFilters = useCallback(
    (newFilters: CustomerFilterState) => {
      setAppliedFilters(newFilters);
      setDraftFilters(newFilters);
      updateUrlAndStorage(newFilters);
    },
    [updateUrlAndStorage]
  );

  // Remove a specific filter criterion and update URL / storage
  const removeFilterField = useCallback(
    <K extends keyof CustomerFilterState>(
      field: K,
      valToRemove?: string
    ) => {
      const updateField = (prev: CustomerFilterState): CustomerFilterState => {
        if (field === "status") {
          return {
            ...prev,
            status: valToRemove
              ? prev.status.filter((s) => s !== valToRemove)
              : [],
          };
        }
        if (field === "companies") {
          return {
            ...prev,
            companies: valToRemove
              ? prev.companies.filter((c) => c !== valToRemove)
              : [],
          };
        }
        if (field === "dateRange") {
          return { ...prev, dateRange: {} };
        }
        if (field === "phone") {
          return { ...prev, phone: "" };
        }
        if (field === "email") {
          return { ...prev, email: "" };
        }
        return prev;
      };

      setAppliedFilters((prev) => {
        const next = updateField(prev);
        updateUrlAndStorage(next);
        return next;
      });

      setDraftFilters((prev) => updateField(prev));
    },
    [updateUrlAndStorage]
  );

  // Compute filtered customers list
  const filteredCustomers = useMemo(() => {
    return filterCustomers(customers, appliedFilters);
  }, [customers, appliedFilters]);

  // Compute active filter count
  const activeFilterCount = useMemo(() => {
    return countActiveFilters(appliedFilters);
  }, [appliedFilters]);

  // Extract unique available companies for multi-select options
  const availableCompanies = useMemo(() => {
    return getUniqueCompanies(customers);
  }, [customers]);

  return {
    appliedFilters,
    draftFilters,
    setDraftFilters,
    isSidebarOpen,
    openSidebar,
    closeSidebar,
    toggleSidebar,
    applyFilters,
    clearAllFilters,
    applyPresetFilters,
    removeFilterField,
    activeFilterCount,
    filteredCustomers,
    availableCompanies,
  };
}
