import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";
import { POLICY_PAGES } from "@/lib/policy";

const page = POLICY_PAGES["shipping-delivery"];

export const metadata: Metadata = {
  title: `${page.title} — Endgame Sling`,
  description: page.intro,
};

export default function ShippingDeliveryPage() {
  return <PolicyLayout page={page} />;
}
