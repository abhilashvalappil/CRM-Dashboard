"use client";

import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Customer, CustomerStatus } from "../../types";
import {
  GripVertical,
  Mail,
  Phone,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SortableCustomerRowProps {
  customer: Customer;
  onRowClick: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

/**
 * StatusBadge Helper Component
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
 * Helper to extract initials for avatar placeholder
 */
function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Reusable Sortable Table Row Component
 * Integrates dnd-kit useSortable hook with smooth CSS transitions and a dedicated drag handle.
 * Responsive: columns are progressively shown at sm/md/lg breakpoints.
 */
export function SortableCustomerRow({
  customer,
  onRowClick,
  onEdit,
  onDelete,
}: SortableCustomerRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: customer.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : "auto",
    position: isDragging ? "relative" : undefined,
  };

  return (
    <tr
      ref={setNodeRef}
      style={style}
      onClick={() => onRowClick(customer)}
      className={cn(
        "group transition-all duration-150 cursor-pointer border-b border-border/50 last:border-b-0",
        isDragging
          ? "bg-primary/10 shadow-lg opacity-80 ring-2 ring-primary/40 rounded-lg"
          : "hover:bg-muted/40 hover:shadow-sm"
      )}
    >
      {/* 0. Dedicated Drag Handle Cell */}
      <td className="px-3 py-4 whitespace-nowrap w-10">
        <button
          type="button"
          {...attributes}
          {...listeners}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground/50 hover:text-muted-foreground hover:bg-muted/80 cursor-grab active:cursor-grabbing transition-all duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          aria-label={`Drag to reorder ${customer.name}`}
          title="Drag to reorder"
        >
          <GripVertical aria-hidden="true" className="h-4 w-4" />
        </button>
      </td>

      {/* 1. Name & Avatar — always visible. Shows company as secondary line on mobile */}
      <td className="px-4 py-4 sm:px-6 font-medium whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs border border-primary/20 transition-all duration-200 group-hover:border-primary/40 select-none">
            {getInitials(customer.name)}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-foreground group-hover:text-primary transition-colors duration-200 truncate">
              {customer.name}
            </span>
            {/* Company shown as sub-line on mobile where the Company column is hidden */}
            <span className="text-[11px] text-muted-foreground truncate md:hidden">
              {customer.company}
            </span>
          </div>
        </div>
      </td>

      {/* 2. Email — visible on sm+ */}
      <td className="hidden sm:table-cell px-6 py-4 whitespace-nowrap text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Mail aria-hidden="true" className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
          <span className="truncate max-w-[160px]">{customer.email}</span>
        </div>
      </td>

      {/* 3. Phone — visible on md+ */}
      <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Phone aria-hidden="true" className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
          <span>{customer.phone}</span>
        </div>
      </td>

      {/* 4. Company — visible on md+ */}
      <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground/90">
        {customer.company}
      </td>

      {/* 5. Status — always visible */}
      <td className="px-4 py-4 sm:px-6 whitespace-nowrap">
        <StatusBadge status={customer.status} />
      </td>

      {/* 6. Last Contact Date — visible on lg+ */}
      <td className="hidden lg:table-cell px-6 py-4 whitespace-nowrap text-xs text-muted-foreground">
        {new Date(customer.lastContact).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </td>

      {/* 7. Action Buttons — always visible */}
      <td className="px-3 py-4 sm:px-6 whitespace-nowrap text-right">
        <div className="flex items-center justify-end gap-0.5 sm:gap-1">
          {/* View Details */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRowClick(customer);
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-primary transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`View details for ${customer.name}`}
            title="View details"
          >
            <Eye aria-hidden="true" className="h-4 w-4" />
          </button>

          {/* Edit Customer */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(customer);
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-primary transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Edit ${customer.name}`}
            title="Edit customer"
          >
            <Pencil aria-hidden="true" className="h-4 w-4" />
          </button>

          {/* Delete Customer */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(customer);
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Delete ${customer.name}`}
            title="Delete customer"
          >
            <Trash2 aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </td>
    </tr>
  );
}
