import { useState, useMemo } from "react";

export type SortOrder = "asc" | "desc";

export interface SortConfig<K extends string = string> {
  key: K | null;
  order: SortOrder;
}

export interface UseSortOptions<T, K extends string = string> {
  /**
   * Initial column key to sort by (optional)
   */
  initialKey?: K | null;
  /**
   * Initial sort direction (defaults to 'asc')
   */
  initialOrder?: SortOrder;
  /**
   * Custom accessor or extractor functions per sort key (optional)
   */
  accessors?: Partial<Record<K, (item: T) => string | number | boolean | Date>>;
}

/**
 * Reusable custom hook for table sorting.
 * Encapsulates sorting state, toggling, and comparison logic.
 */
export function useSort<T, K extends string = string>(
  items: T[],
  options: UseSortOptions<T, K> = {}
) {
  const { initialKey = null, initialOrder = "asc", accessors } = options;

  const [sortConfig, setSortConfig] = useState<SortConfig<K>>({
    key: initialKey,
    order: initialOrder,
  });

  const requestSort = (key: K) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return {
          key,
          order: prev.order === "asc" ? "desc" : "asc",
        };
      }
      return {
        key,
        order: "asc",
      };
    });
  };

  const sortedItems = useMemo(() => {
    if (!sortConfig.key) return items;

    const { key, order } = sortConfig;
    const sorted = [...items].sort((a, b) => {
      let aVal: any;
      let bVal: any;

      if (accessors && accessors[key]) {
        aVal = accessors[key]!(a);
        bVal = accessors[key]!(b);
      } else {
        aVal = (a as any)[key];
        bVal = (b as any)[key];
      }

      if (aVal === bVal) return 0;
      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;

      if (typeof aVal === "string" && typeof bVal === "string") {
        return order === "asc"
          ? aVal.localeCompare(bVal, undefined, { sensitivity: "base", numeric: true })
          : bVal.localeCompare(aVal, undefined, { sensitivity: "base", numeric: true });
      }

      if (order === "asc") {
        return aVal < bVal ? -1 : 1;
      } else {
        return aVal > bVal ? -1 : 1;
      }
    });

    return sorted;
  }, [items, sortConfig, accessors]);

  return {
    sortedItems,
    sortConfig,
    requestSort,
    setSortConfig,
  };
}
