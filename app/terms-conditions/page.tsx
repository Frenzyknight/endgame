import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";
import { POLICY_PAGES } from "@/lib/policy";

const page = POLICY_PAGES["terms-conditions"];

export const metadata: Metadata = {
  title: `${page.title} — Endgame Sling`,
  description: page.intro,
};

export default function TermsConditionsPage() {
  return <PolicyLayout page={page} />;
}
