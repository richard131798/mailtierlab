export const MILESTONES = [
  500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000,
] as const;

export type Milestone = (typeof MILESTONES)[number];

export type PlatformId =
  | 'beehiiv'
  | 'kit'
  | 'mailchimp'
  | 'klaviyo'
  | 'mailerlite'
  | 'brevo'
  | 'substack'
  | 'ghost';

export interface PlatformTierBracket {
  maxSubs: number;
  monthlyUsd: number;
}

export interface PlatformSpec {
  id: PlatformId;
  name: string;
  shortName: string;
  planName: string;
  affiliateSlug: string;
  color: string;
  freeTierLimit: number;
  freeTierNote: string;
  annualDiscountPct: number;
  paidRevCutPct: number; // Incremental platform fee above standard Stripe 2.9% + $0.30
  billsUnsubscribed: boolean;
  sendCapNote: string;
  automationsRating: string;
  adNetworkRating: string;
  paidTiersRating: string;
  trapLabel: string;
  hiddenTrap: string;
  bestUse: string;
  skipIf: string;
  milestonePrices: Record<Milestone, number>;
  brackets: PlatformTierBracket[];
}

export const PLATFORMS: PlatformSpec[] = [
  {
    id: 'beehiiv',
    name: 'beehiiv',
    shortName: 'beehiiv',
    planName: 'Scale',
    affiliateSlug: 'beehiiv',
    color: '#818CF8',
    freeTierLimit: 2500,
    freeTierNote: 'Free Launch tier up to 2,500 subs (no automations or Ad Network)',
    annualDiscountPct: 14,
    paidRevCutPct: 0,
    billsUnsubscribed: false,
    sendCapNote: 'Unlimited monthly sends',
    automationsRating: 'Native (Scale+)',
    adNetworkRating: 'Native Ad Network',
    paidTiersRating: '0% platform fee',
    trapLabel: 'Scale required for automations',
    hiddenTrap:
      'Automations, custom domains, and the native Ad Network require Scale ($49/mo monthly) even below 2,500 subs; lists above 100k move to custom Enterprise pricing.',
    bestUse:
      'Growth-focused newsletters monetizing via sponsorships, Boosts referrals, and 0%-fee paid memberships.',
    skipIf:
      'Skip beehiiv if you run a Shopify store needing deep cart-abandonment flows (use Klaviyo) or sell multi-tier courses requiring complex tag-based funnels (use Kit).',
    milestonePrices: {
      500: 49,
      1000: 49,
      2500: 49,
      5000: 69,
      10000: 99,
      25000: 189,
      50000: 279,
      100000: 439,
      250000: 999,
    },
    brackets: [
      { maxSubs: 1000, monthlyUsd: 49 },
      { maxSubs: 2500, monthlyUsd: 49 },
      { maxSubs: 5000, monthlyUsd: 69 },
      { maxSubs: 10000, monthlyUsd: 99 },
      { maxSubs: 25000, monthlyUsd: 189 },
      { maxSubs: 50000, monthlyUsd: 279 },
      { maxSubs: 75000, monthlyUsd: 369 },
      { maxSubs: 100000, monthlyUsd: 439 },
      { maxSubs: 150000, monthlyUsd: 649 },
      { maxSubs: 250000, monthlyUsd: 999 },
    ],
  },
  {
    id: 'kit',
    name: 'Kit (ConvertKit)',
    shortName: 'Kit',
    planName: 'Creator',
    affiliateSlug: 'kit',
    color: '#CBD5E1',
    freeTierLimit: 10000,
    freeTierNote: 'Free Newsletter tier up to 10k subs (1 sequence, 1 automation, Kit branding)',
    annualDiscountPct: 17,
    paidRevCutPct: 0.6,
    billsUnsubscribed: false,
    sendCapNote: 'Unlimited monthly sends',
    automationsRating: 'Visual Flows',
    adNetworkRating: 'Sponsor Net (Pro)',
    paidTiersRating: '3.5% + 30c (+0.6% cut)',
    trapLabel: 'Pro +40% / 3.5% commerce fee',
    hiddenTrap:
      'Sponsor Network and deliverability reporting require Creator Pro (~40% higher than Creator), and Kit Commerce charges 3.5% + $0.30 (0.6% above raw Stripe).',
    bestUse:
      'Course creators, authors, and solo consultants running tag-based product launch funnels.',
    skipIf:
      'Skip Kit if you publish a daily news digest above 25k subscribers without selling high-margin courses—beehiiv saves $1,200 to $2,800/yr with a stronger built-in ad network.',
    milestonePrices: {
      500: 29,
      1000: 29,
      2500: 49,
      5000: 79,
      10000: 119,
      25000: 199,
      50000: 379,
      100000: 679,
      250000: 1599,
    },
    brackets: [
      { maxSubs: 1000, monthlyUsd: 29 },
      { maxSubs: 3000, monthlyUsd: 49 },
      { maxSubs: 5000, monthlyUsd: 79 },
      { maxSubs: 10000, monthlyUsd: 119 },
      { maxSubs: 15000, monthlyUsd: 149 },
      { maxSubs: 20000, monthlyUsd: 179 },
      { maxSubs: 25000, monthlyUsd: 199 },
      { maxSubs: 35000, monthlyUsd: 259 },
      { maxSubs: 45000, monthlyUsd: 319 },
      { maxSubs: 55000, monthlyUsd: 379 },
      { maxSubs: 75000, monthlyUsd: 499 },
      { maxSubs: 100000, monthlyUsd: 679 },
      { maxSubs: 150000, monthlyUsd: 979 },
      { maxSubs: 250000, monthlyUsd: 1599 },
    ],
  },
  {
    id: 'mailerlite',
    name: 'MailerLite',
    shortName: 'MailerLite',
    planName: 'Growing Biz',
    affiliateSlug: 'mailerlite',
    color: '#6EE7B7',
    freeTierLimit: 1000,
    freeTierNote: 'Free up to 1,000 subs (12,000 monthly emails)',
    annualDiscountPct: 10,
    paidRevCutPct: 0,
    billsUnsubscribed: false,
    sendCapNote: 'Unlimited monthly sends',
    automationsRating: 'Native Builder',
    adNetworkRating: 'None',
    paidTiersRating: '0% (Stripe direct)',
    trapLabel: 'Advanced tier +35% for HTML/multi-trigger',
    hiddenTrap:
      'Growing Business omits custom HTML templates and multi-trigger automations—upgrading to Advanced adds 35% to 50% across every subscriber tier.',
    bestUse:
      'Bootstrapped founders, B2B SaaS teams, and agencies wanting clean deliverability at the lowest flat active-subscriber rate.',
    skipIf:
      'Skip MailerLite if you rely on built-in sponsor marketplaces or cross-promotion referral networks—it offers zero native creator discovery.',
    milestonePrices: {
      500: 10,
      1000: 15,
      2500: 25,
      5000: 39,
      10000: 59,
      25000: 149,
      50000: 289,
      100000: 549,
      250000: 1199,
    },
    brackets: [
      { maxSubs: 500, monthlyUsd: 10 },
      { maxSubs: 1000, monthlyUsd: 15 },
      { maxSubs: 2500, monthlyUsd: 25 },
      { maxSubs: 5000, monthlyUsd: 39 },
      { maxSubs: 10000, monthlyUsd: 59 },
      { maxSubs: 15000, monthlyUsd: 89 },
      { maxSubs: 20000, monthlyUsd: 119 },
      { maxSubs: 25000, monthlyUsd: 149 },
      { maxSubs: 35000, monthlyUsd: 209 },
      { maxSubs: 50000, monthlyUsd: 289 },
      { maxSubs: 75000, monthlyUsd: 429 },
      { maxSubs: 100000, monthlyUsd: 549 },
      { maxSubs: 150000, monthlyUsd: 789 },
      { maxSubs: 250000, monthlyUsd: 1199 },
    ],
  },
  {
    id: 'brevo',
    name: 'Brevo',
    shortName: 'Brevo',
    planName: 'Starter / Biz (4x/mo)',
    affiliateSlug: 'brevo',
    color: '#38BDF8',
    freeTierLimit: 100000,
    freeTierNote: 'Unlimited contacts stored; free plan hard-capped at 300 emails/day',
    annualDiscountPct: 10,
    paidRevCutPct: 0,
    billsUnsubscribed: false,
    sendCapNote: 'Priced by send volume (4x/mo est.)',
    automationsRating: 'Business+ ($18+)',
    adNetworkRating: 'None',
    paidTiersRating: 'External Stripe',
    trapLabel: 'Send-volume cap multiplies on daily sends',
    hiddenTrap:
      'Estimates assume 4 broadcasts/month—switching to a daily 5x/week newsletter multiplies send volume 5x and explodes your monthly cost, plus Starter charges +$12/mo to remove Brevo branding.',
    bestUse:
      'Large dormant CRM lists (25k–250k contacts) sending 1 to 4 campaigns per month alongside transactional SMTP.',
    skipIf:
      'Skip Brevo if you send 3 to 7 emails per week (daily newsletters or heavy onboarding drips)—per-send volume pricing rapidly loses to flat unlimited-send tiers.',
    milestonePrices: {
      500: 9,
      1000: 9,
      2500: 17,
      5000: 29,
      10000: 49,
      25000: 89,
      50000: 189,
      100000: 359,
      250000: 729,
    },
    brackets: [
      { maxSubs: 1250, monthlyUsd: 9 },
      { maxSubs: 2500, monthlyUsd: 17 },
      { maxSubs: 5000, monthlyUsd: 29 },
      { maxSubs: 10000, monthlyUsd: 49 },
      { maxSubs: 15000, monthlyUsd: 65 },
      { maxSubs: 25000, monthlyUsd: 89 },
      { maxSubs: 50000, monthlyUsd: 189 },
      { maxSubs: 75000, monthlyUsd: 279 },
      { maxSubs: 100000, monthlyUsd: 359 },
      { maxSubs: 150000, monthlyUsd: 499 },
      { maxSubs: 250000, monthlyUsd: 729 },
    ],
  },
  {
    id: 'ghost',
    name: 'Ghost(Pro)',
    shortName: 'Ghost',
    planName: 'Creator / Team',
    affiliateSlug: 'ghost',
    color: '#A78BFA',
    freeTierLimit: 0,
    freeTierNote: '14-day trial on managed Ghost(Pro); open-source self-hosting is $0 + VPS',
    annualDiscountPct: 20,
    paidRevCutPct: 0,
    billsUnsubscribed: false,
    sendCapNote: 'Unlimited newsletter sends',
    automationsRating: 'External (Zapier)',
    adNetworkRating: 'None',
    paidTiersRating: '0% platform fee',
    trapLabel: 'No native visual drip automations',
    hiddenTrap:
      'Ghost(Pro) has zero built-in multi-step email drip automation or native ad network; complex lifecycle sequences require external Zapier/Make or a second ESP.',
    bestUse:
      'Paid publications above $1,500/mo MRR and SEO-heavy editorial sites demanding open-source portability and a 0% revenue cut.',
    skipIf:
      'Skip Ghost(Pro) if you need multi-step welcome sequences, behavioral lead scoring, or a built-in sponsor marketplace without maintaining external automation glue.',
    milestonePrices: {
      500: 31,
      1000: 31,
      2500: 50,
      5000: 81,
      10000: 124,
      25000: 249,
      50000: 374,
      100000: 624,
      250000: 1499,
    },
    brackets: [
      { maxSubs: 1000, monthlyUsd: 31 },
      { maxSubs: 2500, monthlyUsd: 50 },
      { maxSubs: 5000, monthlyUsd: 81 },
      { maxSubs: 10000, monthlyUsd: 124 },
      { maxSubs: 15000, monthlyUsd: 165 },
      { maxSubs: 25000, monthlyUsd: 249 },
      { maxSubs: 50000, monthlyUsd: 374 },
      { maxSubs: 75000, monthlyUsd: 499 },
      { maxSubs: 100000, monthlyUsd: 624 },
      { maxSubs: 150000, monthlyUsd: 949 },
      { maxSubs: 250000, monthlyUsd: 1499 },
    ],
  },
  {
    id: 'substack',
    name: 'Substack',
    shortName: 'Substack',
    planName: '0% Base + 10% Paid Cut',
    affiliateSlug: 'substack',
    color: '#F97316',
    freeTierLimit: 250000,
    freeTierNote: 'Free unlimited list hosting; permanent 10% cut on all paid subscriptions',
    annualDiscountPct: 0,
    paidRevCutPct: 10,
    billsUnsubscribed: false,
    sendCapNote: 'Unlimited sends',
    automationsRating: 'None',
    adNetworkRating: 'None (Notes only)',
    paidTiersRating: '10% + Stripe fee',
    trapLabel: '10% perpetual revenue tax',
    hiddenTrap:
      'Takes a permanent 10% cut on paid newsletter revenue forever—at $3,000/mo MRR you forfeit $3,600/yr; at $10,000/mo MRR you forfeit $12,000/yr with zero automation flows or API.',
    bestUse:
      'Zero-budget solo writers under $500/mo paid MRR leveraging Substack Notes and in-app recommendations to reach their first 1,000 readers.',
    skipIf:
      'Skip Substack once paid revenue crosses $800/mo MRR or you require welcome automations, custom SEO architecture, or sponsor ad ops—beehiiv and Ghost(Pro) save thousands annually.',
    milestonePrices: {
      500: 0,
      1000: 0,
      2500: 0,
      5000: 0,
      10000: 0,
      25000: 0,
      50000: 0,
      100000: 0,
      250000: 0,
    },
    brackets: [{ maxSubs: 250000, monthlyUsd: 0 }],
  },
  {
    id: 'mailchimp',
    name: 'Mailchimp',
    shortName: 'Mailchimp',
    planName: 'Standard',
    affiliateSlug: 'mailchimp',
    color: '#E5A94C',
    freeTierLimit: 500,
    freeTierNote: 'Free up to 500 contacts (1,000 monthly sends, no automations)',
    annualDiscountPct: 0,
    paidRevCutPct: 0,
    billsUnsubscribed: true,
    sendCapNote: '12x contact send cap + overage blocks',
    automationsRating: 'Standard+ Journeys',
    adNetworkRating: 'None',
    paidTiersRating: 'External',
    trapLabel: 'Bills unsubscribed contacts (+18% bloat)',
    hiddenTrap:
      'Bills unsubscribed and duplicate contacts across audiences—18% average list bloat pushes a 10,000 active list into the 15,000 tier (+$80/mo = +$960/yr), plus 12x send caps trigger automatic overage blocks.',
    bestUse:
      'Legacy SMB marketing teams locked into older CMS integrations who strictly archive unsubscribed contacts before every billing cycle.',
    skipIf:
      'Skip Mailchimp for any modern newsletter or creator list: unsubscribed contact billing, 0% annual discount, and overage blocks cost 1.7x to 2.5x more than beehiiv or MailerLite.',
    milestonePrices: {
      500: 20,
      1000: 45,
      2500: 60,
      5000: 100,
      10000: 135,
      25000: 310,
      50000: 450,
      100000: 800,
      250000: 2250,
    },
    brackets: [
      { maxSubs: 500, monthlyUsd: 20 },
      { maxSubs: 1500, monthlyUsd: 45 },
      { maxSubs: 2500, monthlyUsd: 60 },
      { maxSubs: 5000, monthlyUsd: 100 },
      { maxSubs: 10000, monthlyUsd: 135 },
      { maxSubs: 15000, monthlyUsd: 215 },
      { maxSubs: 20000, monthlyUsd: 260 },
      { maxSubs: 25000, monthlyUsd: 310 },
      { maxSubs: 30000, monthlyUsd: 345 },
      { maxSubs: 40000, monthlyUsd: 400 },
      { maxSubs: 50000, monthlyUsd: 450 },
      { maxSubs: 75000, monthlyUsd: 685 },
      { maxSubs: 100000, monthlyUsd: 800 },
      { maxSubs: 130000, monthlyUsd: 1190 },
      { maxSubs: 150000, monthlyUsd: 1360 },
      { maxSubs: 200000, monthlyUsd: 1790 },
      { maxSubs: 250000, monthlyUsd: 2250 },
      { maxSubs: 300000, monthlyUsd: 2680 },
    ],
  },
  {
    id: 'klaviyo',
    name: 'Klaviyo',
    shortName: 'Klaviyo',
    planName: 'Email (Active Profiles)',
    affiliateSlug: 'klaviyo',
    color: '#F472B6',
    freeTierLimit: 250,
    freeTierNote: 'Free up to 250 active profiles (500 monthly sends)',
    annualDiscountPct: 0,
    paidRevCutPct: 0,
    billsUnsubscribed: false,
    sendCapNote: '10x active profile send cap',
    automationsRating: 'E-commerce Pro',
    adNetworkRating: 'None',
    paidTiersRating: 'External',
    trapLabel: 'Auto-upgrade billing + 10x send cap',
    hiddenTrap:
      'Enforces automatic monthly tier upgrades whenever active profiles spike—even unengaged cold profiles bill unless manually suppressed—and caps monthly sends at 10x active profiles.',
    bestUse:
      'Shopify and WooCommerce DTC stores generating $50k+/mo where SKU-level cart abandonment and predictive churn flows pay back the high tier curve.',
    skipIf:
      'Skip Klaviyo if you run a media newsletter, B2B digest, or creator list—you will pay $1,800 to $17,040/yr for ecommerce event infrastructure you never monetize.',
    milestonePrices: {
      500: 20,
      1000: 30,
      2500: 60,
      5000: 100,
      10000: 150,
      25000: 400,
      50000: 720,
      100000: 1420,
      250000: 2900,
    },
    brackets: [
      { maxSubs: 500, monthlyUsd: 20 },
      { maxSubs: 1000, monthlyUsd: 30 },
      { maxSubs: 1500, monthlyUsd: 45 },
      { maxSubs: 2500, monthlyUsd: 60 },
      { maxSubs: 5000, monthlyUsd: 100 },
      { maxSubs: 10000, monthlyUsd: 150 },
      { maxSubs: 15000, monthlyUsd: 270 },
      { maxSubs: 20000, monthlyUsd: 375 },
      { maxSubs: 25000, monthlyUsd: 400 },
      { maxSubs: 30000, monthlyUsd: 500 },
      { maxSubs: 40000, monthlyUsd: 600 },
      { maxSubs: 50000, monthlyUsd: 720 },
      { maxSubs: 75000, monthlyUsd: 1050 },
      { maxSubs: 100000, monthlyUsd: 1420 },
      { maxSubs: 150000, monthlyUsd: 1950 },
      { maxSubs: 200000, monthlyUsd: 2400 },
      { maxSubs: 250000, monthlyUsd: 2900 },
      { maxSubs: 300000, monthlyUsd: 3450 },
    ],
  },
];

