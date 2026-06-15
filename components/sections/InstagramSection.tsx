import { Camera, ArrowRight } from "lucide-react";
import { INSTAGRAM_URL } from "@/lib/policy";

export function InstagramSection() {
  return (
    <section
      id="instagram"
      className="relative overflow-hidden border-b-4 border-ink bg-blue px-4 py-12 text-paper sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      {/* Decorative geometry */}
      <div className="pointer-events-none absolute -right-10 top-8 h-48 w-48 rounded-full border-4 border-ink opacity-30" />
      <div className="pointer-events-none absolute -left-8 bottom-6 h-32 w-32 rotate-45 border-4 border-ink bg-yellow opacity-30" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-4">
          <span className="inline-flex w-fit items-center gap-2 border-2 border-ink bg-paper px-3 py-1 text-xs font-bold uppercase tracking-widest text-ink">
            <Camera className="h-4 w-4" strokeWidth={2.5} />
            Instagram
          </span>
          <h2 className="max-w-2xl text-4xl font-black uppercase leading-[0.9] tracking-tighter sm:text-5xl">
            Follow the build on Instagram
          </h2>
          <p className="max-w-xl text-lg font-medium leading-relaxed text-paper/90">
            Product shots, behind-the-scenes build notes, order updates, and
            matchday styling all live on the Endgame Sling Instagram page.
          </p>
        </div>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="press inline-flex shrink-0 items-center gap-3 border-2 border-ink bg-yellow px-8 py-4 text-base font-bold uppercase tracking-wider text-ink shadow-hard lg:border-4"
        >
          Visit @endgamesling
          <ArrowRight className="h-5 w-5" strokeWidth={3} />
        </a>
      </div>
    </section>
  );
}
