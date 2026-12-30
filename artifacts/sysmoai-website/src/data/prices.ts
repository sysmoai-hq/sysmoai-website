/**
 * The two prices the owner approved (2026-12-30), in one place. The service
 * pages, /pricing, /faq, search descriptions and structured data all read them
 * from here. public/llms.txt is plain text, so change it by hand: the build
 * stops while it does not give the same price.
 */
export interface FixedPrice {
  amount: number;
  currency: 'BDT';
  /** What the amount buys, in one line. Used in the structured data. */
  covers: string;
}

const PRICES = {
  'build-sprint': {
    amount: 24999,
    currency: 'BDT',
    covers: 'One standard workflow, up to two connected tools, tested on five of your real examples',
  },
  'executive-ai-training': {
    amount: 35000,
    currency: 'BDT',
    covers: 'One half-day session at your office in Dhaka, for up to 15 people',
  },
} satisfies Record<string, FixedPrice>;

export const priceFor = (slug: string): FixedPrice | undefined => (PRICES as Record<string, FixedPrice>)[slug];

/** "BDT 35,000" */
export const priceLabel = (p: FixedPrice) => `${p.currency} ${p.amount.toLocaleString('en-US')}`;

export const BUILD_SPRINT_PRICE = priceLabel(PRICES['build-sprint']);
export const TEAM_TRAINING_PRICE = priceLabel(PRICES['executive-ai-training']);
