"use client";

import { useState, useCallback } from "react";
import { Customer } from "../types";
import { UseCustomerDetailsReturn } from "../types/details.types";

/**
 * Custom Hook: useCustomerDetails
 * Manages the modal visibility and state for viewing a specific customer's details.
 * Keeps modal state logic separated from presentation components.
 */
export function useCustomerDetails(
  initialCustomer: Customer | null = null
): UseCustomerDetailsReturn {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    initialCustomer
  );
  const [isOpen, setIsOpen] = useState(false);

  const openCustomerDetails = useCallback((customer: Customer) => {
    setSelectedCustomer(customer);
    setIsOpen(true);
  }, []);

  const closeCustomerDetails = useCallback(() => {
    setIsOpen(false);
  }, []);

  return {
    selectedCustomer,
    isOpen,
    openCustomerDetails,
    closeCustomerDetails,
    setSelectedCustomer,
  };
}
