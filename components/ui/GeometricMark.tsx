import { cn } from "@/lib/cn";

export type Shape = "circle" | "square" | "triangle";

const COLOR_CLASS = {
  red: "bg-red",
  blue: "bg-blue",
  yellow: "bg-yellow",
  black: "bg-ink",
  white: "bg-paper",
} as const;

export type MarkColor = keyof typeof COLOR_CLASS;

interface GeometricMarkProps {
  shape: Shape;
  color?: MarkColor;
  className?: string;
  bordered?: boolean;
}

/* A pure-geometry decoration: circle, square (optionally rotated), or triangle. */
export function GeometricMark({
  shape,
  color = "red",
  className,
  bordered = false,
}: GeometricMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block",
        COLOR_CLASS[color],
        bordered && "border-2 border-ink",
        shape === "circle" && "rounded-full",
        shape === "square" && "rounded-none",
        shape === "triangle" && "rounded-none clip-triangle",
        className,
      )}
    />
  );
}

/* The three-shape brand lockup used in the header and footer. */
export function BrandGlyph({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-1", className)} aria-hidden="true">
      <span className="h-4 w-4 rounded-full bg-red border-2 border-ink" />
      <span className="h-4 w-4 rounded-none bg-blue border-2 border-ink" />
      <span className="h-4 w-4 rounded-none bg-yellow border-2 border-ink clip-triangle" />
    </span>
  );
}
