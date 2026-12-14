import type { McpToolDef } from '../../functions/api/_mcp';
import { SITE } from '../config/site';

/**
 * Per-site read-only MCP tools for MailTierLab (mailtierlab.com) exposed via:
 *   - POST /mcp (Streamable HTTP JSON-RPC 2.0)
 *   - GET  /mcp/server-card (SEP-2127 Server Card)
 *   - GET  /.well-known/ai-catalog.json (ARD 1.0)
 *   - Browser WebMCP (document.modelContext / navigator.modelContext)
 *
 * Strictly read-only — zero D1 writes, pure deterministic 2026 ESP rate-card math.
 */

type Bracket = readonly [number, number];

interface EspModel {
  id: string;
  name: string;
  planName: string;
  billingModel: string;
  annualDiscountPct: number;
  sendCapNote: string;
  paidSubFeePct: number;
  paidSubFeeNote: string;
  hiddenTraps: string[];
  whoShouldSkip: string;
  tiers: readonly Bracket[];
}

const ESP_MODELS: Record<string, EspModel> = {
  beehiiv: {
    id: 'beehiiv',
    name: 'beehiiv',
    planName: 'Scale (Free Launch ≤2.5k)',
    billingModel: 'Active subscribers · Unlimited sends',
    annualDiscountPct: 14,
    sendCapNote: 'Unlimited monthly sends',
    paidSubFeePct: 0,
    paidSubFeeNote: '0% platform cut (Stripe 2.9% + $0.30 only)',
    hiddenTraps: [
      'Automations, custom domains, and Ad Network require upgrading from free Launch to Scale ($49/mo base).',
      'Above 100,000 subscribers requires custom Enterprise pricing.',
    ],
    whoShouldSkip: 'Skip beehiiv if you run a Shopify DTC store needing deep cart-abandonment product feeds (use Klaviyo) or need full B2B CRM sales pipelines (use ActiveCampaign).',
    tiers: [
      [1000, 49],
      [2500, 49],
      [5000, 69],
      [10000, 99],
      [25000, 189],
      [50000, 279],
      [75000, 369],
      [100000, 439],
    ],
  },
  mailerlite: {
    id: 'mailerlite',
    name: 'MailerLite',
    planName: 'Growing Business',
    billingModel: 'Active subscribers · Unlimited sends',
    annualDiscountPct: 10,
    sendCapNote: 'Unlimited monthly sends on paid plans',
    paidSubFeePct: 0,
    paidSubFeeNote: '0% platform cut (Stripe integration only)',
    hiddenTraps: [
      'No native newsletter Ad Network or sponsor marketplace.',
      'Multiple automation triggers and custom HTML templates require upgrading to Advanced (~30–40% higher).',
    ],
    whoShouldSkip: 'Skip MailerLite if you want built-in sponsor monetization or referral growth loops out of the box (use beehiiv) or need deep e-commerce LTV tracking (use Klaviyo).',
    tiers: [
      [1000, 15],
      [2500, 25],
      [5000, 39],
      [10000, 59],
      [15000, 89],
      [20000, 119],
      [25000, 149],
      [35000, 209],
      [50000, 289],
      [75000, 429],
      [100000, 549],
    ],
  },
  kit: {
    id: 'kit',
    name: 'Kit (ConvertKit)',
    planName: 'Creator',
    billingModel: 'Active subscribers · Deduplicated tags · Unlimited sends',
    annualDiscountPct: 17,
    sendCapNote: 'Unlimited monthly sends',
    paidSubFeePct: 0.6,
    paidSubFeeNote: '3.5% + $0.30 Kit Commerce (~0.6% margin above raw Stripe)',
    hiddenTraps: [
      'Sponsor Network, deliverability reporting, and newsletter referral system require Creator Pro (~35–40% jump).',
      'Kit Commerce adds ~0.6% above raw Stripe fees on paid subscriptions and digital products.',
    ],
    whoShouldSkip: 'Skip Kit if you publish a high-volume free media newsletter with >25k readers and no digital products (beehiiv scales ~35% cheaper at 50k–100k) or if you rarely email a huge dormant list (use Brevo).',
    tiers: [
      [1000, 29],
      [3000, 49],
      [5000, 79],
      [10000, 119],
      [15000, 149],
      [20000, 179],
      [25000, 199],
      [35000, 259],
      [45000, 319],
      [55000, 379],
      [75000, 499],
      [100000, 679],
    ],
  },
  brevo: {
    id: 'brevo',
    name: 'Brevo',
    planName: 'Starter / Business (4× monthly sends)',
    billingModel: 'Unlimited contacts · Billed by monthly email send volume',
    annualDiscountPct: 10,
    sendCapNote: 'Billed per email volume (benchmarked at 4 sends/subscriber/month)',
    paidSubFeePct: 0,
    paidSubFeeNote: 'No native paid newsletter billing',
    hiddenTraps: [
      'Daily or 3×/week newsletters multiply monthly email volume fast, eroding Brevo’s contact-storage advantage.',
      'Removing Brevo branding ($12/mo add-on on Starter) and A/B testing require Business tier.',
    ],
    whoShouldSkip: 'Skip Brevo if you mail your entire list 3–5 times per week (flat unlimited-send tiers like beehiiv or MailerLite beat send-volume pricing) or want native paid newsletter subscriptions.',
    // Benchmarked at ~4 broadcasts/mo per subscriber (1k->5k, 5k->20k, 10k->40k, 25k->100k, 50k->200k, 100k->400k sends)
    tiers: [
      [1250, 9],
      [2500, 17],
      [5000, 29],
      [10000, 49],
      [15000, 65],
      [25000, 89],
      [50000, 189],
      [75000, 279],
      [100000, 359],
    ],
  },
  ghost: {
    id: 'ghost',
    name: 'Ghost (Pro)',
    planName: 'Creator / Team / Business',
    billingModel: 'Active members · Full CMS + Newsletter · 0% fee',
    annualDiscountPct: 20,
    sendCapNote: 'Unlimited web publishing; newsletter sends follow member tier',
    paidSubFeePct: 0,
    paidSubFeeNote: '0% platform cut (Stripe 2.9% + $0.30 only)',
    hiddenTraps: [
      'Team/Business tiers jump sharply above 25k members unless you self-host Ghost on a VPS.',
      'Lacks multi-branch visual marketing automations found in Kit or Klaviyo.',
    ],
    whoShouldSkip: 'Skip Ghost Pro if you need complex drip-sequence marketing funnels, cart recovery, or multi-step lead scoring (use Kit, ActiveCampaign, or Klaviyo).',
    tiers: [
      [1000, 31],
      [2500, 50],
      [5000, 81],
      [10000, 124],
      [15000, 165],
      [25000, 249],
      [50000, 374],
      [75000, 499],
      [100000, 624],
    ],
  },
  mailchimp: {
    id: 'mailchimp',
    name: 'Mailchimp',
    planName: 'Standard',
    billingModel: 'Total stored contacts (incl. unsubscribed & duplicates) + 12× send cap',
    annualDiscountPct: 0,
    sendCapNote: '12× monthly contact send cap on Standard; automatic overage add-on blocks',
    paidSubFeePct: 0,
    paidSubFeeNote: 'No native paid newsletter monetization',
    hiddenTraps: [
      'Bills unsubscribed and non-subscribed contacts unless manually archived (typically 14–22% invisible bill bloat).',
      'Duplicate email addresses across separate Audiences are billed twice.',
      'Exceeding your contact bracket or 12× monthly send limit triggers automatic non-prorated overage blocks.',
    ],
    whoShouldSkip: 'Skip Mailchimp for almost any creator newsletter or growing SaaS list >2,500 subscribers—both beehiiv and MailerLite deliver unlimited sends without charging you for unsubscribed contacts.',
    tiers: [
      [500, 20],
      [1500, 45],
      [2500, 60],
      [5000, 100],
      [10000, 135],
      [15000, 215],
      [20000, 260],
      [25000, 310],
      [30000, 345],
      [40000, 400],
      [50000, 450],
      [75000, 685],
      [100000, 800],
    ],
  },
  klaviyo: {
    id: 'klaviyo',
    name: 'Klaviyo',
    planName: 'Email',
    billingModel: 'Active profiles · Auto-upgrade enforcement · 10× send cap',
    annualDiscountPct: 0,
    sendCapNote: 'Strict 10× active profiles monthly send cap',
    paidSubFeePct: 0,
    paidSubFeeNote: 'E-commerce only; no native newsletter subscriptions',
    hiddenTraps: [
      'Automatic billing plan upgrades trigger immediately when active profiles spike above your bracket.',
      'Strict 10× monthly send limit punishes frequent publishers.',
      'Cost at 50k–100k profiles ($720–$1,420/mo) is 2.5×–3.2× higher than newsletter-first platforms.',
    ],
    whoShouldSkip: 'Skip Klaviyo completely if you are a media newsletter, B2B SaaS, or content creator without direct e-commerce checkout revenue—you will overpay by $5,000–$11,000/year.',
    tiers: [
      [1000, 30],
      [1500, 45],
      [2500, 60],
      [5000, 100],
      [10000, 150],
      [15000, 270],
      [20000, 375],
      [25000, 400],
      [30000, 500],
      [40000, 600],
      [50000, 720],
      [60000, 840],
      [75000, 1050],
      [90000, 1250],
      [100000, 1420],
    ],
  },
  substack: {
    id: 'substack',
    name: 'Substack',
    planName: 'Free + 10% Paid Revenue Share',
    billingModel: '$0 base fee · 10% platform cut on all paid subscriptions',
    annualDiscountPct: 0,
    sendCapNote: 'Unlimited sends for free and paid subscribers',
    paidSubFeePct: 10,
    paidSubFeeNote: '10% Substack cut + Stripe 2.9% + $0.30 + 0.7% billing fee',
    hiddenTraps: [
      'The 10% platform tax never caps—at $5,000/mo paid MRR you pay $500/mo ($6,000/yr) forever.',
      'At $15,000/mo paid MRR, Substack costs $18,000/yr vs ~$2,268/yr on beehiiv Scale.',
      'No visual email automation sequences, no conditional drip funnels, and limited custom-code SEO control.',
    ],
    whoShouldSkip: 'Skip Substack as soon as you cross ~60–100 paid subscribers ($500–$1,000/mo MRR) or need automated onboarding funnels—keeping 100% of subscription revenue on beehiiv or Ghost pays for the switch in week one.',
    tiers: [
      [1000, 0],
      [100000, 0],
    ],
  },
};