export const PLATFORM_BY_ID: Record<PlatformId, PlatformSpec> = Object.fromEntries(
  PLATFORMS.map((p) => [p.id, p])
) as Record<PlatformId, PlatformSpec>;

export interface CostInput {
  subs: number;
  billing: 'monthly' | 'annual';
  paidMrrUsd: number;
  bloatPct: number; // 0 or 18
}

export interface ComputedPlatformCost {
  platform: PlatformSpec;
  billedContacts: number;
  stickerMonthly: number;
  discountedBaseMonthly: number;
  bloatPenaltyMonthly: number;
  revCutMonthly: number;
  effectiveMonthly: number;
  annualTotal: number;
  costPer1k: number;
  bracketCeiling: number;
  nextJumpMonthly: number;
}

export function lookupBracketPrice(
  brackets: PlatformTierBracket[],
  contacts: number
): { price: number; ceiling: number; nextPrice: number | null } {
  for (let i = 0; i < brackets.length; i++) {
    if (contacts <= brackets[i].maxSubs) {
      const next = brackets[i + 1] || null;
      return {
        price: brackets[i].monthlyUsd,
        ceiling: brackets[i].maxSubs,
        nextPrice: next ? next.monthlyUsd : null,
      };
    }
  }
  const last = brackets[brackets.length - 1];
  return { price: last.monthlyUsd, ceiling: last.maxSubs, nextPrice: null };
}

