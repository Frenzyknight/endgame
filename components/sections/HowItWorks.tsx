import { SectionHeading } from "@/components/ui/SectionDivider";

const STEPS = [
  {
    title: "Pick your kit",
    body: "Choose Core, EDC, or Matchday based on how much you carry. Every kit builds on the last.",
  },
  {
    title: "Knotted to order",
    body: "Each sling is hand-knotted from heavy-duty Para-Max cord in Seattle with custom metal hardware.",
  },
  {
    title: "Carry hands-free",
    body: "Lock your phone, cards, and keys across your chest. Always in reach, never in the way.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how"
      className="border-b-4 border-ink bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="How it works"
          title={<>Three steps to hands-free</>}
          description="No app, no fuss. The Endgame Sling is built for life in the stands and on the move."
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, index) => (
            <div
              key={step.title}
              className="relative flex flex-col gap-4 border-2 border-ink bg-paper p-6 shadow-hard-md lg:border-4 lg:p-8"
            >
              <div className="flex h-16 w-16 rotate-45 items-center justify-center border-2 border-ink bg-red lg:border-4">
                <span className="-rotate-45 text-2xl font-black text-paper">
                  {index + 1}
                </span>
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight">
                {step.title}
              </h3>
              <p className="text-base font-medium leading-relaxed text-ink/80">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