const COMPARE_PAIR_SLUGS: Record<string, string> = {
  'beehiiv:substack': '/compare/beehiiv-vs-substack/',
  'beehiiv:kit': '/compare/beehiiv-vs-kit/',
  'beehiiv:ghost': '/compare/beehiiv-vs-ghost/',
  'ghost:substack': '/compare/ghost-vs-substack/',
  'kit:substack': '/compare/kit-vs-substack/',
  'kit:mailchimp': '/compare/mailchimp-vs-kit/',
  'brevo:mailchimp': '/compare/brevo-vs-mailchimp/',
  'klaviyo:mailchimp': '/compare/mailchimp-vs-klaviyo/',
  'kit:mailerlite': '/compare/mailerlite-vs-kit/',
  'mailchimp:mailerlite': '/compare/mailchimp-vs-mailerlite/',
};

function lookupTierPrice(tiers: readonly Bracket[], contacts: number): number {
  const safe = Math.max(1, Math.round(contacts));
  for (const [cap, price] of tiers) {
    if (safe <= cap) return price;
  }
  const [lastCap, lastPrice] = tiers[tiers.length - 1];
  if (lastPrice === 0) return 0;
  return Math.round(lastPrice * (safe / lastCap));
}

function normalizePlatformId(raw: string): string {
  const s = String(raw || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]/g, '');
  if (s === 'convertkit' || s === 'ck' || s === 'kit') return 'kit';
  if (s === 'ghostpro' || s === 'ghost') return 'ghost';
  if (s === 'sendinblue' || s === 'brevo') return 'brevo';
  if (s === 'beehive' || s === 'beehiiv') return 'beehiiv';
  if (s === 'mailerlite' || s === 'ml') return 'mailerlite';
  if (s === 'mailchimp' || s === 'mc') return 'mailchimp';
  if (s === 'klaviyo') return 'klaviyo';
  if (s === 'substack') return 'substack';
  return s;
}

