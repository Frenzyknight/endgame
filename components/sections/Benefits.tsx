import { Lock, Layers, Zap, ShieldCheck } from "lucide-react";

const BENEFITS = [
  {
    icon: Lock,
    title: "Locked across your chest",
    body: "Custom metal hardware keeps your phone and essentials secured and out of the way.",
  },
  {
    icon: Layers,
    title: "Modular by design",
    body: "Interchangeable attachments let your sling grow from minimalist to full matchday loadout.",
  },
  {
    icon: Zap,
    title: "Breeze through security",
    body: "Stadium-approved clear pouch and hands-free design get you to your seat faster.",
  },
  {
    icon: ShieldCheck,
    title: "Built to last",
    body: "Hand-knotted from heavy-duty Para-Max cord. Premium materials, honest construction.",
  },
];

export function Benefits() {
  return (
    <section className="relative overflow-hidden border-b-4 border-ink bg-red px-4 py-12 text-paper sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4">
          <span className="inline-flex w-fit items-center border-2 border-ink bg-ink px-3 py-1 text-xs font-bold uppercase tracking-widest text-paper">
            Why Endgame
          </span>
          <h2 className="max-w-3xl text-4xl font-black uppercase leading-[0.9] tracking-tighter sm:text-5xl lg:text-6xl">
            Engineered for the main event
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="flex flex-col gap-4 border-2 border-ink bg-paper p-6 text-ink shadow-hard-md lg:border-4"
            >
              <span className="flex h-12 w-12 items-center justify-center border-2 border-ink bg-yellow lg:border-4">
                <Icon className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold uppercase tracking-tight">
                {title}
              </h3>
              <p className="text-sm font-medium leading-relaxed text-ink/80">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
