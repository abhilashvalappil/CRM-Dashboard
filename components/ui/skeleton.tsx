import { cn } from "@/lib/utils";

/**
 * Skeleton Component
 * Renders an animated pulse placeholder element.
 */
function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted/70", className)}
      {...props}
    />
  );
}

export { Skeleton };
