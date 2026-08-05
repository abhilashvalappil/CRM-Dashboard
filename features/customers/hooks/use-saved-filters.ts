"use client";

import { useState, useCallback, useEffect } from "react";
import { SavedFilterPreset } from "../types/saved-filter.types";
import { CustomerFilterState } from "../types/filter.types";
import { toast } from "sonner";

const STORAGE_KEY = "crm_saved_filter_presets_v1";

export function useSavedFilters() {
  const [savedPresets, setSavedPresets] = useState<SavedFilterPreset[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved filter presets from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedPresets(parsed);
        }
      }
    } catch (err) {
      console.error("Failed to load saved filter presets from localStorage", err);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Helper to persist array to localStorage
  const persistPresets = useCallback((presets: SavedFilterPreset[]) => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(presets));
    } catch (err) {
      console.error("Failed to save filter presets to localStorage", err);
    }
  }, []);

  // Save a new filter preset
  const savePreset = useCallback(
    (name: string, filters: CustomerFilterState): SavedFilterPreset | null => {
      const trimmedName = name.trim();
      if (!trimmedName) {
        toast.error("Please enter a valid preset name.");
        return null;
      }

      const newPreset: SavedFilterPreset = {
        id: `preset-${Date.now()}`,
        name: trimmedName,
        filters: JSON.parse(JSON.stringify(filters)), // deep copy
        createdAt: new Date().toISOString(),
      };

      setSavedPresets((prev) => {
        const updated = [newPreset, ...prev];
        persistPresets(updated);
        return updated;
      });

      toast.success(`Filter preset "${trimmedName}" saved successfully.`);
      return newPreset;
    },
    [persistPresets]
  );

  // Delete an existing filter preset by ID
  const deletePreset = useCallback(
    (id: string) => {
      setSavedPresets((prev) => {
        const target = prev.find((p) => p.id === id);
        const updated = prev.filter((p) => p.id !== id);
        persistPresets(updated);
        if (target) {
          toast.success(`Filter preset "${target.name}" deleted.`);
        }
        return updated;
      });
    },
    [persistPresets]
  );

  return {
    savedPresets,
    isLoaded,
    savePreset,
    deletePreset,
  };
}
