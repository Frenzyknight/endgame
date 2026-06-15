import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionDivider";
import { LinkButton } from "@/components/ui/Button";
import { KIT_ORDER, KITS, KitKey } from "@/lib/store";
import { cn } from "@/lib/cn";

const FEATURES: Record<KitKey, string[]> = {
  core: [
    "The Endgame Sling base",
    "Universal phone tether tab",
    "Secure S-Biner key lock",
  ],
  edc: [
    "Everything in the Core Kit",
    "Carbon-fiber hard-shell wallet",
    "Holds up to 6 cards",
  ],
  matchday: [
    "Everything in the EDC Kit",
    "Stadium-approved clear pouch",
    "Heavy-duty crossbody strap",
  ],
};

const ACCENT: Record<KitKey, string> = {
  core: "bg-red",
  edc: "bg-blue",
  matchday: "bg-yellow",
};

export function KitComparison() {
  return (
    <section className="border-b-4 border-ink bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="The kits"
          title={<>Build your carry</>}
          description="Three modular kits, each building on the last. Pick the loadout that matches your day."
          align="center"
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-3">
          {KIT_ORDER.map((key) => {
            const kit = KITS[key];
            const featured = key === "edc";
            return (
              <div
                key={key}
                className={cn(
                  "relative flex flex-col gap-6 border-2 border-ink bg-paper p-6 shadow-hard-md transition-transform duration-200 ease-out hover:-translate-y-2 lg:border-4 lg:p-8 lg:shadow-hard-lg",
                  featured && "lg:-translate-y-4 lg:hover:-translate-y-6",
                )}
              >
                <span
                  className={cn(
                    "absolute right-4 top-4 h-5 w-5 border-2 border-ink",
                    ACCENT[key],
                    key === "core" && "rounded-full",
                    key === "matchday" && "clip-triangle",
                  )}
                  aria-hidden="true"
                />
                {featured && (
                  <span className="absolute -top-4 left-6 border-2 border-ink bg-blue px-3 py-1 text-xs font-bold uppercase tracking-widest text-paper">
                    Most popular
                  </span>
                )}

                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-bold uppercase tracking-tight">
                    {kit.shortName}
                  </h3>
                  <p className="text-4xl font-black tracking-tighter">
                    {kit.price.replace(".00", "")}
                  </p>
                  <p className="text-sm font-medium leading-relaxed text-ink/70">
                    {kit.summary}
                  </p>
                </div>

                <ul className="flex flex-col gap-3 border-t-2 border-ink pt-5">
                  {FEATURES[key].map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-yellow">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-sm font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                <LinkButton
                  href="/#product"
                  variant={featured ? "blue" : "outline"}
                  className="mt-auto w-full"
                >
                  Choose {kit.shortName.split(" ")[0]}
                </LinkButton>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
