import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { POLICY_ORDER, POLICY_PAGES, PolicyPage } from "@/lib/policy";
import { cn } from "@/lib/cn";

export function PolicyLayout({ page }: { page: PolicyPage }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        {/* Sidebar nav across the policy pages */}
        <aside className="h-fit lg:sticky lg:top-28">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-ink/50">
            Policies
          </p>
          <nav className="flex flex-col border-2 border-ink bg-paper shadow-hard lg:border-4">
            {POLICY_ORDER.map((slug) => {
              const item = POLICY_PAGES[slug];
              const isCurrent = slug === page.slug;
              return (
                <Link
                  key={slug}
                  href={`/${slug}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between gap-2 border-b-2 border-ink px-4 py-3 text-sm font-bold uppercase tracking-wide transition-colors last:border-b-0",
                    isCurrent
                      ? "bg-blue text-paper"
                      : "bg-paper text-ink hover:bg-muted",
                  )}
                >
                  {item.title}
                  {isCurrent && <ArrowRight className="h-4 w-4" strokeWidth={3} />}
                </Link>
              );
            })}
          </nav>
        </aside>

        <article className="flex flex-col gap-8">
          <header className="flex flex-col gap-4 border-b-4 border-ink pb-8">
            <span className="inline-flex w-fit items-center border-2 border-ink bg-yellow px-3 py-1 text-xs font-bold uppercase tracking-widest text-ink">
              Legal
            </span>
            <h1 className="text-4xl font-black uppercase leading-[0.9] tracking-tighter sm:text-5xl lg:text-6xl">
              {page.title}
            </h1>
            <p className="max-w-2xl text-lg font-medium leading-relaxed text-ink/80">
              {page.intro}
            </p>
          </header>

          <div className="flex flex-col gap-8">
            {page.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-3">
                <h2 className="flex items-center gap-3 text-2xl font-bold uppercase tracking-tight">
                  <span
                    className="h-4 w-4 shrink-0 rounded-none bg-red"
                    aria-hidden="true"
                  />
                  {section.heading}
                </h2>
                <div className="flex flex-col gap-2 border-l-4 border-ink pl-5">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base font-medium leading-relaxed text-ink/80"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
