"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  question: string;
  answer: string;
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-4">
      {items.map((item, index) => (
        <AccordionRow
          key={item.question}
          item={item}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </div>
  );
}

function AccordionRow({
  item,
  isOpen,
  onToggle,
}: {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = useId();

  return (
    <div className="border-2 lg:border-4 border-ink shadow-hard bg-paper">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={cn(
          "flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink",
          isOpen ? "bg-red text-paper" : "bg-paper text-ink hover:bg-muted",
        )}
      >
        <span className="text-lg font-bold uppercase tracking-wide">
          {item.question}
        </span>
        <ChevronDown
          className={cn(
            "h-6 w-6 shrink-0 transition-transform duration-300 ease-out",
            isOpen && "rotate-180",
          )}
          strokeWidth={3}
          aria-hidden="true"
        />
      </button>
      <div
        id={panelId}
        className={cn(
          "grid transition-all duration-300 ease-out",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="border-t-2 lg:border-t-4 border-ink bg-faq px-5 py-4 text-base font-medium leading-relaxed text-ink">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
