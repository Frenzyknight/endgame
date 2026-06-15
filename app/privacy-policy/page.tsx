import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";
import { POLICY_PAGES } from "@/lib/policy";

const page = POLICY_PAGES["privacy-policy"];

export const metadata: Metadata = {
  title: `${page.title} — Endgame Sling`,
  description: page.intro,
};

export default function PrivacyPolicyPage() {
  return <PolicyLayout page={page} />;
}
