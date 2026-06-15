import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "red" | "blue" | "yellow" | "outline" | "ghost";
type Shape = "square" | "pill";
type Size = "md" | "lg";

const VARIANT: Record<Variant, string> = {
  red: "bg-red text-paper border-2 border-ink shadow-hard hover:bg-red/90",
  blue: "bg-blue text-paper border-2 border-ink shadow-hard hover:bg-blue/90",
  yellow: "bg-yellow text-ink border-2 border-ink shadow-hard hover:bg-yellow/90",
  outline: "bg-paper text-ink border-2 border-ink shadow-hard hover:bg-muted",
  ghost: "border-none text-ink hover:bg-muted shadow-none",
};

const SIZE: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const BASE =
  "press inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ink disabled:opacity-40 disabled:cursor-not-allowed disabled:active:translate-x-0 disabled:active:translate-y-0";

interface StyleProps {
  variant?: Variant;
  shape?: Shape;
  size?: Size;
}

function buttonClasses(
  { variant = "red", shape = "square", size = "md" }: StyleProps,
  className?: string,
) {
  return cn(
    BASE,
    VARIANT[variant],
    SIZE[size],
    shape === "pill" ? "rounded-full" : "rounded-none",
    className,
  );
}

type ButtonProps = StyleProps &
  React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant,
  shape,
  size,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={buttonClasses({ variant, shape, size }, className)}
      {...rest}
    >
      {children}
    </button>
  );
}

type LinkButtonProps = StyleProps &
  Omit<React.ComponentProps<typeof Link>, "className"> & {
    className?: string;
  };

export function LinkButton({
  variant,
  shape,
  size,
  className,
  children,
  ...rest
}: LinkButtonProps) {
  return (
    <Link className={buttonClasses({ variant, shape, size }, className)} {...rest}>
      {children}
    </Link>
  );
}
