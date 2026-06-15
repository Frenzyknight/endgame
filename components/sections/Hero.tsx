import { LinkButton } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="border-b-4 border-ink bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2">
        {/* Left: stark black headline panel */}
        <div className="flex flex-col justify-center gap-6 border-b-4 border-ink px-4 py-14 sm:px-6 sm:py-20 lg:border-b-0 lg:border-r-4 lg:px-10 lg:py-28">
          <span className="inline-flex w-fit items-center gap-2 border-2 border-ink bg-yellow px-3 py-1 text-xs font-bold uppercase tracking-widest text-ink">
            Hand-knotted in Seattle
          </span>
          <h1 className="text-5xl font-black uppercase leading-[0.85] tracking-tighter sm:text-6xl lg:text-8xl">
            Go
            <br />
            Hands-Free
            <br />
            <span className="text-red">On Matchday</span>
          </h1>
          <p className="max-w-md text-lg font-medium leading-relaxed text-ink/80">
            A premium, modular crossbody system. Lock your phone and gear across
            your chest, breeze through security, and keep your hands free for the
            main event.
          </p>
          <div className="flex flex-wrap gap-4">
            <LinkButton href="/#product" variant="red" size="lg">
              Shop the kits
            </LinkButton>
            <LinkButton href="/#how" variant="outline" size="lg">
              How it works
            </LinkButton>
          </div>
        </div>

        {/* Right: blue color-blocked geometric composition */}
        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-blue px-6 py-16 lg:min-h-[640px]">
          {/* Overlapping circle */}
          <div className="absolute left-8 top-10 h-40 w-40 rounded-full border-4 border-ink bg-yellow lg:h-56 lg:w-56" />
          {/* Rotated square */}
          <div className="absolute bottom-12 right-10 h-36 w-36 rotate-45 border-4 border-ink bg-red lg:h-52 lg:w-52" />
          {/* Centered square with triangle */}
          <div className="relative flex h-44 w-44 items-center justify-center border-4 border-ink bg-paper shadow-hard-lg lg:h-64 lg:w-64">
            <span className="h-24 w-24 border-4 border-ink bg-blue clip-triangle lg:h-36 lg:w-36" />
          </div>
          {/* Small accent circle */}
          <div className="absolute right-1/3 top-12 h-10 w-10 rounded-full border-4 border-ink bg-paper" />
        </div>
      </div>
    </section>
  );
}