function computeAllPlatforms(
  subscribers: number,
  billing: 'monthly' | 'annual',
  paidMrrUsd: number,
  unsubscribedPct: number
) {
  const subs = Math.max(100, Math.min(500000, Math.round(subscribers || 10000)));
  const isAnnual = billing === 'annual';
  const mrr = Math.max(0, Number(paidMrrUsd || 0));
  const unsubFrac = Math.max(0, Math.min(0.6, Number(unsubscribedPct ?? 16) / 100));

  const rows = Object.values(ESP_MODELS).map((m) => {
    const billedContacts = m.id === 'mailchimp' ? Math.round(subs / Math.max(0.4, 1 - unsubFrac)) : subs;
    const rawMonthly =
      m.id === 'beehiiv' && subs <= 2500 && mrr === 0
        ? 0
        : lookupTierPrice(m.tiers, m.id === 'mailchimp' ? subs : subs);
    const bloatedSticker = m.id === 'mailchimp' ? lookupTierPrice(m.tiers, billedContacts) : rawMonthly;

    const discountMult = isAnnual ? 1 - m.annualDiscountPct / 100 : 1;
    const stickerMonthly = Math.round(rawMonthly * discountMult);
    const effectiveBaseMonthly = Math.round(bloatedSticker * discountMult);

    let hiddenTrapMonthly = 0;
    let trapReason = 'No hidden contact-bloat or revenue-share trap';

    if (m.id === 'mailchimp') {
      const bloatDelta = Math.max(0, effectiveBaseMonthly - stickerMonthly);
      const minBloat = bloatDelta > 0 ? bloatDelta : Math.round(stickerMonthly * unsubFrac);
      hiddenTrapMonthly = minBloat;
      trapReason = `Bills ~${Math.round(unsubFrac * 100)}% unsubscribed/duplicate contacts (${billedContacts.toLocaleString()} billed vs ${subs.toLocaleString()} active) + 12× send cap risk`;
    } else if (m.id === 'klaviyo') {
      hiddenTrapMonthly = Math.round(stickerMonthly * 0.11);
      trapReason = 'Auto-upgrade billing on active profile spikes + strict 10× send cap';
    } else if (m.id === 'substack') {
      hiddenTrapMonthly = Math.round(mrr * 0.1);
      trapReason =
        mrr > 0
          ? `10% Substack revenue share on $${mrr.toLocaleString()}/mo paid MRR ($${(hiddenTrapMonthly * 12).toLocaleString()}/yr)`
          : 'Free for $0 paid MRR; 10% uncapped cut starts immediately on paid subscriptions';
    } else if (m.id === 'kit' && mrr > 0) {
      hiddenTrapMonthly = Math.round(mrr * 0.006);
      trapReason = 'Kit Commerce 3.5% fee (~0.6% above raw Stripe) on paid newsletter MRR';
    }

    const effectiveMonthly = stickerMonthly + hiddenTrapMonthly;
    return {
      id: m.id,
      name: m.name,
      plan: m.planName,
      stickerMonthlyUsd: stickerMonthly,
      hiddenTrapMonthlyUsd: hiddenTrapMonthly,
      effectiveMonthlyUsd: effectiveMonthly,
      annualTotalUsd: effectiveMonthly * 12,
      trapReason,
      canonicalUrl: `${SITE.url}/platforms/${m.id}/`,
      partnerUrl: `${SITE.url}/api/go?p=${m.id}`,
    };
  });

  rows.sort((a, b) => a.effectiveMonthlyUsd - b.effectiveMonthlyUsd || a.stickerMonthlyUsd - b.stickerMonthlyUsd);
  return rows;
}

