"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandGlyph } from "@/components/ui/GeometricMark";
import { CartBadge } from "@/components/ui/CartBadge";
import { INSTAGRAM_URL } from "@/lib/policy";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { label: "Products", href: "/#product" },
  { label: "Instagram", href: INSTAGRAM_URL, external: true },
  { label: "Contact", href: "mailto:endgamesling@gmail.com" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-ink bg-background">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ink"
        >
          <BrandGlyph />
          <span className="text-lg font-black uppercase tracking-tighter sm:text-xl">
            Endgame Sling
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.label} {...link} />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <CartBadge />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="press inline-flex h-11 w-11 items-center justify-center border-2 border-ink bg-paper shadow-hard-sm hover:bg-yellow md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={2.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2.5} />
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t-2 border-ink bg-background md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                {...link}
                onClick={() => setMenuOpen(false)}
                className="border-b-2 border-ink/10 py-3"
              />
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({
  label,
  href,
  external,
  onClick,
  className,
}: {
  label: string;
  href: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const classes = cn(
    "text-sm font-bold uppercase tracking-widest text-ink transition-colors hover:text-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink",
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        onClick={onClick}
        className={classes}
      >
        {label}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      {label}
    </Link>
  );
}
