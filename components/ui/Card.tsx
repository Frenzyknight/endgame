import { cn } from "@/lib/cn";
import { GeometricMark, MarkColor, Shape } from "@/components/ui/GeometricMark";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  /* Corner geometric decoration */
  markShape?: Shape;
  markColor?: MarkColor;
  hover?: boolean;
}

export function Card({
  children,
  className,
  markShape,
  markColor = "red",
  hover = true,
}: CardProps) {
  return (
    <div
      className={cn(
        "relative bg-paper border-2 lg:border-4 border-ink shadow-hard-md lg:shadow-hard-lg",
        hover && "transition-transform duration-200 ease-out hover:-translate-y-1",
        className,
      )}
    >
      {markShape && (
        <GeometricMark
          shape={markShape}
          color={markColor}
          className="absolute right-3 top-3 h-4 w-4"
        />
      )}
      {children}
    </div>
  );
}
