"use client";

import { useState, useCallback, useEffect } from "react";
import { toast } from "sonner";
import { Customer } from "../types";
import { CustomerFormData } from "../schemas/customer.schema";
import { mockCustomers } from "../data/mock-customers";
import {
  loadCustomerOrderFromLocalStorage,
  saveCustomerOrderToLocalStorage,
} from "./use-customer-dnd";

export function useCustomerCrud(initialData: Customer[] = mockCustomers) {
  const [customers, setCustomers] = useState<Customer[]>(initialData);

useEffect(() => {
  const orderedCustomers = loadCustomerOrderFromLocalStorage(initialData);
  setCustomers(orderedCustomers);
}, [initialData]);
  // Sync mutations to localStorage
  const updateCustomers = useCallback(
    (updater: React.SetStateAction<Customer[]>) => {
      setCustomers((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        saveCustomerOrderToLocalStorage(next);
        return next;
      });
    },
    []
  );

  // Form Dialog state (Add / Edit)
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete Confirmation Dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingCustomer, setDeletingCustomer] = useState<Customer | null>(null);

  // Open Form for Adding a new Customer
  const openAddDialog = useCallback(() => {
    setEditingCustomer(null);
    setIsFormOpen(true);
  }, []);

  // Open Form for Editing an existing Customer
  const openEditDialog = useCallback((customer: Customer) => {
    setEditingCustomer(customer);
    setIsFormOpen(true);
  }, []);

  const closeFormDialog = useCallback(() => {
    setIsFormOpen(false);
    setEditingCustomer(null);
    setIsSubmitting(false);
  }, []);

  // Open Delete Confirmation Dialog
  const openDeleteDialog = useCallback((customer: Customer) => {
    setDeletingCustomer(customer);
    setIsDeleteOpen(true);
  }, []);

  const closeDeleteDialog = useCallback(() => {
    setIsDeleteOpen(false);
    setDeletingCustomer(null);
  }, []);

  // Submit Handler for Add / Edit Customer Form
  const handleSubmitForm = useCallback(
    async (formData: CustomerFormData) => {
      setIsSubmitting(true);
      try {
        // Simulate async API call delay
        await new Promise((resolve) => setTimeout(resolve, 300));

        if (editingCustomer) {
          // Update existing customer record
          const updatedCustomer: Customer = {
            ...editingCustomer,
            ...formData,
            notes: formData.notes || "",
          };

          updateCustomers((prev) =>
            prev.map((c) => (c.id === editingCustomer.id ? updatedCustomer : c))
          );
          toast.success(`Updated customer "${formData.name}" successfully.`);
        } else {
          // Create new customer record
          const newCustomer: Customer = {
            id: `cust-${Date.now()}`,
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            company: formData.company,
            status: formData.status,
            value: formData.value,
            lastContact: formData.lastContact,
            notes: formData.notes || "",
          };

          updateCustomers((prev) => [newCustomer, ...prev]);
          toast.success(`Customer "${formData.name}" created successfully.`);
        }

        closeFormDialog();
      } catch (err) {
        toast.error("Failed to save customer. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    },
    [editingCustomer, closeFormDialog, updateCustomers]
  );

  // Confirm Delete Handler
  const handleConfirmDelete = useCallback(() => {
    if (!deletingCustomer) return;

    try {
      const customerName = deletingCustomer.name;
      updateCustomers((prev) => prev.filter((c) => c.id !== deletingCustomer.id));
      toast.success(`Customer "${customerName}" deleted successfully.`);
      closeDeleteDialog();
    } catch (err) {
      toast.error("Failed to delete customer. Please try again.");
    }
  }, [deletingCustomer, closeDeleteDialog, updateCustomers]);

  return {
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
  };
}
