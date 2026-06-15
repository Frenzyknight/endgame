import { cn } from "@/lib/cn";

/* A labeled section header in the Bauhaus poster idiom. */
interface SectionHeadingProps {
  label?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  const isLight = tone === "light";
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {label && (
        <span
          className={cn(
            "inline-flex w-fit items-center border-2 border-ink px-3 py-1 text-xs font-bold uppercase tracking-widest",
            isLight ? "bg-ink text-paper" : "bg-ink text-paper",
          )}
        >
          {label}
        </span>
      )}
      <h2
        className={cn(
          "text-4xl font-black uppercase leading-[0.9] tracking-tighter sm:text-5xl lg:text-6xl",
          isLight ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-2xl text-base font-medium leading-relaxed lg:text-lg",
            align === "center" && "mx-auto",
            isLight ? "text-paper/90" : "text-ink/80",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