export function computePlatformCost(
  platform: PlatformSpec,
  input: CostInput
): ComputedPlatformCost {
  const subs = Math.max(500, Math.min(250000, Math.round(input.subs)));
  const bloatFactor = platform.billsUnsubscribed && input.bloatPct > 0 ? 1 + input.bloatPct / 100 : 1;
  const billedContacts = Math.round(subs * bloatFactor);

  const cleanLookup = lookupBracketPrice(platform.brackets, subs);
  const actualLookup = lookupBracketPrice(platform.brackets, billedContacts);

  const discountMult =
    input.billing === 'annual' && platform.annualDiscountPct > 0
      ? 1 - platform.annualDiscountPct / 100
      : 1;

  const stickerMonthly = Math.round(cleanLookup.price * discountMult);
  const actualBaseMonthly = Math.round(actualLookup.price * discountMult);
  const bloatPenaltyMonthly = Math.max(0, actualBaseMonthly - stickerMonthly);
  const revCutMonthly = Math.round((Math.max(0, input.paidMrrUsd) * platform.paidRevCutPct) / 100);
  const effectiveMonthly = actualBaseMonthly + revCutMonthly;
  const annualTotal = effectiveMonthly * 12;
  const costPer1k = (effectiveMonthly / subs) * 1000;
  const nextJumpMonthly =
    actualLookup.nextPrice !== null
      ? Math.max(0, Math.round((actualLookup.nextPrice - actualLookup.price) * discountMult))
      : 0;

  return {
    platform,
    billedContacts,
    stickerMonthly,
    discountedBaseMonthly: actualBaseMonthly,
    bloatPenaltyMonthly,
    revCutMonthly,
    effectiveMonthly,
    annualTotal,
    costPer1k,
    bracketCeiling: actualLookup.ceiling,
    nextJumpMonthly,
  };
}

export function evaluateAllPlatforms(input: CostInput): ComputedPlatformCost[] {
  return PLATFORMS.map((p) => computePlatformCost(p, input)).sort(
    (a, b) => a.effectiveMonthly - b.effectiveMonthly || a.platform.name.localeCompare(b.platform.name)
  );
}
