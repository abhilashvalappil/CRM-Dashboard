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
import { useCustomerDnd } from "../hooks/use-customer-dnd";
import { useCustomerData } from "../hooks/use-customer-data";
import { SavedFilterPreset } from "../types/saved-filter.types";

import { FilterBar } from "./filter-bar";
import { FilterSidebar } from "./filter-sidebar";
import { CustomerDetailsDialog } from "./customer-details-dialog";
import { CustomerFormDialog } from "./customer-form-dialog";
import { CustomerDeleteDialog } from "./customer-delete-dialog";
import { SaveFilterDialog } from "./save-filter-dialog";
import { SortableTableBody } from "./dnd/sortable-table-body";
import { SortableCustomerRow } from "./dnd/sortable-customer-row";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { CustomerTableSkeleton } from "./customer-table-skeleton";
import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { UserX } from "lucide-react";

import { mockCustomers } from "../data/mock-customers";
export { mockCustomers };

/** Sentinel used to detect when no external data prop was provided. */
const DATA_NOT_PROVIDED = undefined;

export type CustomerSortKey = "name" | "company" | "status" | "lastContact";

interface CustomerTableProps {
  /**
   * Optional custom data array.
   * When omitted the component fetches data via useCustomerData (async, with loading/error states).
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
  /**
   * Override the internal loading state.
   * When omitted, loading state is derived from useCustomerData.
   */
  isLoading?: boolean;
  /**
   * Override the internal error state.
   * When omitted, error state is derived from useCustomerData.
   */
  isError?: boolean;
  /**
   * Optional error message or Error object
   */
  error?: string | Error | null;
  /**
   * Callback for retry button in error state.
   * When omitted, the internal retry from useCustomerData is used.
   */
  onRetry?: () => void;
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
  className?: string;
}