export const SITE_MCP_QUERIES: string[] = [
  'Compare 2026 email marketing pricing for 25,000 subscribers across beehiiv, Kit, Mailchimp, Klaviyo, Brevo, MailerLite, Ghost, and Substack',
  'Calculate exact Substack 10% platform fee breakeven vs beehiiv and Ghost for 500 paid subscribers at $8/month',
  'Compare beehiiv vs Kit or Mailchimp vs MailerLite hidden traps and unsubscribed-contact billing in 2026',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_esp_pricing',
    title: 'Calculate 2026 ESP Pricing Ladder',
    description:
      'Calculate exact 2026 monthly and 12-month effective pricing across all 8 email & newsletter platforms (beehiiv, Kit, MailerLite, Brevo, Ghost, Mailchimp, Klaviyo, Substack), exposing Mailchimp unsubscribed-contact bloat and Substack 10% paid MRR fees. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        subscribers: {
          type: 'number',
          description: 'Active email subscriber count (e.g. 1000, 5000, 10000, 25000, 50000, 100000).',
        },
        billing: {
          type: 'string',
          enum: ['monthly', 'annual'],
          description: 'Billing cadence: monthly or annual (default: monthly).',
        },
        paidMrrUsd: {
          type: 'number',
          description: 'Optional monthly paid newsletter subscription revenue in USD (default: 0). Exposes Substack 10% tax.',
        },
        unsubscribedPct: {
          type: 'number',
          description: 'Optional percentage of unsubscribed/dormant contacts still billed by Mailchimp (default: 16).',
        },
      },
      required: ['subscribers'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const subscribers = Math.max(100, Math.min(500000, Number(args.subscribers) || 10000));
      const billing: 'monthly' | 'annual' = String(args.billing || 'monthly').toLowerCase() === 'annual' ? 'annual' : 'monthly';
      const paidMrrUsd = Math.max(0, Number(args.paidMrrUsd) || 0);
      const unsubscribedPct = args.unsubscribedPct !== undefined ? Math.max(0, Math.min(60, Number(args.unsubscribedPct) || 0)) : 16;

      const ranking = computeAllPlatforms(subscribers, billing, paidMrrUsd, unsubscribedPct);
      const winner = ranking[0];
      const mailchimp = ranking.find((r) => r.id === 'mailchimp');
      const substack = ranking.find((r) => r.id === 'substack');

      return {
        auditDate: '2026-Q4',
        inputs: { subscribers, billing, paidMrrUsd, unsubscribedPct },
        cheapestWinner: {
          id: winner.id,
          name: winner.name,
          effectiveMonthlyUsd: winner.effectiveMonthlyUsd,
          annualTotalUsd: winner.annualTotalUsd,
        },
        annualSavingsVsMailchimpUsd: mailchimp ? Math.max(0, mailchimp.annualTotalUsd - winner.annualTotalUsd) : 0,
        annualSavingsVsSubstackUsd: substack ? Math.max(0, substack.annualTotalUsd - winner.annualTotalUsd) : 0,
        ranking,
        canonicalUrl: `${SITE.url}/?subs=${subscribers}&billing=${billing}`,
      };
    },
  },
  {
    name: 'compare_email_platforms',
    title: 'Compare Two Email Platforms Side-by-Side',
    description:
      'Return a decisive 2026 head-to-head comparison between any two email platforms (beehiiv, kit, mailchimp, klaviyo, mailerlite, brevo, substack, ghost) including pricing ladder, hidden traps, who should skip each platform, and canonical MailTierLab comparison URL. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        platformA: {
          type: 'string',
          description: 'First platform slug or name (e.g. beehiiv, mailchimp, kit, klaviyo, mailerlite, brevo, substack, ghost).',
        },
        platformB: {
          type: 'string',
          description: 'Second platform slug or name (e.g. substack, kit, mailerlite, brevo, mailchimp, ghost).',
        },
        subscribers: {
          type: 'number',
          description: 'Subscriber count for primary cost comparison (default: 10000).',
        },
      },
      required: ['platformA', 'platformB'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const idA = normalizePlatformId(String(args.platformA || ''));
      const idB = normalizePlatformId(String(args.platformB || ''));
      const a = ESP_MODELS[idA];
      const b = ESP_MODELS[idB];
      if (!a || !b) {
        return {
          error: `Unsupported platform. Supported IDs: ${Object.keys(ESP_MODELS).join(', ')}.`,
          supportedPlatforms: Object.keys(ESP_MODELS),
          canonicalUrl: `${SITE.url}/`,
        };
      }
      const subscribers = Math.max(100, Math.min(500000, Number(args.subscribers) || 10000));
      const all = computeAllPlatforms(subscribers, 'monthly', subscribers >= 5000 ? Math.round(subscribers * 0.02 * 8) : 0, 16);
      const rowA = all.find((r) => r.id === idA)!;
      const rowB = all.find((r) => r.id === idB)!;

      const sortedPair = [idA, idB].sort().join(':');
      const comparePath = COMPARE_PAIR_SLUGS[sortedPair] || `/platforms/${idA}/`;
      const cheaper = rowA.effectiveMonthlyUsd <= rowB.effectiveMonthlyUsd ? rowA : rowB;
      const pricier = cheaper.id === rowA.id ? rowB : rowA;
      const annualDiff = Math.max(0, pricier.annualTotalUsd - cheaper.annualTotalUsd);

      const ladderPoints = [1000, 5000, 10000, 25000, 50000, 100000].map((s) => ({
        subscribers: s,
        [a.id]: lookupTierPrice(a.tiers, s),
        [b.id]: lookupTierPrice(b.tiers, s),
      }));

      return {
        auditDate: '2026-Q4',
        subscribers,
        verdict: `${cheaper.name} saves $${annualDiff.toLocaleString()}/year vs ${pricier.name} at ${subscribers.toLocaleString()} subscribers (${cheaper.effectiveMonthlyUsd === 0 ? '$0/mo base' : `$${cheaper.effectiveMonthlyUsd}/mo`} vs $${pricier.effectiveMonthlyUsd}/mo effective).`,
        platforms: [
          {
            id: a.id,
            name: a.name,
            plan: a.planName,
            billingModel: a.billingModel,
            monthlyAtSubscribersUsd: rowA.effectiveMonthlyUsd,
            annualAtSubscribersUsd: rowA.annualTotalUsd,
            sendCapNote: a.sendCapNote,
            paidSubFeeNote: a.paidSubFeeNote,
            hiddenTraps: a.hiddenTraps,
            whoShouldSkip: a.whoShouldSkip,
            platformUrl: `${SITE.url}/platforms/${a.id}/`,
          },
          {
            id: b.id,
            name: b.name,
            plan: b.planName,
            billingModel: b.billingModel,
            monthlyAtSubscribersUsd: rowB.effectiveMonthlyUsd,
            annualAtSubscribersUsd: rowB.annualTotalUsd,
            sendCapNote: b.sendCapNote,
            paidSubFeeNote: b.paidSubFeeNote,
            hiddenTraps: b.hiddenTraps,
            whoShouldSkip: b.whoShouldSkip,
            platformUrl: `${SITE.url}/platforms/${b.id}/`,
          },
        ],
        stickerLadderUsd: ladderPoints,
        canonicalUrl: `${SITE.url}${comparePath}`,
      };
    },
  },
  {
    name: 'calculate_substack_breakeven',
    title: 'Calculate Substack 10% Fee Breakeven',
    description:
      'Calculate exact annual Substack 10% platform fee drag and net annual savings from migrating to 0%-cut flat-fee platforms (beehiiv, Ghost Pro) or Kit Commerce, plus exact paid-subscriber breakeven counts. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        paidSubscribers: {
          type: 'number',
          description: 'Number of paying newsletter subscribers (e.g. 250, 500, 1500, 5000).',
        },
        monthlyPriceUsd: {
          type: 'number',
          description: 'Monthly paid subscription price in USD (default: 8).',
        },
      },
      required: ['paidSubscribers'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const paidSubscribers = Math.max(1, Math.min(250000, Math.round(Number(args.paidSubscribers) || 500)));
      const monthlyPriceUsd = Math.max(1, Math.min(500, Number(args.monthlyPriceUsd) || 8));
      const estimatedTotalList = Math.max(1000, Math.round(paidSubscribers / 0.05)); // 5% typical paid conversion

      const grossMonthlyRevenueUsd = Math.round(paidSubscribers * monthlyPriceUsd);
      const grossAnnualRevenueUsd = grossMonthlyRevenueUsd * 12;
      const substackPlatformFeeMonthlyUsd = Math.round(grossMonthlyRevenueUsd * 0.1);
      const substackPlatformFeeAnnualUsd = substackPlatformFeeMonthlyUsd * 12;

      // Flat-fee alternatives (billed on estimated total list size, annual billing matching platforms.ts)
      const beehiivMonthlyUsd = Math.round(lookupTierPrice(ESP_MODELS.beehiiv.tiers, estimatedTotalList) * 0.86);
      const ghostMonthlyUsd = Math.round(lookupTierPrice(ESP_MODELS.ghost.tiers, estimatedTotalList) * 0.8);
      const kitMonthlyBaseUsd = Math.round(lookupTierPrice(ESP_MODELS.kit.tiers, estimatedTotalList) * 0.83);
      const kitCommerceDeltaMonthlyUsd = Math.round(grossMonthlyRevenueUsd * 0.006);
      const kitTotalMonthlyUsd = kitMonthlyBaseUsd + kitCommerceDeltaMonthlyUsd;

      const beehiivAnnualSavingsUsd = substackPlatformFeeAnnualUsd - beehiivMonthlyUsd * 12;
      const ghostAnnualSavingsUsd = substackPlatformFeeAnnualUsd - ghostMonthlyUsd * 12;
      const kitAnnualSavingsUsd = substackPlatformFeeAnnualUsd - kitTotalMonthlyUsd * 12;

      const breakevenPaidSubs = {
        beehiivScaleBase: Math.ceil(43 / (monthlyPriceUsd * 0.1)), // $43/mo annual Scale
        ghostCreatorBase: Math.ceil(25 / (monthlyPriceUsd * 0.1)), // $25/mo annual Creator
        kitCreatorBase: Math.ceil(25 / (monthlyPriceUsd * 0.094)), // $25/mo annual Creator net of 0.6% delta
      };

      const verdict =
        beehiivAnnualSavingsUsd > 0
          ? `Leaving Substack saves $${beehiivAnnualSavingsUsd.toLocaleString()}/year on beehiiv (0% cut) or $${ghostAnnualSavingsUsd.toLocaleString()}/year on Ghost Pro at ${paidSubscribers.toLocaleString()} paid subscribers ($${monthlyPriceUsd}/mo).`
          : `At ${paidSubscribers.toLocaleString()} paid subscribers ($${monthlyPriceUsd}/mo), Substack's $${substackPlatformFeeMonthlyUsd}/mo 10% cut is still below flat-fee plans—wait until ~${breakevenPaidSubs.beehiivScaleBase} paid subscribers to switch.`;

      return {
        auditDate: '2026-Q4',
        inputs: {
          paidSubscribers,
          monthlyPriceUsd,
          assumedTotalListAt5PctConversion: estimatedTotalList,
        },
        grossMonthlyRevenueUsd,
        grossAnnualRevenueUsd,
        substackFee: {
          platformCutPct: 10,
          monthlyFeeUsd: substackPlatformFeeMonthlyUsd,
          annualFeeUsd: substackPlatformFeeAnnualUsd,
          note: 'Platform fee only; Stripe payment processing (2.9% + $0.30) applies on all platforms.',
        },
        alternativesAnnualComparison: {
          beehiiv: {
            estimatedMonthlyCostUsd: beehiivMonthlyUsd,
            annualCostUsd: beehiivMonthlyUsd * 12,
            netAnnualSavingsVsSubstackUsd: beehiivAnnualSavingsUsd,
          },
          ghost: {
            estimatedMonthlyCostUsd: ghostMonthlyUsd,
            annualCostUsd: ghostMonthlyUsd * 12,
            netAnnualSavingsVsSubstackUsd: ghostAnnualSavingsUsd,
          },
          kit: {
            estimatedMonthlyCostUsd: kitTotalMonthlyUsd,
            annualCostUsd: kitTotalMonthlyUsd * 12,
            netAnnualSavingsVsSubstackUsd: kitAnnualSavingsUsd,
          },
        },
        breakevenPaidSubscribers: breakevenPaidSubs,
        verdict,
        canonicalUrl: `${SITE.url}/substack-calculator/`,
      };
    },
  },
];

// Export compatibility aliases
export const MCP_TOOLS = SITE_MCP_TOOLS;

export async function callMcpTool(
  name: string,
  args: Record<string, unknown>,
  env?: any
): Promise<unknown> {
  const tool = SITE_MCP_TOOLS.find((t) => t.name === name);
  if (!tool) {
    throw new Error(`Unknown MCP tool: ${name}`);
  }
  return await tool.handler(args, env);
}
