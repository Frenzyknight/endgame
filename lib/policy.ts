export type PolicySlug =
  | "shipping-delivery"
  | "returns-refunds"
  | "privacy-policy"
  | "terms-conditions"
  | "legal-notice";

export interface PolicySection {
  heading: string;
  paragraphs: string[];
}

export interface PolicyPage {
  slug: PolicySlug;
  title: string;
  intro: string;
  sections: PolicySection[];
}

export const POLICY_PAGES: Record<PolicySlug, PolicyPage> = {
  "shipping-delivery": {
    slug: "shipping-delivery",
    title: "Shipping and delivery",
    intro:
      "Thanks for supporting our small-batch local launch. We are keeping fulfillment simple, local, and clear so you know what to expect at checkout.",
    sections: [
      {
        heading: "Processing time",
        paragraphs: [
          "Orders are processed and packed within 2-3 business days.",
          "Pickup orders follow the time slot you selected at checkout. 1 day local delivery orders are handed off after payment, address verification, and delivery scheduling.",
        ],
      },
      {
        heading: "Delivery and shipping",
        paragraphs: [
          "Because this is a local-first launch, we currently offer Seattle-area pickup windows and 1 day local delivery within 10 miles of Judkins Park where available.",
          "Any delivery fee is shown before you pay, and Square sends the receipt automatically after checkout.",
          "If 1 day local delivery is selected, the order is routed after payment and fulfillment details are available.",
        ],
      },
      {
        heading: "Tracking and damages",
        paragraphs: [
          "Tracking links will appear when the delivery provider returns one.",
          "If your item arrives damaged, please email endgamesling@gmail.com with photos of the packaging and product so we can help.",
        ],
      },
    ],
  },
  "returns-refunds": {
    slug: "returns-refunds",
    title: "Returns and refunds",
    intro:
      "Because this is a limited, small-batch release, our policy is designed to keep orders simple while still taking care of genuine issues.",
    sections: [
      {
        heading: "All sales final",
        paragraphs: [
          "We do not accept standard returns or exchanges for change-of-mind purchases.",
          "Please review your kit selection and delivery method carefully before checkout.",
        ],
      },
      {
        heading: "Defects and craftsmanship issues",
        paragraphs: [
          "If your gear arrives with a structural defect or manufacturing issue, contact endgamesling@gmail.com within 14 days of delivery.",
          "Include your order number, a short description, and photos of the issue.",
          "We will review the situation and arrange a repair, replacement, or refund when appropriate.",
        ],
      },
    ],
  },
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy policy",
    intro:
      "We value your privacy and only collect the information needed to process and support your order.",
    sections: [
      {
        heading: "Information collection",
        paragraphs: [
          "When you purchase from our shop, we collect the details you give us such as your name, email address, delivery address, and billing information needed to fulfill your order.",
        ],
      },
      {
        heading: "Payment security",
        paragraphs: [
          "Payments are processed through Square's secure checkout flow. We do not store your full card number on this site.",
        ],
      },
      {
        heading: "Data sharing",
        paragraphs: [
          "We share order details only with third-party services needed to complete payment, shipping, and delivery.",
          "We do not sell your personal information.",
        ],
      },
    ],
  },
  "terms-conditions": {
    slug: "terms-conditions",
    title: "Terms and conditions",
    intro:
      "These terms cover how this small-batch storefront works, what to expect from product listings, and how orders are handled.",
    sections: [
      {
        heading: "Limited quantities",
        paragraphs: [
          "Items are available in small batches and may sell out quickly. We reserve the right to limit quantities or cancel orders if inventory is inaccurate.",
        ],
      },
      {
        heading: "Product accuracy",
        paragraphs: [
          "We work hard to show colors, textures, and details accurately, but hand-finished materials and device screens can create small visual differences.",
        ],
      },
      {
        heading: "Order flow and fulfillment",
        paragraphs: [
          "Orders are placed through Square checkout, receipts are sent by Square, and delivery orders may be routed to a local courier for last-mile handling.",
          "By placing an order, you agree that the delivery method you select may affect processing, address collection, and handoff timing.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "All brand assets, images, copy, and product designs on this site belong to Endgame Sling and may not be reproduced without permission.",
        ],
      },
    ],
  },
  "legal-notice": {
    slug: "legal-notice",
    title: "Legal notice",
    intro:
      "This page gives the basic contact and business details for the Endgame Sling storefront.",
    sections: [
      {
        heading: "Contact",
        paragraphs: [
          "Contact email: endgamesling@gmail.com",
          "For order support, please include your order number and a brief description of the issue.",
        ],
      },
      {
        heading: "Business details",
        paragraphs: [
          "Endgame Sling is managed and shipped from Seattle, Washington, USA.",
          "This storefront currently supports the local launch flow built around Square checkout, with local courier handling used for eligible delivery orders.",
        ],
      },
    ],
  },
};

export const POLICY_ORDER: PolicySlug[] = [
  "shipping-delivery",
  "returns-refunds",
  "privacy-policy",
  "terms-conditions",
  "legal-notice",
];

export const INSTAGRAM_URL = "https://www.instagram.com/endgamesling/";
export const CONTACT_EMAIL = "endgamesling@gmail.com";
