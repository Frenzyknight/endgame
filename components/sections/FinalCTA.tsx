import { LinkButton } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-b-4 border-ink bg-yellow px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
      {/* Large decorative shapes at low opacity */}
      <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full border-4 border-ink opacity-50" />
      <div className="pointer-events-none absolute -bottom-20 -right-16 h-72 w-72 rotate-45 border-4 border-ink bg-red opacity-50" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
        <h2 className="text-4xl font-black uppercase leading-[0.85] tracking-tighter sm:text-6xl lg:text-7xl">
          Free your hands.
          <br />
          <span className="text-blue">Keep your gear.</span>
        </h2>
        <p className="max-w-xl text-lg font-medium leading-relaxed text-ink/80">
          Hand-knotted in Seattle, built for the stands. Lock in your kit and
          carry hands-free this matchday.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <LinkButton href="/#product" variant="red" size="lg">
            Shop the kits
          </LinkButton>
          <LinkButton href="/cart" variant="outline" size="lg">
            View cart
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
