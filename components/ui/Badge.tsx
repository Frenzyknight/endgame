import { cn } from "@/lib/cn";

type Tone = "black" | "red" | "blue" | "yellow" | "white";

const TONE: Record<Tone, string> = {
  black: "bg-ink text-paper",
  red: "bg-red text-paper",
  blue: "bg-blue text-paper",
  yellow: "bg-yellow text-ink",
  white: "bg-paper text-ink",
};

interface BadgeProps {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}

export function Badge({ children, tone = "black", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border-2 border-ink px-3 py-1 text-xs font-bold uppercase tracking-widest",
        TONE[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
