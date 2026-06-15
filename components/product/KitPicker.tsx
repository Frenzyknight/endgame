"use client";

import { KIT_ORDER, KitKey, KITS } from "@/lib/store";
import { cn } from "@/lib/cn";

const ACCENTS: Record<KitKey, string> = {
  core: "bg-red",
  edc: "bg-blue",
  matchday: "bg-yellow",
};

export function KitPicker({
  selected,
  onSelect,
}: {
  selected: KitKey;
  onSelect: (kit: KitKey) => void;
}) {
  return (
    <div role="tablist" aria-label="Select product kit" className="flex flex-col gap-3">
      {KIT_ORDER.map((key) => {
        const kit = KITS[key];
        const isActive = key === selected;
        return (
          <button
            key={key}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onSelect(key)}
            className={cn(
              "press group relative flex flex-col gap-2 border-2 border-ink p-4 text-left lg:border-4",
              isActive
                ? "bg-paper shadow-hard"
                : "bg-paper/60 shadow-hard-sm hover:bg-paper",
            )}
          >
            <span
              className={cn(
                "absolute left-0 top-0 h-full w-2 border-r-2 border-ink",
                ACCENTS[key],
                !isActive && "opacity-30",
              )}
              aria-hidden="true"
            />
            <span className="flex items-center justify-between gap-3 pl-3">
              <span className="text-base font-bold uppercase tracking-wide">
                {kit.shortName}
              </span>
              <span className="shrink-0 border-2 border-ink bg-ink px-2 py-0.5 text-sm font-bold text-paper">
                {kit.price.replace(".00", "")}
              </span>
            </span>
            <span className="pl-3 text-sm font-medium leading-relaxed text-ink/80">
              {kit.summary}
            </span>
            <span className="pl-3 text-xs font-medium leading-relaxed text-ink/60">
              {kit.includes}
            </span>
          </button>
        );
      })}
    </div>
  );
}
