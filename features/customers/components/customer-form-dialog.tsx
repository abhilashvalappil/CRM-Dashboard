"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { customerSchema, CustomerFormData } from "../schemas/customer.schema";
import { Customer } from "../types";
import { X, Loader2, UserPlus, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface CustomerFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CustomerFormData) => Promise<void> | void;
  initialData?: Customer | null;
  isSubmitting?: boolean;
}

export function CustomerFormDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isSubmitting = false,
}: CustomerFormDialogProps) {
  const isEditing = Boolean(initialData);

  // Initialize React Hook Form with Zod validation resolver
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CustomerFormData>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      status: "active",
      lastContact: new Date().toISOString().split("T")[0],
      value: undefined,
      notes: "",
    },
  });

  // Populate or reset form fields when initialData or isOpen changes
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        reset({
          name: initialData.name,
          email: initialData.email,
          phone: initialData.phone,
          company: initialData.company,
          status: initialData.status,
          lastContact: initialData.lastContact || new Date().toISOString().split("T")[0],
          value: initialData.value,
          notes: initialData.notes || "",
        });
      } else {
        reset({
          name: "",
          email: "",
          phone: "",
          company: "",
          status: "active",
          lastContact: new Date().toISOString().split("T")[0],
          value: undefined,
          notes: "",
        });
      }
    }
  }, [isOpen, initialData, reset]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="customer-form-title"
      >
        {/* Header Banner */}
        <div className="flex items-center justify-between border-b border-border bg-muted/30 px-6 py-4">
          <div className="flex items-center gap-2">
            {isEditing ? (
              <UserCheck className="h-5 w-5 text-primary" />
            ) : (
              <UserPlus className="h-5 w-5 text-primary" />
            )}
            <h3
              id="customer-form-title"
              className="text-lg font-bold tracking-tight text-foreground"
            >
              {isEditing ? "Edit Customer" : "Add New Customer"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-lg p-1 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors disabled:opacity-50"
            aria-label="Close form"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="px-6 py-5 space-y-4 text-xs max-h-[75vh] overflow-y-auto">
            
            {/* Full Name Field */}
            <div className="space-y-1.5">
              <label className="font-semibold text-foreground block">
                Full Name <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Sarah Jenkins"
                {...register("name")}
                className={cn(
                  "w-full rounded-lg border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors",
                  errors.name ? "border-destructive focus-visible:ring-destructive" : "border-input"
                )}
              />
              {errors.name && (
                <p className="text-[11px] font-medium text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email & Phone Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Email Address Field */}
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground block">
                  Email Address <span className="text-destructive">*</span>
                </label>
                <input
                  type="email"
                  placeholder="sarah@example.com"
                  {...register("email")}
                  className={cn(
                    "w-full rounded-lg border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors",
                    errors.email ? "border-destructive focus-visible:ring-destructive" : "border-input"
                  )}
                />
                {errors.email && (
                  <p className="text-[11px] font-medium text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone Number Field */}
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground block">
                  Phone Number <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  placeholder="+1 (555) 000-0000"
                  {...register("phone")}
                  className={cn(
                    "w-full rounded-lg border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors",
                    errors.phone ? "border-destructive focus-visible:ring-destructive" : "border-input"
                  )}
                />
                {errors.phone && (
                  <p className="text-[11px] font-medium text-destructive">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>

            {/* Company & Status Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Company Name Field */}
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground block">
                  Company Name <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Acme Corp"
                  {...register("company")}
                  className={cn(
                    "w-full rounded-lg border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors",
                    errors.company ? "border-destructive focus-visible:ring-destructive" : "border-input"
                  )}
                />
                {errors.company && (
                  <p className="text-[11px] font-medium text-destructive">
                    {errors.company.message}
                  </p>
                )}
              </div>

              {/* Account Status Field */}
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground block">
                  Status <span className="text-destructive">*</span>
                </label>
                <select
                  {...register("status")}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors cursor-pointer"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                {errors.status && (
                  <p className="text-[11px] font-medium text-destructive">
                    {errors.status.message}
                  </p>
                )}
              </div>
            </div>

            {/* Last Contact Date & Account Value Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Last Contact Date Field */}
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground block">
                  Last Contact Date <span className="text-destructive">*</span>
                </label>
                <input
                  type="date"
                  {...register("lastContact")}
                  className={cn(
                    "w-full rounded-lg border bg-background px-3 py-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors",
                    errors.lastContact ? "border-destructive focus-visible:ring-destructive" : "border-input"
                  )}
                />
                {errors.lastContact && (
                  <p className="text-[11px] font-medium text-destructive">
                    {errors.lastContact.message}
                  </p>
                )}
              </div>

              {/* Account Value Field */}
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground block">
                  Account Value ($)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 50000"
                  {...register("value", { valueAsNumber: true })}
                  className={cn(
                    "w-full rounded-lg border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors",
                    errors.value ? "border-destructive focus-visible:ring-destructive" : "border-input"
                  )}
                />
                {errors.value && (
                  <p className="text-[11px] font-medium text-destructive">
                    {errors.value.message}
                  </p>
                )}
              </div>
            </div>

            {/* Notes Textarea Field */}
            <div className="space-y-1.5">
              <label className="font-semibold text-foreground block">
                Notes & Customer Details
              </label>
              <textarea
                rows={3}
                placeholder="Enter client history, meeting notes, or specific requirements..."
                {...register("notes")}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors resize-none"
              />
            </div>

          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 border-t border-border bg-muted/20 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-lg border border-input bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting && <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />}
              <span>{isEditing ? "Save Changes" : "Create Customer"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
