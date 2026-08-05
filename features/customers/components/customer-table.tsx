"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Customer, CustomerStatus } from "../types";
import {
  Mail,
  Phone,
  Search,
  X,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  Eye,
  Pencil,
  Trash2,
  UserPlus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce";
import { useSort, SortConfig } from "@/hooks/use-sort";
import { usePagination } from "@/hooks/use-pagination";
import { useCustomerFilters } from "../hooks/use-customer-filters";
import { useCustomerDetails } from "../hooks/use-customer-details";
import { useCustomerCrud } from "../hooks/use-customer-crud";
import { useSavedFilters } from "../hooks/use-saved-filters";
import { SavedFilterPreset } from "../types/saved-filter.types";

import { FilterBar } from "./filter-bar";
import { FilterSidebar } from "./filter-sidebar";
import { CustomerDetailsDialog } from "./customer-details-dialog";
import { CustomerFormDialog } from "./customer-form-dialog";
import { CustomerDeleteDialog } from "./customer-delete-dialog";
import { SaveFilterDialog } from "./save-filter-dialog";

import { mockCustomers } from "../data/mock-customers";
export { mockCustomers };

export type CustomerSortKey = "name" | "company" | "status" | "lastContact";

interface CustomerTableProps {
  /**
   * Optional custom data array. Defaults to mockCustomers if omitted.
   */
  data?: Customer[];
  /**
   * Callback fired when clicking a row action
   */
  onCustomerSelect?: (customer: Customer) => void;
  /**
   * External trigger callback to register Add Customer action
   */
  onRegisterAddTrigger?: (triggerFn: () => void) => void;
  /**
   * Optional initial search term
   */
  initialSearch?: string;
  /**
   * Optional initial sort key
   */
  initialSortKey?: CustomerSortKey;
  /**
   * Optional initial page size (10, 25, 50)
   */
  initialPageSize?: number;
}

/**
 * StatusBadge Component
 * Renders color-coded status badge for Active / Inactive states.
 */
function StatusBadge({ status }: { status: CustomerStatus }) {
  const isActive = status === "active";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border transition-colors",
        isActive
          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/20"
          : "bg-slate-500/15 text-slate-700 dark:text-slate-400 border-slate-500/20"
      )}
    >
      <span
        className={cn(
          "mr-1.5 h-1.5 w-1.5 rounded-full",
          isActive ? "bg-emerald-500" : "bg-slate-400"
        )}
      />
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}

/**
 * SortableHeader Helper Component
 * Renders header cell button with active sort direction indicator.
 */
interface SortableHeaderProps {
  label: string;
  sortKey: CustomerSortKey;
  currentSort: SortConfig<CustomerSortKey>;
  onSort: (key: CustomerSortKey) => void;
}

function SortableHeader({
  label,
  sortKey,
  currentSort,
  onSort,
}: SortableHeaderProps) {
  const isActive = currentSort.key === sortKey;
  const isAsc = currentSort.order === "asc";

  return (
    <th scope="col" className="px-6 py-3.5 select-none">
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          "group inline-flex items-center gap-1.5 font-semibold text-xs uppercase tracking-wider transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded px-1 -mx-1 py-0.5",
          isActive ? "text-foreground" : "text-muted-foreground"
        )}
        aria-label={`Sort by ${label} ${isActive ? (isAsc ? "descending" : "ascending") : "ascending"}`}
      >
        <span>{label}</span>
        <span className="inline-flex items-center">
          {isActive ? (
            isAsc ? (
              <ArrowUp className="h-3.5 w-3.5 text-primary shrink-0" />
            ) : (
              <ArrowDown className="h-3.5 w-3.5 text-primary shrink-0" />
            )
          ) : (
            <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors shrink-0" />
          )}
        </span>
      </button>
    </th>
  );
}

/**
 * CustomerTable Component
 * Displays customer data with URL-persistent debounced search bar, advanced multi-criteria filters, column sorting, client-side pagination, and full Customer CRUD modals.
 */
