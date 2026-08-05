"use client";

import { useState, useEffect, useCallback } from "react";
import { Customer } from "../types";
import { mockCustomers } from "../data/mock-customers";

interface UseCustomerDataReturn {
  data: Customer[];
  isLoading: boolean;
  isError: boolean;
  error: string | null;
  retry: () => void;
}

/**
 * useCustomerData Hook
 * Simulates an async data fetch for customer records.
 * Returns loading, error, and data states to drive skeleton/empty/error UI.
 * In production, replace the setTimeout with a real API call.
 */
export function useCustomerData(): UseCustomerDataReturn {
  const [data, setData] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchCustomers() {
      setIsLoading(true);
      setIsError(false);
      setError(null);
      setData([]);

      try {
        // Simulates network latency — replace with real API call in production.
        await new Promise<void>((resolve) => setTimeout(resolve, 900));

        if (cancelled) return;

        setData(mockCustomers);
      } catch (err) {
        if (cancelled) return;
        const message =
          err instanceof Error
            ? err.message
            : "An unexpected error occurred while loading customer data.";
        setIsError(true);
        setError(message);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchCustomers();

    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  const retry = useCallback(() => {
    setRetryCount((n) => n + 1);
  }, []);

  return { data, isLoading, isError, error, retry };
}
