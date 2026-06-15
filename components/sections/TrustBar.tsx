const STATS = [
  { value: "100%", label: "Hand-knotted in Seattle" },
  { value: "Para-Max", label: "Heavy-duty cord" },
  { value: "Modular", label: "Interchangeable hardware" },
  { value: "Stadium", label: "Approved clear pouch" },
];

export function TrustBar() {
  return (
    <section className="border-b-4 border-ink bg-yellow">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 divide-y-2 divide-ink border-2 border-ink bg-paper sm:grid-cols-2 sm:divide-y-2 lg:grid-cols-4 lg:divide-x-2 lg:divide-y-0">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-1 px-6 py-8 text-center"
            >
              <span className="text-3xl font-black uppercase tracking-tighter text-blue lg:text-4xl">
                {stat.value}
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-ink/70">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
