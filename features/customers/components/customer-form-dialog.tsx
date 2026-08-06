"use client";

import React, { useEffect, useCallback } from "react";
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

  // Close on Escape (when not submitting)
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) {
        onClose();
      }
    },
    [isSubmitting, onClose]
  );

  if (!isOpen) return null;

  // Shared input class builder
  const inputClass = (hasError: boolean) =>
    cn(
      "w-full rounded-lg border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground",
      "hover:border-ring/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200",
      hasError ? "border-destructive focus-visible:ring-destructive" : "border-input"
    );

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onKeyDown={handleKeyDown}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="customer-form-title"
      >
        {/* Header Banner */}
        <div className="flex items-center justify-between border-b border-border bg-muted/30 px-6 py-4">
          <div className="flex items-center gap-2.5">
            {isEditing ? (
              <UserCheck aria-hidden="true" className="h-5 w-5 text-primary shrink-0" />
            ) : (
              <UserPlus aria-hidden="true" className="h-5 w-5 text-primary shrink-0" />
            )}
            <h3
              id="customer-form-title"
              className="text-base font-bold tracking-tight text-foreground"
            >
              {isEditing ? "Edit Customer" : "Add New Customer"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close form"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="px-6 py-5 space-y-4 text-xs max-h-[75vh] overflow-y-auto">

            {/* Full Name Field */}
            <div className="space-y-1.5">
              <label htmlFor="field-name" className="font-semibold text-foreground block">
                Full Name <span className="text-destructive" aria-hidden="true">*</span>
                <span className="sr-only">(required)</span>
              </label>
              <input
                id="field-name"
                type="text"
                placeholder="e.g. Sarah Jenkins"
                required
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "error-name" : undefined}
                {...register("name")}
                className={inputClass(!!errors.name)}
              />
              {errors.name && (
                <p id="error-name" role="alert" className="text-[11px] font-medium text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email & Phone Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Email Address Field */}
              <div className="space-y-1.5">
                <label htmlFor="field-email" className="font-semibold text-foreground block">
                  Email Address <span className="text-destructive" aria-hidden="true">*</span>
                  <span className="sr-only">(required)</span>
                </label>
                <input
                  id="field-email"
                  type="email"
                  placeholder="sarah@example.com"
                  required
                  aria-required="true"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "error-email" : undefined}
                  {...register("email")}
                  className={inputClass(!!errors.email)}
                />
                {errors.email && (
                  <p id="error-email" role="alert" className="text-[11px] font-medium text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone Number Field */}
              <div className="space-y-1.5">
                <label htmlFor="field-phone" className="font-semibold text-foreground block">
                  Phone Number <span className="text-destructive" aria-hidden="true">*</span>
                  <span className="sr-only">(required)</span>
                </label>
                <input
                  id="field-phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  required
                  aria-required="true"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "error-phone" : undefined}
                  {...register("phone")}
                  className={inputClass(!!errors.phone)}
                />
                {errors.phone && (
                  <p id="error-phone" role="alert" className="text-[11px] font-medium text-destructive">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>

            {/* Company & Status Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Company Name Field */}
              <div className="space-y-1.5">
                <label htmlFor="field-company" className="font-semibold text-foreground block">
                  Company Name <span className="text-destructive" aria-hidden="true">*</span>
                  <span className="sr-only">(required)</span>
                </label>
                <input
                  id="field-company"
                  type="text"
                  placeholder="e.g. Acme Corp"
                  required
                  aria-required="true"
                  aria-invalid={!!errors.company}
                  aria-describedby={errors.company ? "error-company" : undefined}
                  {...register("company")}
                  className={inputClass(!!errors.company)}
                />
                {errors.company && (
                  <p id="error-company" role="alert" className="text-[11px] font-medium text-destructive">
                    {errors.company.message}
                  </p>
                )}
              </div>

              {/* Account Status Field */}
              <div className="space-y-1.5">
                <label htmlFor="field-status" className="font-semibold text-foreground block">
                  Status <span className="text-destructive" aria-hidden="true">*</span>
                  <span className="sr-only">(required)</span>
                </label>
                <select
                  id="field-status"
                  required
                  aria-required="true"
                  {...register("status")}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground hover:border-ring/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 cursor-pointer"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                {errors.status && (
                  <p role="alert" className="text-[11px] font-medium text-destructive">
                    {errors.status.message}
                  </p>
                )}
              </div>
            </div>

            {/* Last Contact Date & Account Value Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Last Contact Date Field */}
              <div className="space-y-1.5">
                <label htmlFor="field-last-contact" className="font-semibold text-foreground block">
                  Last Contact Date <span className="text-destructive" aria-hidden="true">*</span>
                  <span className="sr-only">(required)</span>
                </label>
                <input
                  id="field-last-contact"
                  type="date"
                  required
                  aria-required="true"
                  aria-invalid={!!errors.lastContact}
                  aria-describedby={errors.lastContact ? "error-last-contact" : undefined}
                  {...register("lastContact")}
                  className={inputClass(!!errors.lastContact)}
                />
                {errors.lastContact && (
                  <p id="error-last-contact" role="alert" className="text-[11px] font-medium text-destructive">
                    {errors.lastContact.message}
                  </p>
                )}
              </div>

              {/* Account Value Field */}
              <div className="space-y-1.5">
                <label htmlFor="field-value" className="font-semibold text-foreground block">
                  Account Value ($)
                </label>
                <input
                  id="field-value"
                  type="number"
                  placeholder="e.g. 50000"
                  aria-invalid={!!errors.value}
                  aria-describedby={errors.value ? "error-value" : undefined}
                  {...register("value", { valueAsNumber: true })}
                  className={inputClass(!!errors.value)}
                />
                {errors.value && (
                  <p id="error-value" role="alert" className="text-[11px] font-medium text-destructive">
                    {errors.value.message}
                  </p>
                )}
              </div>
            </div>

            {/* Notes Textarea Field */}
            <div className="space-y-1.5">
              <label htmlFor="field-notes" className="font-semibold text-foreground block">
                Notes &amp; Customer Details
              </label>
              <textarea
                id="field-notes"
                rows={3}
                placeholder="Enter client history, meeting notes, or specific requirements..."
                {...register("notes")}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground hover:border-ring/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 resize-none"
              />
            </div>

          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 border-t border-border bg-muted/20 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-lg border border-input bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent active:scale-[0.97] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 hover:shadow-md active:scale-[0.97] transition-all duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {isSubmitting && <Loader2 aria-hidden="true" className="h-3.5 w-3.5 animate-spin shrink-0" />}
              <span>{isEditing ? "Save Changes" : "Create Customer"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
