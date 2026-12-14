import type { Env } from './_auth';

export interface AffiliateRecord {
  slug: string;
  name: string;
  badge: string;
  price: string;
  priceHint: string;
  specs: string;
  bestFor: string;
  desc: string;
  highlight: string;
  ctaLabel: string;
  commissionNote: string;
  url: string;
  placement: 'deploy_box' | 'hero_banner' | 'comparison_row' | 'both';
  primary?: boolean;
  is_primary?: boolean;
  enabled: boolean;
}

export const DEFAULT_AFFILIATES: AffiliateRecord[] = [
  {
    slug: 'beehiiv',
    name: 'beehiiv',
    badge: 'Best Overall · 0% Paid Cut',
    price: '$49/mo (Scale)',
    priceHint: 'Free ≤2.5k · Scale $49–$439/mo',
    specs: 'Unlimited sends · 0% paid sub cut · Native Ad Network',
    bestFor: 'Newsletters & Media',
    desc: 'Flat subscriber tiers, unlimited monthly sends, built-in Ad Network, and 0% platform cut on paid newsletters.',
    highlight: '0% platform fee on paid subscriptions + flat subscriber brackets with unlimited sends.',
    ctaLabel: 'Check beehiiv Pricing →',
    commissionNote: '50% × 12mo creator partner program',
    url: 'https://www.beehiiv.com/pricing',
    placement: 'both',
    primary: true,
    is_primary: true,
    enabled: true,
  },
  {
    slug: 'kit',
    name: 'Kit (ConvertKit)',
    badge: 'Best Creator Automations',
    price: '$29/mo (Creator)',
    priceHint: 'Creator $29–$679/mo',
    specs: 'Unlimited sends · Single deduplicated list · Visual flows',
    bestFor: 'Creators & Course Builders',
    desc: 'Deduplicated tag-based audience model with visual automation funnels and Creator Network cross-promotions.',
    highlight: 'Tag-based single audience eliminates duplicate-contact billing while powering visual funnels.',
    ctaLabel: 'Check Kit Pricing →',
    commissionNote: '30% recurring partner program',
    url: 'https://kit.com/pricing',
    placement: 'comparison_row',
    primary: false,
    is_primary: false,
    enabled: true,
  },
  {
    slug: 'mailerlite',
    name: 'MailerLite',
    badge: 'Best Value Flat Ladder',
    price: '$15/mo (Growing Biz)',
    priceHint: 'Growing Biz $15–$549/mo',
    specs: 'Unlimited sends · Active subscribers only · Clean UI',
    bestFor: 'Lean SMBs & Solopreneurs',
    desc: 'Clean active-subscriber pricing with unlimited monthly sends and zero unsubscribed-contact double billing.',
    highlight: 'Lowest flat-rate cost for 1k–25k active lists without send-cap surcharges.',
    ctaLabel: 'Check MailerLite Pricing →',
    commissionNote: '30% recurring partner program',
    url: 'https://www.mailerlite.com/pricing',
    placement: 'comparison_row',
    primary: false,
    is_primary: false,
    enabled: true,
  },
  {
    slug: 'brevo',
    name: 'Brevo',
    badge: 'Unlimited Contacts · Pay Per Send',
    price: '$9/mo (Starter)',
    priceHint: 'Starter from $9/mo (5k emails/mo)',
    specs: 'Unlimited contacts · Billed by monthly email volume',
    bestFor: 'Large Lists / Low Send Freq',
    desc: 'Email-volume pricing with unlimited contact storage—ideal for large, infrequently emailed lists.',
    highlight: 'Store 100k+ contacts for $0 and pay strictly for monthly send volume.',
    ctaLabel: 'Check Brevo Pricing →',
    commissionNote: 'Brevo partner program',
    url: 'https://www.brevo.com/pricing/',
    placement: 'comparison_row',
    primary: false,
    is_primary: false,
    enabled: true,
  },
  {
    slug: 'klaviyo',
    name: 'Klaviyo',
    badge: 'Best for E-Commerce LTV',
    price: '$30/mo (Email)',
    priceHint: 'Email $30–$1,420/mo',
    specs: 'Shopify deep sync · Predictive analytics · 10× send cap',
    bestFor: 'DTC & Shopify Stores',
    desc: 'Deep Shopify and e-commerce lifecycle segmentation with predictive LTV flows and SMS orchestration.',
    highlight: 'Unmatched Shopify revenue attribution—worth the premium only when automated flows drive direct sales.',
    ctaLabel: 'Check Klaviyo Pricing →',
    commissionNote: 'Klaviyo e-commerce partner program',
    url: 'https://www.klaviyo.com/pricing',
    placement: 'comparison_row',
    primary: false,
    is_primary: false,
    enabled: true,
  },
  {
    slug: 'ghost',
    name: 'Ghost (Pro)',
    badge: '0% Fee Membership CMS',
    price: '$15/mo (Starter)',
    priceHint: 'Creator $15–$499+/mo',
    specs: 'Full SEO publication CMS · 0% paid membership fee',
    bestFor: 'Paid Publications & Blogs',
    desc: 'Open-source publishing CMS with native memberships, SEO architecture, and 0% platform transaction fees.',
    highlight: 'Keep 100% of paid subscription revenue (minus Stripe) with full custom domain ownership.',
    ctaLabel: 'Check Ghost Pricing →',
    commissionNote: 'Ghost creator partner program',
    url: 'https://ghost.org/pricing/',
    placement: 'comparison_row',
    primary: false,
    is_primary: false,
    enabled: true,
  },
  {
    slug: 'activecampaign',
    name: 'ActiveCampaign',
    badge: 'Advanced B2B CRM Flows',
    price: '$15/mo (Starter)',
    priceHint: 'Starter $15+ · Plus $49+/mo',
    specs: 'CRM pipelines · Lead scoring · Multi-branch automation',
    bestFor: 'B2B Sales & Marketing Ops',
    desc: 'Multi-branch CRM automation engine built for B2B lead scoring, sales pipelines, and conditional journeys.',
    highlight: 'Purpose-built B2B CRM + conditional email routing when simple newsletter tools fall short.',
    ctaLabel: 'Check ActiveCampaign →',
    commissionNote: '20–30% recurring partner program',
    url: 'https://www.activecampaign.com/pricing',
    placement: 'comparison_row',
    primary: false,
    is_primary: false,
    enabled: true,
  },
  {
    slug: 'mailchimp',
    name: 'Mailchimp',
    badge: 'Reference Baseline',
    price: '$20/mo (Standard)',
    priceHint: 'Standard $20–$800/mo (+bloat)',
    specs: 'Bills unsubscribed contacts · 12× send cap · Overage blocks',
    bestFor: 'Existing Mailchimp Audits',
    desc: 'Legacy benchmark ESP—watch for unsubscribed contact billing, multi-audience duplicates, and 12× send caps.',
    highlight: 'Industry baseline for auditing unsubscribed-contact bloat and automatic overage add-on blocks.',
    ctaLabel: 'Verify Mailchimp Tiers →',
    commissionNote: 'Reference baseline',
    url: 'https://mailchimp.com/pricing/',
    placement: 'comparison_row',
    primary: false,
    is_primary: false,
    enabled: true,
  },
  {
    slug: 'substack',
    name: 'Substack',
    badge: '10% Paid Rev-Share Baseline',
    price: '$0 + 10% MRR',
    priceHint: 'Free list · 10% cut on paid subs',
    specs: 'Unlimited free subs · 10% platform fee + Stripe on paid tiers',
    bestFor: 'Substack Fee Break-Even Audits',
    desc: 'Zero monthly sticker fee for free lists, paired with an uncapped 10% platform cut on all paid newsletter revenue.',
    highlight: 'Reference baseline for modeling paid-newsletter break-even points vs 0%-cut flat-rate platforms.',
    ctaLabel: 'Verify Substack Fee Terms →',
    commissionNote: 'Reference baseline',
    url: 'https://substack.com/going-paid',
    placement: 'comparison_row',
    primary: false,
    is_primary: false,
    enabled: true,
  },
];

export async function loadAffiliates(db?: Env['DB'] | any): Promise<AffiliateRecord[]> {
  try {
    if (db) {
      const row = await db.prepare("SELECT value FROM settings WHERE key = 'affiliates_json'").first();
      if (row?.value) {
        const parsed = JSON.parse(row.value);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const existingSlugs = new Set(parsed.map((a: any) => String(a?.slug || '').toLowerCase()));
          const merged: AffiliateRecord[] = [...parsed];
          for (const def of DEFAULT_AFFILIATES) {
            if (!existingSlugs.has(def.slug)) merged.push(def);
          }
          return merged;
        }
      }
    }
  } catch {
    // Fallback to static Day-1 affiliate catalog
  }
  return DEFAULT_AFFILIATES;
}
