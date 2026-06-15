import { SectionHeading } from "@/components/ui/SectionDivider";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";

const FAQ_ITEMS: AccordionItem[] = [
  {
    question: "What is the Endgame Sling made of?",
    answer:
      "Each sling is hand-knotted from heavy-duty Para-Max cord in Seattle and finished with custom metal hardware for a secure, premium carry.",
  },
  {
    question: "How is it modular?",
    answer:
      "Start with the Core Kit and add interchangeable attachments. The EDC Kit adds a hard-shell card wallet, and the Matchday Kit adds a stadium-approved clear crossbody pouch.",
  },
  {
    question: "Will it get me through stadium security?",
    answer:
      "The Matchday Kit includes a stadium-approved clear pouch, and the hands-free design is built to help you breeze through the gates.",
  },
  {
    question: "Where do you ship from?",
    answer:
      "Everything is managed and shipped from Seattle, Washington. We currently focus on Seattle-area pickup windows and 1 day local delivery where available.",
  },
  {
    question: "What is your return policy?",
    answer:
      "Because this is a limited, small-batch release, all sales are final for change-of-mind purchases. We do take care of genuine defects within 14 days of delivery.",
  },
];

export function FAQ() {
  return (
    <section className="border-b-4 border-ink bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <SectionHeading
          label="FAQ"
          title={<>Questions, answered</>}
          description="Everything you need to know before you carry."
        />
        <Accordion items={FAQ_ITEMS} />
      </div>
    </section>
  );
}
