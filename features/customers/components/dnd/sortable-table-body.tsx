"use client";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

interface SortableTableBodyProps {
  items: string[];
  children: React.ReactNode;
}

/**
 * Reusable SortableContext wrapper component for table bodies.
 * Keeps sortable context setup modular and separated from table layout.
 */
export function SortableTableBody({
  items,
  children,
}: SortableTableBodyProps) {
  return (
    <SortableContext items={items} strategy={verticalListSortingStrategy}>
      <tbody className="divide-y divide-border/60">{children}</tbody>
    </SortableContext>
  );
}
