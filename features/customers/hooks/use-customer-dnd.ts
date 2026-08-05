"use client";

import { useCallback } from "react";
import {
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates, arrayMove } from "@dnd-kit/sortable";
import { Customer } from "../types";
import { toast } from "sonner";

const CUSTOMER_STORAGE_KEY = "crm_customer_list_order_v1";

/**
 * Persist customer list order to localStorage
 */
export function saveCustomerOrderToLocalStorage(customers: Customer[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.getItem;
    localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customers));
  } catch (err) {
    console.error("Failed to save customer order to localStorage", err);
  }
}

/**
 * Load customer list order from localStorage
 */
export function loadCustomerOrderFromLocalStorage(
  fallback: Customer[]
): Customer[] {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(CUSTOMER_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Failed to load customer order from localStorage", err);
  }
  return fallback;
}

/**
 * Custom hook providing dnd-kit sensors and drag-and-drop reordering logic.
 */
export function useCustomerDnd(
  customers: Customer[],
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>
) {
  // Configure sensors with activation constraints
  // Distance constraint of 8px prevents accidental drags when clicking buttons or row links
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  /**
   * Handle drag end event to reorder customers
   */
  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      if (!over || active.id === over.id) return;

      const activeId = String(active.id);
      const overId = String(over.id);

      setCustomers((prevCustomers) => {
        const oldIndex = prevCustomers.findIndex((c) => c.id === activeId);
        const newIndex = prevCustomers.findIndex((c) => c.id === overId);

        if (oldIndex === -1 || newIndex === -1) return prevCustomers;

        const reordered = arrayMove(prevCustomers, oldIndex, newIndex);
        saveCustomerOrderToLocalStorage(reordered);
        toast.success("Customer list order updated.", {
          duration: 2000,
        });
        return reordered;
      });
    },
    [setCustomers]
  );

  return {
    sensors,
    handleDragEnd,
  };
}
