"use client";

import React from "react";
import {
  DndContext,
  closestCenter,
  SensorDescriptor,
  SensorOptions,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

interface SortableTableBodyProps {
  items: string[];
  sensors: SensorDescriptor<SensorOptions>[];
  onDragEnd: (event: DragEndEvent) => void;
  children: React.ReactNode;
}

/**
 * Reusable DndContext and SortableContext wrapper component for table bodies.
 * Keeps drag-and-drop provider setup modular and separated from table layout.
 */
export function SortableTableBody({
  items,
  sensors,
  onDragEnd,
  children,
}: SortableTableBodyProps) {
  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={onDragEnd}
    >
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        <tbody className="divide-y divide-border/60">{children}</tbody>
      </SortableContext>
    </DndContext>
  );
}
