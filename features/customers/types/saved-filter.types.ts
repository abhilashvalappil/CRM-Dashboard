import { CustomerFilterState } from "./filter.types";

export interface SavedFilterPreset {
  id: string;
  name: string;
  filters: CustomerFilterState;
  createdAt: string; // ISO date string
}