export function CustomerTable({
  data = mockCustomers,
  onCustomerSelect,
  onRegisterAddTrigger,
  initialSearch = "",
  initialSortKey,
  initialPageSize = 10,
}: CustomerTableProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // 0. Customer CRUD Hook Integration
  const {
    customers,
    isFormOpen,
    editingCustomer,
    isSubmitting,
    openAddDialog,
    openEditDialog,
    closeFormDialog,
    handleSubmitForm,
    isDeleteOpen,
    deletingCustomer,
    openDeleteDialog,
    closeDeleteDialog,
    handleConfirmDelete,
  } = useCustomerCrud(data);

  // Register external Add Customer trigger if callback is provided
  useEffect(() => {
    if (onRegisterAddTrigger) {
      onRegisterAddTrigger(openAddDialog);
    }
  }, [onRegisterAddTrigger, openAddDialog]);

  // Customer Details Modal Hook Integration
  const {
    selectedCustomer,
    isOpen: isDetailsOpen,
    openCustomerDetails,
    closeCustomerDetails,
  } = useCustomerDetails();

  const handleRowClick = (customer: Customer) => {
    openCustomerDetails(customer);
    onCustomerSelect?.(customer);
  };

  // Initialize search term from URL query parameter if available
  const [searchTerm, setSearchTerm] = useState(
    () => searchParams.get("search") || initialSearch
  );
  const debouncedSearch = useDebounce(searchTerm, 300);

  // Synchronize debounced search term with URL parameters
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const currentParam = params.get("search") || "";
    if (debouncedSearch.trim() !== currentParam) {
      if (debouncedSearch.trim()) {
        params.set("search", debouncedSearch.trim());
      } else {
        params.delete("search");
      }
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }
  }, [debouncedSearch, router, pathname, searchParams]);

  // 1. Debounced Search Filter
  const searchedCustomers = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    if (!term) return customers;

    return customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(term) ||
        customer.email.toLowerCase().includes(term) ||
        customer.company.toLowerCase().includes(term)
    );
  }, [customers, debouncedSearch]);

  // 2. Advanced Filters Hook Integration with search term context
  const {
    appliedFilters,
    draftFilters,
    setDraftFilters,
    isSidebarOpen,
    openSidebar,
    closeSidebar,
    applyFilters,
    clearAllFilters,
    applyPresetFilters,
    removeFilterField,
    activeFilterCount,
    filteredCustomers,
    availableCompanies,
  } = useCustomerFilters(searchedCustomers, { searchTerm: debouncedSearch });

  // 2b. Saved Filters Hook & Modal Integration
  const { savedPresets, savePreset, deletePreset } = useSavedFilters();
  const [isSaveFilterDialogOpen, setIsSaveFilterDialogOpen] = useState(false);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);

  const handleSavePreset = (name: string) => {
    const newPreset = savePreset(name, appliedFilters);
    if (newPreset) {
      setActivePresetId(newPreset.id);
    }
  };

  const handleSelectPreset = (preset: SavedFilterPreset) => {
    applyPresetFilters(preset.filters);
    setActivePresetId(preset.id);
  };

  const handleDeletePreset = (id: string) => {
    deletePreset(id);
    if (activePresetId === id) {
      setActivePresetId(null);
    }
  };

  const handleClearAllWithPresetReset = () => {
    clearAllFilters();
    setActivePresetId(null);
  };

  // 3. Apply sorting using separated useSort hook logic
  const {
    sortedItems,
    sortConfig,
    requestSort,
  } = useSort<Customer, CustomerSortKey>(filteredCustomers, {
    initialKey: initialSortKey,
    accessors: {
      lastContact: (customer) => new Date(customer.lastContact).getTime(),
    },
  });

  // 4. Apply pagination using separated usePagination hook logic
  const {
    currentPage,
    pageSize,
    pageSizeOptions,
    totalItems,
    totalPages,
    startIndex,
    endIndex,
    paginatedItems: displayedCustomers,
    setPageSize,
    goToNextPage,
    goToPreviousPage,
    canPreviousPage,
    canNextPage,
  } = usePagination<Customer>(sortedItems, {
    initialPageSize,
    pageSizeOptions: [10, 25, 50],
  });

  // Helper to extract initials for avatar placeholder
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      {/* Debounced Search & Advanced Filter Controls Header */}
      <div className="flex flex-col gap-4 p-4 border-b border-border bg-card">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, email, or company..."
                className="w-full rounded-lg border border-input bg-background pl-9 pr-8 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Active Filters Visual Count Indicator Badge */}
            {activeFilterCount > 0 && (
              <div className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 border border-primary/20 px-2.5 py-1 text-xs font-semibold text-primary">
                <Filter className="h-3.5 w-3.5" />
                <span>{activeFilterCount} Active Filter{activeFilterCount > 1 ? "s" : ""}</span>
              </div>
            )}
          </div>

          {/* Add Customer Action & Result Count Info */}
          <div className="flex items-center gap-3 self-end sm:self-center">
            <button
              type="button"
              onClick={openAddDialog}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shadow-xs"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Add Customer</span>
            </button>

            <div className="text-xs text-muted-foreground flex items-center gap-2">
              <span>
                Found <strong className="font-semibold text-foreground">{totalItems}</strong> matching customer{totalItems !== 1 ? "s" : ""}
              </span>
              {(debouncedSearch || activeFilterCount > 0) && (
                <span className="text-[11px] font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">
                  Filtered
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Filter Bar with Active Chips and Trigger */}
        <FilterBar
          appliedFilters={appliedFilters}
          activeFilterCount={activeFilterCount}
          onOpenSidebar={openSidebar}
          onClearAll={handleClearAllWithPresetReset}
          onRemoveField={removeFilterField}
          savedPresets={savedPresets}
          onSelectPreset={handleSelectPreset}
          onDeletePreset={handleDeletePreset}
          onOpenSaveDialog={() => setIsSaveFilterDialogOpen(true)}
          activePresetId={activePresetId}
        />
      </div>

      {/* Filter Sidebar Drawer */}
      <FilterSidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
        draftFilters={draftFilters}
        onDraftFiltersChange={setDraftFilters}
        onApply={applyFilters}
        onClear={handleClearAllWithPresetReset}
        availableCompanies={availableCompanies}
        savedPresets={savedPresets}
        onSelectPreset={handleSelectPreset}
        onDeletePreset={handleDeletePreset}
        onOpenSaveDialog={() => setIsSaveFilterDialogOpen(true)}
        activePresetId={activePresetId}
      />

      {/* Save Custom Filter Preset Modal */}
      <SaveFilterDialog
        isOpen={isSaveFilterDialogOpen}
        onClose={() => setIsSaveFilterDialogOpen(false)}
        onSave={handleSavePreset}
        filters={appliedFilters}
      />

      {/* Customer Details Reusable Modal */}
      <CustomerDetailsDialog
        customer={selectedCustomer}
        isOpen={isDetailsOpen}
        onClose={closeCustomerDetails}
      />

      {/* Customer Add / Edit Reusable Form Dialog */}
      <CustomerFormDialog
        isOpen={isFormOpen}
        onClose={closeFormDialog}
        onSubmit={handleSubmitForm}
        initialData={editingCustomer}
        isSubmitting={isSubmitting}
      />

      {/* Customer Delete Reusable Confirmation Dialog */}
      <CustomerDeleteDialog
        isOpen={isDeleteOpen}
        onClose={closeDeleteDialog}
        onConfirm={handleConfirmDelete}
        customer={deletingCustomer}
      />

      {/* Scrollable Responsive Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-foreground">
          {/* Table Header */}
          <thead className="bg-muted/50 text-xs uppercase font-semibold text-muted-foreground border-b border-border">
            <tr>
              <SortableHeader
                label="Name"
                sortKey="name"
                currentSort={sortConfig}
                onSort={requestSort}
              />
              <th scope="col" className="px-6 py-3.5">
                Email
              </th>
              <th scope="col" className="px-6 py-3.5">
                Phone
              </th>
              <SortableHeader
                label="Company"
                sortKey="company"
                currentSort={sortConfig}
                onSort={requestSort}
              />
              <SortableHeader
                label="Status"
                sortKey="status"
                currentSort={sortConfig}
                onSort={requestSort}
              />
              <SortableHeader
                label="Last Contact Date"
                sortKey="lastContact"
                currentSort={sortConfig}
                onSort={requestSort}
              />
              <th scope="col" className="px-6 py-3.5 text-right">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-border/60">
            {displayedCustomers.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Search className="h-8 w-8 text-muted-foreground/40" />
                    <p className="font-medium text-sm text-foreground">No customers found</p>
                    <p className="text-xs text-muted-foreground">
                      No records matched your search and filter criteria.
                    </p>
                    {(debouncedSearch || activeFilterCount > 0) && (
                      <button
                        onClick={() => {
                          setSearchTerm("");
                          clearAllFilters();
                        }}
                        className="mt-2 text-xs font-semibold text-primary hover:underline"
                      >
                        Reset search and filters
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              displayedCustomers.map((customer) => (
                <tr
                  key={customer.id}
                  onClick={() => handleRowClick(customer)}
                  className="group hover:bg-muted/30 transition-colors cursor-pointer"
                >
                  {/* Name */}
                  <td className="px-6 py-4 font-medium whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs border border-primary/20">
                        {getInitials(customer.name)}
                      </div>
                      <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {customer.name}
                      </span>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-muted-foreground/70" />
                      <span>{customer.email}</span>
                    </div>
                  </td>

                  {/* Phone */}
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-muted-foreground/70" />
                      <span>{customer.phone}</span>
                    </div>
                  </td>

                  {/* Company */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">
                    {customer.company}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={customer.status} />
                  </td>

                  {/* Last Contact Date */}
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-muted-foreground">
                    {new Date(customer.lastContact).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>

                  {/* Actions (View, Edit, Delete) */}
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-1">
                      {/* View Details */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRowClick(customer);
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`View details for ${customer.name}`}
                        title="View details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>

                      {/* Edit Customer */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditDialog(customer);
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Edit ${customer.name}`}
                        title="Edit customer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>

                      {/* Delete Customer */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openDeleteDialog(customer);
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Delete ${customer.name}`}
                        title="Delete customer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination & Footer Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border bg-muted/20 px-6 py-3.5 text-xs text-muted-foreground">
        {/* Page Size Selector & Range Summary */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span>Rows per page</span>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="h-8 rounded-md border border-input bg-background px-2 text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring transition-colors cursor-pointer"
              aria-label="Select rows per page"
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <span>
            Showing <strong className="font-semibold text-foreground">{startIndex}</strong> - <strong className="font-semibold text-foreground">{endIndex}</strong> of <strong className="font-semibold text-foreground">{totalItems}</strong> customers
            {sortConfig.key && (
              <span className="ml-2 font-medium text-muted-foreground/80">
                (Sorted by {sortConfig.key === "lastContact" ? "Last Contact" : sortConfig.key.charAt(0).toUpperCase() + sortConfig.key.slice(1)} {sortConfig.order === "asc" ? "↑" : "↓"})
              </span>
            )}
          </span>
        </div>

        {/* Pagination Page Controls */}
        <div className="flex items-center gap-2">
          <span className="mr-2 font-medium">
            Page <strong className="text-foreground">{currentPage}</strong> of <strong className="text-foreground">{totalPages}</strong>
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={goToPreviousPage}
              disabled={!canPreviousPage}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-input bg-background text-foreground transition-colors hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              onClick={goToNextPage}
              disabled={!canNextPage}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-input bg-background text-foreground transition-colors hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
