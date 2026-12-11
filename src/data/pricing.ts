// Pricing: the plans, in one place, so prices and allowances can change after the founders' review without touching
// the page. Draft (Dec 2026): an initial proposal for Pete and Andy, not final commercial terms. Nothing here is
// connected to payment processing; the plan buttons go to Getting started. Money on the site is in US dollars.
// These are the early adopter prices (Andy, Dec 2026): they may rise later. The homepage's announcement refers to them.
// Inference allowances aren't set yet, so the plans describe them in words, not numbers.
export interface Plan {
  id: string;
  name: string;
  description: string;
  from?: boolean; // "From" before the price: the Team price is a starting point, scaled to storage and inference.
  price: string;
  unit: string;
  cta: { label: string; href: string };
  listHead: string;
  features: string[];
}

export const storage = { individual: "5 GB", team: "25 GB" };

export const plans: Plan[] = [
  {
    id: "individual",
    name: "Individual",
    description: "For people working with their own AI agents.",
    price: "$49.95",
    unit: "USD / month",
    cta: { label: "Get started", href: "/learn/getting-started" },
    listHead: "What's included",
    features: [
      "The full Ambulando application.",
      "Your own AI agents.",
      "Included private AI inference credits.",
      `${storage.individual} of hosted storage.`,
      "Desktop and mobile access.",
      "Custom apps, skills and Loops.",
      "Shared workspaces.",
    ],
  },
  {
    id: "team",
    name: "Team",
    description: "For teams working alongside their AI agents.",
    from: true,
    price: "$149.95",
    unit: "USD / month",
    cta: { label: "Get your team started", href: "/learn/getting-started" },
    listHead: "Everything in Individual, plus:",
    features: [
      `${storage.team} of hosted storage.`,
      "A larger private AI inference allowance.",
      "Allocate AI credits to team members.",
      "Centralised billing.",
      "Manage team storage and usage.",
      "Purchase additional credits and storage for your team.",
    ],
  },
];