function SortableHeader({
  label,
  sortKey,
  currentSort,
  onSort,
  className,
}: SortableHeaderProps) {
  const isActive = currentSort.key === sortKey;
  const isAsc = currentSort.order === "asc";

  return (
    <th scope="col" className={cn("select-none", className ?? "px-6 py-3.5")}>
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
  data: externalData = DATA_NOT_PROVIDED,
  onCustomerSelect,
  onRegisterAddTrigger,
  initialSearch = "",
  initialSortKey,
  initialPageSize = 10,
  isLoading: isLoadingProp,
  isError: isErrorProp,
  error: errorProp,
  onRetry: onRetryProp,
}: CustomerTableProps) {
  // When no external data is provided, drive state from the async hook.
  // External props always take precedence so parent components retain full control.
  const {
    data: hookData,
    isLoading: hookLoading,
    isError: hookError,
    error: hookErrorMsg,
    retry: hookRetry,
  } = useCustomerData();

  const data = externalData ?? hookData;
  const isLoading = isLoadingProp ?? hookLoading;
  const isError = isErrorProp ?? hookError;
  const error = errorProp ?? hookErrorMsg;
  const onRetry = onRetryProp ?? hookRetry;
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // 0. Customer CRUD Hook Integration
  const {
    customers,
    setCustomers,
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

  // 0b. Drag and Drop Hook Integration
  const { sensors, handleDragEnd } = useCustomerDnd(customers, setCustomers);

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
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow duration-200 hover:shadow-md">
      {/* Debounced Search & Advanced Filter Controls Header */}
      <div className="flex flex-col gap-3 p-4 sm:p-5 border-b border-border bg-card">
        {/* Row 1: Search + Actions */}
        <div role="search" aria-label="Search customers" className="flex items-center gap-2 sm:gap-3">
          {/* Search Input */}
          <div className="relative flex-1 min-w-0">
            <Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, email, or company..."
              aria-label="Search customers"
              className="w-full rounded-lg border border-input bg-background pl-9 pr-8 py-2 text-sm text-foreground placeholder:text-muted-foreground hover:border-ring/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-150"
                aria-label="Clear search"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Active Filters Badge — visible only when filters are on */}
          {activeFilterCount > 0 && (
            <div className="hidden sm:inline-flex items-center gap-1.5 shrink-0 rounded-md bg-primary/10 border border-primary/20 px-2.5 py-1 text-xs font-semibold text-primary">
              <Filter aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{activeFilterCount} Filter{activeFilterCount > 1 ? "s" : ""}</span>
            </div>
          )}

          {/* Add Customer Button */}
          <button
            type="button"
            onClick={openAddDialog}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 sm:px-3.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 active:scale-[0.97] transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <UserPlus aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Add Customer</span>
          </button>
        </div>

        {/* Row 2: Result count + Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Result Count */}
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-xs text-muted-foreground flex items-center gap-2"
          >
            <span>
              <strong className="font-semibold text-foreground">{totalItems}</strong>
              <span className="hidden xs:inline"> customer{totalItems !== 1 ? "s" : ""}</span>
            </span>
            {(debouncedSearch || activeFilterCount > 0) && (
              <span className="text-[11px] font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                Filtered
              </span>
            )}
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
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <table className="w-full text-left text-sm text-foreground">
          {/* Table Header — column visibility matches SortableCustomerRow breakpoints */}
          <thead className="bg-muted/40 text-xs uppercase font-semibold text-muted-foreground border-b border-border">
            <tr>
              {/* Drag Handle */}
              <th scope="col" className="w-10 px-3 py-4" aria-label="Drag to reorder" />
              {/* Name — always visible */}
              <SortableHeader
                label="Name"
                sortKey="name"
                currentSort={sortConfig}
                onSort={requestSort}
                className="px-4 py-4 sm:px-6"
              />
              {/* Email — sm+ */}
              <th scope="col" className="hidden sm:table-cell px-6 py-4">
                Email
              </th>
              {/* Phone — md+ */}
              <th scope="col" className="hidden md:table-cell px-6 py-4">
                Phone
              </th>
              {/* Company — md+ */}
              <SortableHeader
                label="Company"
                sortKey="company"
                currentSort={sortConfig}
                onSort={requestSort}
                className="hidden md:table-cell px-6 py-4"
              />
              {/* Status — always visible */}
              <SortableHeader
                label="Status"
                sortKey="status"
                currentSort={sortConfig}
                onSort={requestSort}
                className="px-4 py-4 sm:px-6"
              />
              {/* Last Contact — lg+ */}
              <SortableHeader
                label="Last Contact"
                sortKey="lastContact"
                currentSort={sortConfig}
                onSort={requestSort}
                className="hidden lg:table-cell px-6 py-4"
              />
              {/* Actions — always visible */}
              <th scope="col" className="px-3 py-4 sm:px-6 text-right">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table Body States */}
          {isError ? (
            <tbody className="divide-y divide-border/60">
              <tr>
                <td colSpan={8} className="p-6">
                  <ErrorState
                    title="Failed to load customer records"
                    message={
                      typeof error === "string"
                        ? error
                        : error?.message ||
                          "An unexpected error occurred while retrieving customer data. Please try again."
                    }
                    onRetry={onRetry}
                  />
                </td>
              </tr>
            </tbody>
          ) : isLoading ? (
            <CustomerTableSkeleton rowCount={pageSize} />
          ) : displayedCustomers.length === 0 ? (
            <tbody className="divide-y divide-border/60">
              <tr>
                <td colSpan={8} className="py-8">
                  <EmptyState
                    icon={debouncedSearch || activeFilterCount > 0 ? Search : UserX}
                    title={
                      debouncedSearch || activeFilterCount > 0
                        ? "No matching customers found"
                        : "No customers in your workspace"
                    }
                    description={
                      debouncedSearch || activeFilterCount > 0
                        ? "No customer records matched your search query or active filter criteria. Try clearing filters or revising your query."
                        : "Get started by adding your first customer to track deals, contacts, and account metrics."
                    }
                    actionLabel={
                      debouncedSearch || activeFilterCount > 0
                        ? "Reset search & filters"
                        : "Add First Customer"
                    }
                    onAction={
                      debouncedSearch || activeFilterCount > 0
                        ? () => {
                            setSearchTerm("");
                            clearAllFilters();
                          }
                        : openAddDialog
                    }
                  />
                </td>
              </tr>
            </tbody>
          ) : (
            <SortableTableBody
              items={displayedCustomers.map((c) => c.id)}
            >
              {displayedCustomers.map((customer) => (
                <SortableCustomerRow
                  key={customer.id}
                  customer={customer}
                  onRowClick={handleRowClick}
                  onEdit={openEditDialog}
                  onDelete={openDeleteDialog}
                />
              ))}
            </SortableTableBody>
          )}
        </table>
        </DndContext>
      </div>

      {/* Pagination & Footer Controls */}
      <div className="flex flex-col gap-3 border-t border-border bg-muted/20 px-4 py-3.5 sm:px-6 sm:py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        {/* Page Size Selector & Range Summary */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="page-size-select" className="sr-only">Rows per page</label>
            <span aria-hidden="true">Rows</span>
            <select
              id="page-size-select"
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="h-8 rounded-md border border-input bg-background px-2 text-xs font-medium text-foreground hover:border-ring/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 cursor-pointer"
              aria-label="Rows per page"
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <span>
            <strong className="font-semibold text-foreground">{startIndex}</strong>–<strong className="font-semibold text-foreground">{endIndex}</strong> of <strong className="font-semibold text-foreground">{totalItems}</strong>
            {sortConfig.key && (
              <span className="hidden sm:inline ml-2 font-medium text-muted-foreground/80">
                · Sorted by {sortConfig.key === "lastContact" ? "Last Contact" : sortConfig.key.charAt(0).toUpperCase() + sortConfig.key.slice(1)} {sortConfig.order === "asc" ? "↑" : "↓"}
              </span>
            )}
          </span>
        </div>

        {/* Pagination Page Controls */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <span className="font-medium">
            Page <strong className="text-foreground">{currentPage}</strong> / <strong className="text-foreground">{totalPages}</strong>
          </span>

          <nav aria-label="Pagination" className="flex items-center gap-1">
            <button
              onClick={goToPreviousPage}
              disabled={!canPreviousPage}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-input bg-background text-foreground transition-all duration-200 hover:bg-muted hover:border-ring/40 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Go to previous page"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>

            <button
              onClick={goToNextPage}
              disabled={!canNextPage}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-input bg-background text-foreground transition-all duration-200 hover:bg-muted hover:border-ring/40 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Go to next page"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}
