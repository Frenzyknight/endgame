import Link from "next/link";
import { BrandGlyph } from "@/components/ui/GeometricMark";
import { CONTACT_EMAIL, INSTAGRAM_URL, POLICY_PAGES } from "@/lib/policy";

const SHOP_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#product" },
  { label: "Cart", href: "/cart" },
];

const MORE_LINKS = [
  { label: "Instagram", href: INSTAGRAM_URL, external: true },
  { label: "Contact", href: `mailto:${CONTACT_EMAIL}` },
  { label: "Shipping and delivery", href: "/shipping-delivery" },
  { label: "Returns and refunds", href: "/returns-refunds" },
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms and conditions", href: "/terms-conditions" },
  { label: "Legal notice", href: "/legal-notice" },
];

// Touch POLICY_PAGES so the link set stays aligned with the policy content.
void POLICY_PAGES;

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-ink bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <BrandGlyph />
              <span className="text-xl font-black uppercase tracking-tighter">
                Endgame Sling
              </span>
            </div>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-paper/70">
              Premium, modular everyday carry. Hand-knotted from heavy-duty
              Para-Max cord in Seattle. Built for matchdays and life on the move.
            </p>
          </div>

          <FooterColumn title="Shop">
            {SHOP_LINKS.map((link) => (
              <FooterLink key={link.label} {...link} />
            ))}
          </FooterColumn>

          <FooterColumn title="More">
            {MORE_LINKS.map((link) => (
              <FooterLink key={link.label} {...link} />
            ))}
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t-2 border-paper/20 pt-6 text-xs font-bold uppercase tracking-widest text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} Endgame Sling</span>
          <span>Hand-knotted in Seattle, WA</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-bold uppercase tracking-widest text-yellow">
        {title}
      </p>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

function FooterLink({
  label,
  href,
  external,
}: {
  label: string;
  href: string;
  external?: boolean;
}) {
  const classes =
    "w-fit text-sm font-medium text-paper/80 transition-colors hover:text-paper hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper";

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {label}
    </Link>
  );
}
