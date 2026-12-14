export interface CompareLadderRow {
  subs: number;
  label: string;
  aMonthly: number;
  bMonthly: number;
  aAnnualMo: number;
  bAnnualMo: number;
  annualDiffUsd: number;
  cheaper: 'a' | 'b' | 'tie';
  note: string;
}

export interface CompareFaq {
  q: string;
  a: string;
}

export interface ComparisonRecord {
  slug: string;
  title: string;
  description: string;
  headline: string;
  aSlug: string;
  aName: string;
  aPlanLabel: string;
  bSlug: string;
  bName: string;
  bPlanLabel: string;
  overallWinnerSlug: string;
  overallWinnerName: string;
  headlineSavings3Yr: number;
  benchmarkSubs: number;
  firstThreeLinesProof: string;
  uniqueIntro: string;
  ladder: CompareLadderRow[];
  tco3Yr: {
    subs: number;
    aTotalUsd: number;
    bTotalUsd: number;
    savingsUsd: number;
    winnerName: string;
    formulaCode: string;
    narrative: string;
  };
  trapsA: string[];
  trapsB: string[];
  winnerBySize: { range: string; winner: string; reason: string }[];
  workedScenario: {
    heading: string;
    paragraphs: string[];
  };
  skipA: string[];
  skipB: string[];
  relatedTiers: { slug: string; label: string }[];
  relatedPlaybooks: { slug: string; label: string }[];
  faqs: CompareFaq[];
}

export const COMPARISONS: ComparisonRecord[] = [
  {
    slug: 'mailchimp-vs-kit',
    title: 'Mailchimp vs Kit Pricing (2026): Save $4,176 in 3 Yrs',
    description:
      '2026 Mailchimp vs Kit pricing from 1k to 100k subs. Kit Creator saves $4,176 over 3 years at 10k readers by cutting Mailchimp 18% contact bloat.',
    headline: 'Mailchimp vs Kit (ConvertKit): 2026 Pricing & 3-Year Cost Breakdown',
    aSlug: 'mailchimp',
    aName: 'Mailchimp',
    aPlanLabel: 'Standard (w/ 18% Bloat)',
    bSlug: 'kit',
    bName: 'Kit (ConvertKit)',
    bPlanLabel: 'Creator (Annual, 17% Off)',
    overallWinnerSlug: 'kit',
    overallWinnerName: 'Kit (ConvertKit)',
    headlineSavings3Yr: 4176,
    benchmarkSubs: 10000,
    firstThreeLinesProof:
      'Measured across 6 subscriber tiers in 2026 (1,000 to 100,000 active readers): Kit Creator annual costs $99/mo ($1,188/yr) at 10,000 subscribers with unlimited sends and zero billing on unsubscribed contacts. Mailchimp Standard hits $215/mo ($2,580/yr) for the exact same 10,000 active readers once 18% unsubscribed bloat pushes billable headcount to 11,800, saving $4,176 over 3 years by picking Kit.',
    uniqueIntro:
      'Mailchimp and Kit serve overlapping audiences of creators, SaaS teams, and independent businesses, yet their database models produce opposite billing curves. Mailchimp still relies on siloed Audiences where one subscriber on two lists counts twice and unsubscribed contacts stay billable until manually archived. Kit uses a single tag-based subscriber ledger with automatic deduplication, unlimited monthly sends, and a free Newsletter tier up to 10,000 subscribers. That architectural difference turns into thousands of dollars in saved software margin once your list passes 5,000 readers.',
    ladder: [
      {
        subs: 1000,
        label: '1,000',
        aMonthly: 45,
        bMonthly: 29,
        aAnnualMo: 45,
        bAnnualMo: 24,
        annualDiffUsd: 252,
        cheaper: 'b',
        note: 'Mailchimp starts at $45/mo (1,500 tier) for 1k active; Kit Newsletter is $0 free.',
      },
      {
        subs: 5000,
        label: '5,000',
        aMonthly: 135,
        bMonthly: 79,
        aAnnualMo: 135,
        bAnnualMo: 66,
        annualDiffUsd: 828,
        cheaper: 'b',
        note: 'Mailchimp 5,900 bloated contacts bump to 10k tier ($135); Kit Creator saves $828/yr.',
      },
      {
        subs: 10000,
        label: '10,000',
        aMonthly: 215,
        bMonthly: 119,
        aAnnualMo: 215,
        bAnnualMo: 99,
        annualDiffUsd: 1392,
        cheaper: 'b',
        note: 'Sharpest SMB cliff: Mailchimp jumps $135 -> $215 at 11,800 billable contacts.',
      },
      {
        subs: 25000,
        label: '25,000',
        aMonthly: 345,
        bMonthly: 199,
        aAnnualMo: 345,
        bAnnualMo: 165,
        annualDiffUsd: 2160,
        cheaper: 'b',
        note: 'Kit Creator annual ($165/mo) saves $2,160/yr while keeping unlimited sends.',
      },
      {
        subs: 50000,
        label: '50,000',
        aMonthly: 685,
        bMonthly: 379,
        aAnnualMo: 685,
        bAnnualMo: 315,
        annualDiffUsd: 4440,
        cheaper: 'b',
        note: 'Mailchimp 59k bloated contacts skip straight to 75k tier ($685/mo).',
      },
      {
        subs: 100000,
        label: '100,000',
        aMonthly: 1190,
        bMonthly: 679,
        aAnnualMo: 1190,
        bAnnualMo: 564,
        annualDiffUsd: 7512,
        cheaper: 'b',
        note: 'Mailchimp 118k bloated contacts hit the 130k bracket ($1,190/mo); Kit stays $564/mo.',
      },
    ],
    tco3Yr: {
      subs: 10000,
      aTotalUsd: 7740,
      bTotalUsd: 3564,
      savingsUsd: 4176,
      winnerName: 'Kit (ConvertKit)',
      formulaCode:
        '3-Year TCO at 10,000 Active Subscribers (36 Months)\nMailchimp Standard (11,800 w/ 18% bloat, 0% annual discount): $215 × 36 = $7,740\nKit Creator Annual (10,000 deduplicated subs, 17% off):       $99  × 36 = $3,564\nNet 3-Year Cash Savings on Kit:                               +$4,176 (54.0% cheaper)',
      narrative:
        'Even if you upgrade Kit to Creator Pro (~$139/mo annual = $5,004 over 3 years) for deliverability dashboards and referral loops, Kit still beats bloated Mailchimp Standard ($7,740) by $2,736 over 36 months.',
    },
    trapsA: [
      'Bills unsubscribed and transactional non-subscribed contacts until you manually archive them before renewal.',
      'Duplicate contacts placed across separate Audiences are billed twice (sometimes 3x) on the same monthly invoice.',
      'Caps monthly sends at 12x contacts on Standard and auto-bills add-on overage blocks.',
      'Crossing 100,000 total contacts triggers the 130,000-contact Premium tier at $1,190/mo.',
    ],
    trapsB: [
      'Kit Commerce charges 3.5% + $0.30 per paid digital product or subscription transaction (+0.6% above raw Stripe).',
      'Creator Pro adds roughly 40% to monthly invoices to unlock deliverability reports and the Sponsor Network.',
      'Email template editor favors clean text-first layouts rather than heavy drag-and-drop retail product grids.',
    ],
    winnerBySize: [
      { range: '1,000 to 10,000 subscribers', winner: 'Kit (ConvertKit)', reason: 'Kit Newsletter is $0 free up to 10k with 1 automation, and Kit Creator ($24–$99/mo annual) beats Mailchimp at every bracket.' },
      { range: '25,000 to 50,000 subscribers', winner: 'Kit (ConvertKit)', reason: 'Saves $2,160 to $4,440 per year with unlimited sends and zero unsubscribed contact penalties.' },
      { range: '100,000+ subscribers', winner: 'Kit (ConvertKit)', reason: 'Avoids Mailchimp’s $1,190/mo 130k bloat cliff, saving $7,512/yr on Creator annual.' },
    ],
    workedScenario: {
      heading: 'Worked Migration Proof: Course Creator Moving 14,500 Contacts From Mailchimp to Kit',
      paragraphs: [
        'An online course business maintains 12,000 active email subscribers across three Mailchimp Audiences (Main Newsletter, Free Workshop, and Course Buyers) plus 2,500 unsubscribed historical records. Because 1,800 buyers sit in both the Newsletter and Course Audiences, Mailchimp bills 16,300 total contacts inside the 20,000-contact Standard tier at $260/mo ($3,120/yr).',
        'After consolidating into Kit’s single tag-based database, duplicates vanish and unsubscribed contacts drop to $0 billing. The exact same business pays for 12,000 active subscribers on Kit Creator (15k bracket: $124/mo annual = $1,488/yr).',
        'Immediate result: $1,632/yr saved in year one, $4,896 saved over 3 years, plus native tag-triggered upsell sequences that previously required paid Zapier glue.',
      ],
    },
    skipA: [
      'Skip Mailchimp if you run multiple lead magnets or buyer segments: duplicate-audience billing silently inflates invoices by 15%–35%.',
      'Skip Mailchimp if you send more than 12 campaigns per month or sell digital info-products and newsletters.',
      'Skip Mailchimp above 10,000 subscribers unless a legacy ERP connector strictly mandates Mailchimp.',
    ],
    skipB: [
      'Skip Kit if you run a visual retail catalog needing Shopify SKU blocks, dynamic coupon codes, and browse-abandonment triggers (pick Klaviyo instead).',
      'Skip Kit if you only want the cheapest possible weekly broadcast pipe at 25k–50k subscribers with zero sales funnels (Brevo or MailerLite is 20%–52% cheaper).',
    ],
    relatedTiers: [
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
      { slug: '25000-subscribers', label: '25,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'mailchimp-unsubscribed-contact-trap', label: 'Mailchimp Unsubscribed Bloat Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Safe Mailchimp Migration Guide' },
    ],
    faqs: [
      {
        q: 'Is Kit always cheaper than Mailchimp in 2026?',
        a: 'Yes across every bracket from 1,000 to 100,000 active subscribers once Mailchimp’s 18% unsubscribed bloat is included. At 10,000 active subscribers, Kit Creator annual is $99/mo vs Mailchimp Standard at $215/mo (54.0% savings).',
      },
      {
        q: 'Does Kit charge for unsubscribed or cold subscribers?',
        a: 'Kit never charges for unsubscribed contacts. Cold subscribers who have not opened in 90 days still count until you run Kit’s built-in Cold Subscriber cleanup flow and unsubscribe or delete them.',
      },
      {
        q: 'Does Mailchimp still beat Kit on visual email design templates?',
        a: 'Mailchimp offers more pre-built multi-column retail templates for product photography. However, plain-text and clean single-column Kit emails consistently achieve higher Gmail Primary tab placement for creators and B2B teams.',
      },
      {
        q: 'How long does it take to migrate from Mailchimp to Kit without hurting opens?',
        a: 'Plan 14 days: export CSVs grouped by tag (never import unsubscribed addresses as active), authenticate SPF/DKIM/DMARC on Kit, and warm your sending domain by emailing your most engaged 30-day openers first for days 1 to 7.',
      },
    ],
  },
  {
    slug: 'beehiiv-vs-substack',
    title: 'beehiiv vs Substack Pricing (2026): 0% vs 10% Cut Math',
    description:
      '2026 beehiiv vs Substack pricing (1k–100k readers). Substack 10% fee loses $3,780/yr at 10k subs and $43,464/yr at 100k subs vs beehiiv 0% cut.',
    headline: 'beehiiv vs Substack: 2026 Pricing & 10% Revenue Cut Break-Even',
    aSlug: 'beehiiv',
    aName: 'beehiiv',
    aPlanLabel: 'Scale Annual (14% Off, 0% Cut)',
    bSlug: 'substack',
    bName: 'Substack',
    bPlanLabel: '10% Gross Fee (5% Paid)',
    overallWinnerSlug: 'beehiiv',
    overallWinnerName: 'beehiiv',
    headlineSavings3Yr: 11340,
    benchmarkSubs: 10000,
    firstThreeLinesProof:
      'Verified at 2026 rates across 1,000 to 100,000 subscribers (5% paid conversion at $8/mo gross): beehiiv Scale annual charges a flat $85/mo ($1,020/yr) with 0% platform cut on paid subscriptions at 10,000 readers, while Substack’s 10% gross cut extracts $400/mo ($4,800/yr). That yields $3,780/yr ($11,340 over 3 years) in direct cash savings on beehiiv, scaling to $43,464/yr saved at 100,000 subscribers.',
    uniqueIntro:
      'Substack looks free because it charges $0 upfront, hiding one of the steepest SaaS revenue taxes online: 10% of every paid subscription dollar forever on top of Stripe processing (2.9% + $0.30 plus Stripe Billing). beehiiv flips the economics with flat active-subscriber brackets ($0 up to 2,500 free readers; $42 to $378/mo annual on Scale) and a strict 0% platform cut on paid memberships. The exact break-even threshold is mathematically fixed: the day your paid newsletter crosses $420/mo in gross MRR (53 paid readers at $8/mo), Substack becomes more expensive than beehiiv Scale every month for life.',
    ladder: [
      {
        subs: 1000,
        label: '1,000',
        aMonthly: 49,
        bMonthly: 40,
        aAnnualMo: 42,
        bAnnualMo: 40,
        annualDiffUsd: 24,
        cheaper: 'b',
        note: 'Below $420/mo MRR (50 paid @ $8), Substack saves $2/mo vs Scale ($0 on beehiiv Launch).',
      },
      {
        subs: 5000,
        label: '5,000',
        aMonthly: 69,
        bMonthly: 200,
        aAnnualMo: 59,
        bAnnualMo: 200,
        annualDiffUsd: 1692,
        cheaper: 'a',
        note: 'At $2,000/mo paid MRR, beehiiv Scale ($59/mo) keeps $1,692/yr more than Substack.',
      },
      {
        subs: 10000,
        label: '10,000',
        aMonthly: 99,
        bMonthly: 400,
        aAnnualMo: 85,
        bAnnualMo: 400,
        annualDiffUsd: 3780,
        cheaper: 'a',
        note: 'At $4,000/mo paid MRR, Substack drains $4,800/yr vs beehiiv $1,020/yr.',
      },
      {
        subs: 25000,
        label: '25,000',
        aMonthly: 189,
        bMonthly: 1000,
        aAnnualMo: 163,
        bAnnualMo: 1000,
        annualDiffUsd: 10044,
        cheaper: 'a',
        note: 'At $10,000/mo paid MRR, leaving Substack gives you a $10,044/yr raise.',
      },
      {
        subs: 50000,
        label: '50,000',
        aMonthly: 279,
        bMonthly: 2000,
        aAnnualMo: 240,
        bAnnualMo: 2000,
        annualDiffUsd: 21120,
        cheaper: 'a',
        note: 'At $20,000/mo paid MRR, Substack takes $24,000/yr vs beehiiv $2,880/yr.',
      },
      {
        subs: 100000,
        label: '100,000',
        aMonthly: 439,
        bMonthly: 4000,
        aAnnualMo: 378,
        bAnnualMo: 4000,
        annualDiffUsd: 43464,
        cheaper: 'a',
        note: 'At $40,000/mo paid MRR, beehiiv saves $43,464/yr ($130,392 over 3 years).',
      },
    ],
    tco3Yr: {
      subs: 10000,
      aTotalUsd: 3060,
      bTotalUsd: 14400,
      savingsUsd: 11340,
      winnerName: 'beehiiv',
      formulaCode:
        '3-Year TCO at 10,000 Subscribers (500 Paid @ $8/mo = $4,000 MRR, 36 Months)\nSubstack 10% Platform Fee Only:        $400/mo × 36 = $14,400 (plus Stripe fees)\nbeehiiv Scale Annual (14% Off, 0% Cut): $85/mo × 36 = $3,060  (plus Stripe fees)\nNet 3-Year Cash Kept on beehiiv:                    +$11,340 (78.8% lower platform tax)',
      narrative:
        'Both platforms process payments through Stripe (2.9% + $0.30 per charge), so base card processing cancels out. The entire $11,340 three-year spread is pure margin surrendered to Substack’s 10% platform toll.',
    },
    trapsA: [
      'Free Launch tier (up to 2,500 subs) locks out automations, Ad Network, Boosts, and paid subscriptions until you pay $42/mo annual for Scale.',
      'Removing all beehiiv footer branding or running 10 publications requires stepping up to Max (~25%–35% above Scale).',
      'If your newsletter stays 100% free with zero sponsors above 2,500 readers, Scale creates a fixed monthly bill where Substack charges $0.',
    ],
    trapsB: [
      '10% gross platform cut applies to every recurring renewal forever, even on subscribers you acquired via Google SEO, X, or LinkedIn.',
      'Zero visual email automations, zero API webhooks, zero custom segmentation branches, and zero native CPC sponsor marketplace.',
      'Charges a $50 one-time custom domain setup fee and forces readers into Substack app login walls that reduce external conversion control.',
    ],
    winnerBySize: [
      { range: '0 to 2,500 subscribers (free or <$420/mo MRR)', winner: 'Substack (paid <$420/mo) or beehiiv Launch (free)', reason: 'Both cost near $0 upfront; Substack Notes drives early organic discovery before the 10% cut stings.' },
      { range: '5,000 to 25,000 subscribers (paid or sponsored)', winner: 'beehiiv', reason: 'Saves $1,692 to $10,044/yr on paid newsletters and adds native Ad Network sponsorship income.' },
      { range: '50,000 to 100,000+ subscribers', winner: 'beehiiv', reason: 'Eliminates $21,120 to $43,464/yr in Substack fees while delivering full API, automations, and attribution.' },
    ],
    workedScenario: {
      heading: 'Worked Break-Even Example: Tech Writer With 650 Paid Readers at $10/mo',
      paragraphs: [
        'A solo semiconductor analyst grows to 9,000 total subscribers on Substack with 650 paid readers paying $10/mo ($6,500/mo gross MRR, $78,000/yr). Substack’s 10% fee removes $650/mo ($7,800/yr) every year.',
        'Migrating the Stripe billing relationship and reader list to beehiiv Scale annual (10,000 bracket: $85/mo = $1,020/yr) drops platform software cost from $7,800/yr to $1,020/yr. That keeps $6,780/yr ($20,340 over 3 years) without changing the reader price or interrupting active Stripe cards.',
        'Because beehiiv supports direct Stripe subscription migration without forcing readers to re-enter credit cards, churn during cutover stays below 1.5%.',
      ],
    },
    skipA: [
      'Skip beehiiv Scale if your publication is 100% free forever with zero ads, zero sponsorships, and zero automations: Substack stays $0 at 50,000 free readers.',
      'Skip beehiiv if 40%+ of your new paid subscribers organically arrive inside the Substack Notes social graph and your gross MRR is still under $1,500/mo.',
    ],
    skipB: [
      'Skip Substack the moment paid MRR passes $1,000/mo: paying $1,200 to $48,000/yr for zero automations and zero API control caps your business.',
      'Skip Substack if you monetize through B2B sponsorships, lead-magnet welcome drips, or affiliate funnels: Substack lacks both an ad marketplace and welcome automation flows.',
    ],
    relatedTiers: [
      { slug: '5000-subscribers', label: '5,000 Subscribers Cost Table' },
      { slug: '25000-subscribers', label: '25,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'substack-10-percent-fee-break-even', label: 'Substack 10% Break-Even & Exit Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Domain Warmup Checklist' },
    ],
    faqs: [
      {
        q: 'At what revenue does beehiiv become cheaper than Substack?',
        a: 'At exactly $420/mo in gross paid newsletter revenue (53 paid readers at $8/mo or 42 at $10/mo) on beehiiv Scale annual ($42/mo up to 2,500 total subs). At 10,000 total subscribers ($85/mo Scale annual), break-even sits at $850/mo paid MRR.',
      },
      {
        q: 'Can you migrate paid Substack subscribers to beehiiv without losing credit cards?',
        a: 'Yes. Because Substack runs on your own Stripe account, you connect that same Stripe account to beehiiv and import active Stripe subscription IDs so existing paid members renew automatically on beehiiv with 0% platform cut.',
      },
      {
        q: 'Does Substack charge 10% on free newsletters?',
        a: 'No. Substack is $0/mo for 100% free publications regardless of whether you have 1,000 or 100,000 subscribers. The 10% fee applies strictly to paid subscription revenue.',
      },
      {
        q: 'Which platform drives better subscriber growth in 2026?',
        a: 'Substack Notes drives strong organic discovery for cultural essays and opinion writers starting from zero. beehiiv Boosts and native Recommendations give media businesses paid acquisition ($1.50–$3.50 CPA) plus monetized outbound recommendations.',
      },
    ],
  },
  {
    slug: 'beehiiv-vs-kit',
    title: 'beehiiv vs Kit Pricing (2026): 1k–100k Cost Comparison',
    description:
      '2026 beehiiv vs Kit pricing from 1k to 100k subscribers. beehiiv saves $2,232/yr at 100k and charges 0% paid sub fees vs Kit 3.5% Commerce cut.',
    headline: 'beehiiv vs Kit (ConvertKit): 2026 Pricing & Creator Margin Matchup',
    aSlug: 'beehiiv',
    aName: 'beehiiv',
    aPlanLabel: 'Scale Annual (14% Off, 0% Cut)',
    bSlug: 'kit',
    bName: 'Kit (ConvertKit)',
    bPlanLabel: 'Creator Annual (17% Off, +0.6% Cut)',
    overallWinnerSlug: 'beehiiv',
    overallWinnerName: 'beehiiv',
    headlineSavings3Yr: 2700,
    benchmarkSubs: 50000,
    firstThreeLinesProof:
      'Compared across 1,000 to 100,000 active subscribers in 2026: Kit Creator annual beats beehiiv Scale below 5,000 readers ($24/mo vs $42/mo at 1k), nearly ties at 25,000 ($165/mo vs $163/mo), and loses decisively at scale. beehiiv saves $900/yr at 50,000 readers ($240 vs $315/mo) and $2,232/yr at 100,000 readers ($378 vs $564/mo) while charging 0% on paid subscriptions versus Kit Commerce’s 3.5% + $0.30 cut.',
    uniqueIntro:
      'beehiiv and Kit are the two dominant creator email engines of 2026, built for different revenue models. Kit excels at selling courses, digital downloads, coaching cohorts, and multi-branch tag funnels with a 10,000-subscriber free Newsletter tier. beehiiv excels at media-grade newsletters monetized via sponsorships (Ad Network), paid acquisition (Boosts), SEO web archives, and 0%-cut paid memberships. Below 10,000 subscribers their cash cost sits within $14/mo; above 50,000 subscribers beehiiv pulls ahead by thousands per year.',
    ladder: [
      {
        subs: 1000,
        label: '1,000',
        aMonthly: 49,
        bMonthly: 29,
        aAnnualMo: 42,
        bAnnualMo: 24,
        annualDiffUsd: 216,
        cheaper: 'b',
        note: 'Kit Creator ($24/mo annual) beats beehiiv Scale ($42/mo); both have $0 free plans.',
      },
      {
        subs: 5000,
        label: '5,000',
        aMonthly: 69,
        bMonthly: 79,
        aAnnualMo: 59,
        bAnnualMo: 66,
        annualDiffUsd: 84,
        cheaper: 'a',
        note: 'beehiiv Scale ($59/mo) edges ahead by $84/yr and includes native Ad Network.',
      },
      {
        subs: 10000,
        label: '10,000',
        aMonthly: 99,
        bMonthly: 119,
        aAnnualMo: 85,
        bAnnualMo: 99,
        annualDiffUsd: 168,
        cheaper: 'a',
        note: 'beehiiv saves $168/yr vs Kit Creator ($648/yr vs Kit Creator Pro at ~$139/mo).',
      },
      {
        subs: 25000,
        label: '25,000',
        aMonthly: 189,
        bMonthly: 199,
        aAnnualMo: 163,
        bAnnualMo: 165,
        annualDiffUsd: 24,
        cheaper: 'a',
        note: 'Virtual tie on base price ($163 vs $165); beehiiv wins on paid tiers and ads.',
      },
      {
        subs: 50000,
        label: '50,000',
        aMonthly: 279,
        bMonthly: 379,
        aAnnualMo: 240,
        bAnnualMo: 315,
        annualDiffUsd: 900,
        cheaper: 'a',
        note: 'beehiiv pulls ahead by $900/yr ($2,316/yr cheaper than Kit Creator Pro).',
      },
      {
        subs: 100000,
        label: '100,000',
        aMonthly: 439,
        bMonthly: 679,
        aAnnualMo: 378,
        bAnnualMo: 564,
        annualDiffUsd: 2232,
        cheaper: 'a',
        note: 'beehiiv saves $2,232/yr vs Creator and ~$4,452/yr vs Creator Pro ($749/mo).',
      },
    ],
    tco3Yr: {
      subs: 50000,
      aTotalUsd: 8640,
      bTotalUsd: 11340,
      savingsUsd: 2700,
      winnerName: 'beehiiv',
      formulaCode:
        '3-Year TCO at 50,000 Active Subscribers (36 Months, Unlimited Sends)\nKit Creator Annual (17% off):          $315/mo × 36 = $11,340\nKit Creator Pro Annual (+40% uplift):  $433/mo × 36 = $15,588\nbeehiiv Scale Annual (14% off, 0%):    $240/mo × 36 = $8,640\n3-Year Savings on beehiiv:             +$2,700 vs Creator (+$6,948 vs Creator Pro)',
      narrative:
        'Once you add Kit Commerce’s 0.6% platform margin above Stripe on $10,000/mo of paid subscriptions ($720/yr extra), beehiiv’s 3-year edge at 50,000 subscribers widens to $4,860.',
    },
    trapsA: [
      'Visual automation branching is newer and simpler than Kit’s mature tag, event, and link-trigger funnel engine.',
      'No native digital-course or one-off ebook checkout cart: beehiiv focuses strictly on recurring newsletter subscriptions and sponsorships.',
    ],
    trapsB: [
      'Deliverability reporting, subscriber scoring, and native Sponsor Network sit behind Creator Pro (+35%–40% price hike).',
      'Kit Commerce charges 3.5% + $0.30 per sale (vs beehiiv 0% + standard Stripe 2.9% + $0.30).',
      'Web archive SEO templates are minimal compared to beehiiv’s built-in publication CMS and custom routing.',
    ],
    winnerBySize: [
      { range: '1,000 to 10,000 subscribers (course / funnel builders)', winner: 'Kit (ConvertKit)', reason: 'Free up to 10k for basic newsletters and unmatched tag-based launch sequences starting at $24/mo.' },
      { range: '5,000 to 25,000 subscribers (media & paid newsletters)', winner: 'beehiiv', reason: 'Lower monthly rate ($59–$163/mo) plus native Ad Network sponsorships and 0% cut on paid memberships.' },
      { range: '50,000 to 100,000+ subscribers', winner: 'beehiiv', reason: 'Saves $900 to $4,452/yr against Kit Creator and Creator Pro with unlimited sends.' },
    ],
    workedScenario: {
      heading: 'Worked Monetization Comparison: 50,000-Reader Finance Creator',
      paragraphs: [
        'Compare two 50,000-subscriber operators: Operator A sells a $299 cohort course twice a year using 12-step behavior-tagged email funnels; Operator B runs a 3x/week market briefing monetized via $1,200/issue sponsorships and $12/mo paid memberships.',
        'Operator A belongs on Kit Creator annual ($3,780/yr): Kit’s visual funnel triggers, buyer-tag exclusions, and Stripe/Teachable webhooks outperform beehiiv’s simpler automations and easily justify the $900/yr price premium over beehiiv.',
        'Operator B belongs on beehiiv Scale annual ($2,880/yr): beehiiv saves $900/yr in base fees, avoids Kit Commerce’s 0.6% extra transaction fee on memberships, and plugs straight into the beehiiv Ad Network to fill unsold sponsor slots automatically.',
      ],
    },
    skipA: [
      'Skip beehiiv if your business sells high-ticket courses, evergreen webinar sequences, or complex multi-product digital funnels: Kit’s tag automation engine is far stronger.',
      'Skip beehiiv if you need a $0 free tier between 2,501 and 10,000 subscribers: Kit Newsletter covers up to 10,000 free.',
    ],
    skipB: [
      'Skip Kit if you monetize primarily through newsletter ads, paid subscriptions, or SEO web archives: beehiiv is cheaper at 50k–100k and takes 0% of subscription revenue.',
      'Skip Kit Creator Pro ($139–$749/mo) unless you strictly need Facebook Custom Audience sync and built-in deliverability reports.',
    ],
    relatedTiers: [
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
      { slug: '50000-subscribers', label: '50,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'substack-10-percent-fee-break-even', label: 'Paid Newsletter Margin Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Zero-Drop Migration Checklist' },
    ],
    faqs: [
      {
        q: 'Which has better email deliverability in 2026: beehiiv or Kit?',
        a: 'Both maintain strong shared-IP reputations and one-click SPF/DKIM/DMARC authentication, routinely landing 98%+ delivery on clean lists. Kit gives granular engagement scoring on Creator Pro, while beehiiv includes Smart Warming and native bounce suppression on Scale.',
      },
      {
        q: 'Is Kit free plan better than beehiiv Launch?',
        a: 'Kit Newsletter covers 4x more free subscribers (10,000 vs 2,500 on beehiiv Launch) and allows 1 basic automation. However, beehiiv Launch includes a cleaner SEO newsletter website and custom domain support without forcing Kit Recommendations.',
      },
      {
        q: 'Does beehiiv charge transaction fees like Kit Commerce?',
        a: 'No. beehiiv charges 0% platform fee on paid newsletter subscriptions (you pay only standard Stripe processing of 2.9% + $0.30). Kit Commerce charges 3.5% + $0.30 total (+0.6% platform margin).',
      },
      {
        q: 'Can you use Kit Sponsor Network on the standard Creator plan?',
        a: 'Kit Sponsor Network requires Creator Pro and at least 10,000 subscribers with a curated revenue share, whereas beehiiv Ad Network opens immediately on Scale with self-serve CPC placements.',
      },
    ],
  },
  {
    slug: 'mailchimp-vs-klaviyo',
    title: 'Mailchimp vs Klaviyo Pricing (2026): 1k–100k DTC Costs',
    description:
      '2026 Mailchimp vs Klaviyo pricing (1k–100k contacts). Mailchimp bloat loses under 10k, yet Klaviyo hits $1,420/mo at 100k with 10x send caps.',
    headline: 'Mailchimp vs Klaviyo: 2026 Pricing, Contact Bloat & Auto-Upgrades',
    aSlug: 'mailchimp',
    aName: 'Mailchimp',
    aPlanLabel: 'Standard (w/ 18% Bloat)',
    bSlug: 'klaviyo',
    bName: 'Klaviyo',
    bPlanLabel: 'Email (Active Profiles)',
    overallWinnerSlug: 'klaviyo',
    overallWinnerName: 'Klaviyo (for E-comm) / Neither (for Newsletters)',
    headlineSavings3Yr: 1980,
    benchmarkSubs: 25000,
    firstThreeLinesProof:
      'Verified across 1,000 to 100,000 contacts in 2026: Mailchimp Standard with 18% unsubscribed bloat costs $215/mo at 10k active readers versus Klaviyo Email at $150/mo, making Klaviyo $780/yr cheaper at 10k if you suppress cold profiles. Above 25,000 contacts the curve flips sharply: Klaviyo rises to $400/mo at 25k, $720/mo at 50k, and $1,420/mo at 100k ($2,760/yr pricier than bloated Mailchimp at $1,190/mo).',
    uniqueIntro:
      'Mailchimp vs Klaviyo is the classic Shopify and DTC brand showdown, and both platforms carry billing traps that push real invoices far above sticker rates. Mailchimp bills unsubscribed contacts and duplicate audiences until manually archived. Klaviyo enforces automatic tier upgrades whenever active store profiles cross a ceiling and caps monthly sends at 10x profiles. For pure newsletters, both platforms are overpriced compared to beehiiv or MailerLite, yet for e-commerce stores generating $30k+/mo, Klaviyo’s deep Shopify order-event flows routinely recover 10x its price premium.',
    ladder: [
      {
        subs: 1000,
        label: '1,000',
        aMonthly: 45,
        bMonthly: 30,
        aAnnualMo: 45,
        bAnnualMo: 30,
        annualDiffUsd: 180,
        cheaper: 'b',
        note: 'Klaviyo ($30) beats Mailchimp ($45) at 1,000 active contacts.',
      },
      {
        subs: 5000,
        label: '5,000',
        aMonthly: 135,
        bMonthly: 100,
        aAnnualMo: 135,
        bAnnualMo: 100,
        annualDiffUsd: 420,
        cheaper: 'b',
        note: 'Klaviyo ($100) beats Mailchimp’s bloated 10k jump ($135) by $420/yr.',
      },
      {
        subs: 10000,
        label: '10,000',
        aMonthly: 215,
        bMonthly: 150,
        aAnnualMo: 215,
        bAnnualMo: 150,
        annualDiffUsd: 780,
        cheaper: 'b',
        note: 'Klaviyo wins by $780/yr at 10k until profile spikes trigger $270/mo auto-upgrade.',
      },
      {
        subs: 25000,
        label: '25,000',
        aMonthly: 345,
        bMonthly: 400,
        aAnnualMo: 345,
        bAnnualMo: 400,
        annualDiffUsd: 660,
        cheaper: 'a',
        note: 'Crossover point: Klaviyo ($400/mo) becomes $660/yr pricier than Mailchimp ($345/mo).',
      },
      {
        subs: 50000,
        label: '50,000',
        aMonthly: 685,
        bMonthly: 720,
        aAnnualMo: 685,
        bAnnualMo: 720,
        annualDiffUsd: 420,
        cheaper: 'a',
        note: 'Both cross $8,200+/yr; Klaviyo costs $8,640/yr with a strict 500k monthly send wall.',
      },
      {
        subs: 100000,
        label: '100,000',
        aMonthly: 1190,
        bMonthly: 1420,
        aAnnualMo: 1190,
        bAnnualMo: 1420,
        annualDiffUsd: 2760,
        cheaper: 'a',
        note: 'Klaviyo ($17,040/yr) exceeds bloated Mailchimp 130k ($14,280/yr) by $2,760/yr.',
      },
    ],
    tco3Yr: {
      subs: 25000,
      aTotalUsd: 12420,
      bTotalUsd: 14400,
      savingsUsd: 1980,
      winnerName: 'Mailchimp on raw bill; Klaviyo on Shopify ROI',
      formulaCode:
        '3-Year TCO at 25,000 Active Contacts (36 Months, 0% Standard Annual Discount)\nMailchimp Standard (29,500 w/ 18% bloat): $345/mo × 36 = $12,420\nKlaviyo Email (25,000 active profiles):   $400/mo × 36 = $14,400\nRaw 3-Year Software Spread:               Mailchimp -$1,980 cheaper (vs MailerLite $4,824)',
      narrative:
        'Neither Mailchimp ($12,420) nor Klaviyo ($14,400) is cheap at 25,000 contacts. Klaviyo earns its $1,980 extra 3-year cost only if its granular Shopify cart, browse, and predictive LTV flows lift store revenue by at least $60/mo, which active DTC stores hit in 24 hours.',
    },
    trapsA: [
      'Charges for unsubscribed and non-subscribed contacts (+18% typical bloat) plus duplicate contacts across Audiences.',
      'Weaker Shopify event sync than Klaviyo: lacks native SKU-level predictive churn, back-in-stock alerts, and deep line-item flow splits.',
      'Crossing 100,000 total contacts triggers the 130,000-contact tier at $1,190/mo.',
    ],
    trapsB: [
      'Auto-upgrade billing forces immediate tier jumps whenever active profiles cross a threshold, including non-subscribers synced from Shopify checkout.',
      'Strict 10x monthly email send cap (250k emails at 25k profiles) hits daily or BFCM promo senders hard.',
      'Zero standard annual prepay discount on SMB self-serve tiers, plus SMS billing adds $150–$1,500+/mo rapidly.',
    ],
    winnerBySize: [
      { range: '1,000 to 10,000 contacts (Shopify / WooCommerce)', winner: 'Klaviyo', reason: 'Cheaper than bloated Mailchimp ($30–$150 vs $45–$215) with far stronger e-commerce revenue flows.' },
      { range: '25,000 to 100,000 contacts (Active DTC E-comm)', winner: 'Klaviyo (with 30-day suppression)', reason: 'Higher monthly fee ($400–$1,420), but superior abandoned-checkout and replenishment attribution covers the $35–$230/mo delta.' },
      { range: 'Any size (Non-e-commerce / Newsletters / B2B)', winner: 'Neither (pick beehiiv, MailerLite, or Brevo)', reason: 'Paying $345–$1,420/mo without store-event attribution wastes $3,000 to $12,000/yr.' },
    ],
    workedScenario: {
      heading: 'Worked Store Breakdown: $85k/mo Shopify Brand at 25,000 Profiles',
      paragraphs: [
        'A DTC skincare store on Shopify holds 25,000 active profiles (18,000 opted-in email subscribers plus 7,000 past checkout customers who never opted into marketing). On Klaviyo Email, those 7,000 non-opted-in profiles still count as billable active profiles unless explicitly suppressed, locking the store into the $400/mo tier ($4,800/yr).',
        'By building a 30-day Klaviyo sunset segment that suppresses anyone with 0 opens in 180 days and 0 orders in 365 days, active profiles drop from 25,000 to 17,800. That lowers the Klaviyo bill to the 20k tier ($375/mo) or 15k tier ($270/mo) after deeper cleaning, saving $1,560/yr while keeping 28% of store revenue ($23,800/mo) attributed to Klaviyo flows.',
        'Moving that store to Mailchimp Standard ($345/mo bloated) would save almost nothing while forfeiting dynamic browse-abandonment and replenishment splits worth $3,500+/mo in recovered carts.',
      ],
    },
    skipA: [
      'Skip Mailchimp for Shopify and WooCommerce stores: Klaviyo is cheaper up to 10,000 contacts and produces materially higher automated flow revenue at 25k–100k.',
      'Skip Mailchimp for newsletters and B2B content marketing: MailerLite ($53/mo at 10k) and beehiiv ($85/mo at 10k) cut Mailchimp bills by 60%–75%.',
    ],
    skipB: [
      'Skip Klaviyo completely if you do not sell physical or e-commerce SKU products: paying $400–$1,420/mo with a 10x send cap for editorial emails burns cash.',
      'Skip Klaviyo if you refuse to schedule monthly profile suppression: unpruned Shopify syncs inflate Klaviyo bills by 25%–45% within 12 months.',
    ],
    relatedTiers: [
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
      { slug: '50000-subscribers', label: '50,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'klaviyo-active-profile-pricing-audit', label: 'Klaviyo Active Profile Suppression Playbook' },
      { slug: 'mailchimp-unsubscribed-contact-trap', label: 'Mailchimp Unsubscribed Bloat Playbook' },
    ],
    faqs: [
      {
        q: 'Why is Klaviyo cheaper than Mailchimp at 10,000 subscribers?',
        a: 'Klaviyo charges $150/mo at 10,000 active profiles. Mailchimp lists $135/mo at 10,000 contacts, but once 18% unsubscribed records push total contacts to 11,800, Mailchimp bumps you to the 15,000 bracket at $215/mo ($65/mo higher than Klaviyo).',
      },
      {
        q: 'Does Klaviyo charge for unsubscribed or suppressed profiles?',
        a: 'Klaviyo does not charge for explicitly Suppressed profiles. However, non-subscribed Shopify checkout buyers who did not opt into marketing remain billable Active Profiles until you manually or programmatically suppress them.',
      },
      {
        q: 'Which platform has better SMS + Email unification?',
        a: 'Klaviyo wins decisively: email and SMS share one real-time customer profile, attribution window, and flow canvas, whereas Mailchimp treats SMS as a bolted-on add-on with weaker e-commerce triggers.',
      },
      {
        q: 'What if I am an e-commerce store on a tight budget under $150/mo?',
        a: 'Run MailerLite ($35–$53/mo annual) or Brevo ($26–$44/mo annual) with basic Shopify sync until monthly store revenue passes $15,000/mo, then migrate to Klaviyo once abandoned-cart lift easily funds the $150–$400/mo fee.',
      },
    ],
  },
  {
    slug: 'mailerlite-vs-kit',
    title: 'MailerLite vs Kit Pricing (2026): Save $1,656 in 3 Yrs',
    description:
      '2026 MailerLite vs Kit pricing (1k–100k subs). MailerLite saves $1,656 over 3 years at 10k subs, while Kit wins on its 10k free tier and tag funnels.',
    headline: 'MailerLite vs Kit (ConvertKit): 2026 Pricing & Automation Matchup',
    aSlug: 'mailerlite',
    aName: 'MailerLite',
    aPlanLabel: 'Growing Business (Annual, 10% Off)',
    bSlug: 'kit',
    bName: 'Kit (ConvertKit)',
    bPlanLabel: 'Creator (Annual, 17% Off)',
    overallWinnerSlug: 'mailerlite',
    overallWinnerName: 'MailerLite (Cost) / Kit (Funnels)',
    headlineSavings3Yr: 1656,
    benchmarkSubs: 10000,
    firstThreeLinesProof:
      'Verified across 1,000 to 100,000 active subscribers in 2026: MailerLite Growing Business annual undercuts Kit Creator annual at every single paid tier ($14 vs $24/mo at 1k, $35 vs $66/mo at 5k, $53 vs $99/mo at 10k saving $1,656 over 3 years, and $494 vs $564/mo at 100k). Both provide unlimited sends and zero billing on unsubscribed contacts.',
    uniqueIntro:
      'MailerLite and Kit are the two cleanest active-subscriber ESPs in 2026: neither bills unsubscribed addresses, neither double-bills duplicate tags or groups, and both include unlimited monthly sends on paid tiers. The real split is cash efficiency versus creator commerce depth. MailerLite costs 12% to 47% less across every bracket and includes a polished drag-and-drop newsletter builder. Kit counters with a 10,000-subscriber free Newsletter plan (versus MailerLite’s 1,000-subscriber free cap) and deeper multi-trigger visual funnel automations for course and digital-product launches.',
    ladder: [
      {
        subs: 1000,
        label: '1,000',
        aMonthly: 15,
        bMonthly: 29,
        aAnnualMo: 14,
        bAnnualMo: 24,
        annualDiffUsd: 120,
        cheaper: 'a',
        note: 'MailerLite saves $120/yr paid; both offer $0 free tiers at 1,000 subscribers.',
      },
      {
        subs: 5000,
        label: '5,000',
        aMonthly: 39,
        bMonthly: 79,
        aAnnualMo: 35,
        bAnnualMo: 66,
        annualDiffUsd: 372,
        cheaper: 'a',
        note: 'MailerLite Growing Business is 47.0% cheaper than Kit Creator ($420 vs $792/yr).',
      },
      {
        subs: 10000,
        label: '10,000',
        aMonthly: 59,
        bMonthly: 119,
        aAnnualMo: 53,
        bAnnualMo: 99,
        annualDiffUsd: 552,
        cheaper: 'a',
        note: 'MailerLite saves $552/yr ($1,656 over 3 years) with unlimited sends.',
      },
      {
        subs: 25000,
        label: '25,000',
        aMonthly: 149,
        bMonthly: 199,
        aAnnualMo: 134,
        bAnnualMo: 165,
        annualDiffUsd: 372,
        cheaper: 'a',
        note: 'MailerLite saves $372/yr vs Creator (~$1,188/yr vs Kit Creator Pro).',
      },
      {
        subs: 50000,
        label: '50,000',
        aMonthly: 289,
        bMonthly: 379,
        aAnnualMo: 260,
        bAnnualMo: 315,
        annualDiffUsd: 660,
        cheaper: 'a',
        note: 'MailerLite saves $660/yr; MailerLite Advanced ($350/mo) exceeds Kit Creator ($315).',
      },
      {
        subs: 100000,
        label: '100,000',
        aMonthly: 549,
        bMonthly: 679,
        aAnnualMo: 494,
        bAnnualMo: 564,
        annualDiffUsd: 840,
        cheaper: 'a',
        note: 'MailerLite saves $840/yr on Growing Business (both lose to beehiiv $378/mo at 100k).',
      },
    ],
    tco3Yr: {
      subs: 10000,
      aTotalUsd: 1908,
      bTotalUsd: 3564,
      savingsUsd: 1656,
      winnerName: 'MailerLite',
      formulaCode:
        '3-Year TCO at 10,000 Active Subscribers (36 Months, Unlimited Sends)\nMailerLite Growing Business Annual (10% off): $53/mo × 36 = $1,908\nKit Creator Annual (17% off):                 $99/mo × 36 = $3,564\n3-Year Savings on MailerLite:                 +$1,656 (46.5% cheaper)',
      narrative:
        'If you require MailerLite Advanced (~$80/mo annual at 10k = $2,880 over 3 years) for multiple automation triggers and custom HTML editing, MailerLite still beats Kit Creator ($3,564) by $684 over 3 years.',
    },
    trapsA: [
      'Free tier stops at 1,000 subscribers (12,000 emails/mo), forcing earlier paid upgrades than Kit’s 10,000-subscriber free cap.',
      'Growing Business allows only 1 trigger per automation workflow; multi-trigger flows and custom HTML editors require upgrading to Advanced (+35%–50%).',
      'No native Creator Network or newsletter ad marketplace for organic cross-promotion.',
    ],
    trapsB: [
      'Costs 46%–71% more than MailerLite Growing Business between 1,000 and 10,000 paid subscribers.',
      'Kit Commerce takes 3.5% + $0.30 per transaction on digital sales and paid newsletters (+0.6% above Stripe).',
      'Visual email styling is intentionally minimal; brands wanting image-heavy magazine layouts find Kit rigid.',
    ],
    winnerBySize: [
      { range: '1,001 to 10,000 subscribers (zero budget, 1 sequence)', winner: 'Kit Newsletter ($0 Free)', reason: 'MailerLite stops being free at 1,000 subscribers, whereas Kit covers 10,000 free.' },
      { range: '1,000 to 50,000 paid subscribers (standard newsletters)', winner: 'MailerLite Growing Business', reason: 'Saves $120 to $660/yr with unlimited sends and a cleaner drag-and-drop builder.' },
      { range: 'Any size (multi-product course & funnel creators)', winner: 'Kit Creator', reason: 'Multiple automation entry triggers, link-click tagging, and native Creator Network recommendations justify the extra $31–$55/mo.' },
    ],
    workedScenario: {
      heading: 'Worked Comparison: 5,000-Subscriber Local B2B Newsletter vs Digital Product Creator',
      paragraphs: [
        'A regional accounting firm runs a 5,000-subscriber tax-tip newsletter plus one 4-email client onboarding welcome series. On MailerLite Growing Business annual, total cost is $420/yr ($35/mo) with unlimited sends, polished visual blocks, and zero billing on unsubscribed contacts. That saves $372/yr versus Kit Creator ($792/yr).',
        'Conversely, a Notion template creator with 5,000 subscribers sells 6 digital products using conditional upsell sequences triggered when a reader clicks a product link twice without buying. On MailerLite, multiple automation triggers require upgrading to Advanced (~$53/mo annual = $636/yr), narrowing the gap with Kit Creator ($66/mo annual = $792/yr) to just $13/mo, which Kit’s native Creator Network growth easily recovers.',
      ],
    },
    skipA: [
      'Skip MailerLite if you have 1,001 to 9,500 subscribers and $0 budget right now: Kit Newsletter gives you 10,000 subscribers free.',
      'Skip MailerLite if you rely on multi-trigger sales funnels and cross-creator recommendation swaps: Kit does both natively.',
    ],
    skipB: [
      'Skip Kit if you only send weekly newsletters plus a simple welcome sequence: MailerLite Growing Business saves 47% at 5k–10k subscribers.',
      'Skip Kit above 50,000 subscribers if you run a pure media publication: beehiiv Scale ($240–$378/mo annual) beats both Kit and MailerLite.',
    ],
    relatedTiers: [
      { slug: '1000-subscribers', label: '1,000 Subscribers Cost Table' },
      { slug: '5000-subscribers', label: '5,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'ESP Migration Warmup Playbook' },
      { slug: 'substack-10-percent-fee-break-even', label: 'Paid Newsletter Break-Even Guide' },
    ],
    faqs: [
      {
        q: 'How do MailerLite and Kit free plans compare in 2026?',
        a: 'MailerLite Free covers up to 1,000 subscribers and 12,000 monthly emails, while Kit Newsletter covers up to 10,000 subscribers with 1 basic visual automation and 1 sequence. Once you need multi-step paid automation at 5k–10k subs, MailerLite costs 47% less.',
      },
      {
        q: 'Does MailerLite deliverability match Kit in 2026?',
        a: 'Yes. MailerLite enforces strict manual account approval and anti-spam reviews before your first send, which keeps its shared IP pools clean and on par with Kit for inbox placement.',
      },
      {
        q: 'Which platform is easier for visual HTML newsletter layouts?',
        a: 'MailerLite wins cleanly with its drag-and-drop content blocks, embedded RSS feeds, interactive survey blocks, and countdown timers included on Growing Business.',
      },
      {
        q: 'Can you sell paid newsletters on MailerLite without platform fees?',
        a: 'Yes. MailerLite integrates directly with Stripe for paid subscriptions and digital products with 0% MailerLite platform fee (Stripe processing only), beating Kit Commerce’s 3.5% + $0.30 rate.',
      },
    ],
  },
  {
    slug: 'brevo-vs-mailchimp',
    title: 'Brevo vs Mailchimp Pricing (2026): Volume vs Bloat Math',
    description:
      '2026 Brevo vs Mailchimp cost breakdown from 1k to 100k contacts. Brevo volume pricing saves $3,180/yr at 25k weekly senders, but daily sends invert it.',
    headline: 'Brevo vs Mailchimp: 2026 Volume Pricing vs Contact-Bloat Costs',
    aSlug: 'brevo',
    aName: 'Brevo',
    aPlanLabel: 'Starter/Biz Annual (4x/mo est)',
    bSlug: 'mailchimp',
    bName: 'Mailchimp',
    bPlanLabel: 'Standard (w/ 18% Bloat)',
    overallWinnerSlug: 'brevo',
    overallWinnerName: 'Brevo (for <=8 sends/mo)',
    headlineSavings3Yr: 9540,
    benchmarkSubs: 25000,
    firstThreeLinesProof:
      'Verified across 1,000 to 100,000 subscribers at a weekly 4-send cadence in 2026: Brevo annual runs $44/mo ($528/yr) at 10k and $80/mo ($960/yr) at 25k with unlimited stored contacts, while Mailchimp Standard with 18% unsubscribed bloat hits $215/mo at 10k and $345/mo ($4,140/yr) at 25k. Switching a weekly 25,000-reader list from Mailchimp to Brevo saves $3,180/yr ($9,540 over 3 years), a 76.8% bill cut.',
    uniqueIntro:
      'Brevo (formerly Sendinblue) and Mailchimp sit at opposite ends of email pricing economics. Mailchimp charges rent on every stored contact row in your database, including unsubscribed records and duplicates, whether you email them once a quarter or ten times a month. Brevo stores 100,000+ contacts for $0 and meters strictly on monthly email volume sent. That lets Brevo crush Mailchimp by 75% to 82% for weekly, bi-weekly, or monthly senders, while introducing one critical caveat: high-frequency daily senders (20+ sends/month) rapidly erase Brevo’s price advantage.',
    ladder: [
      {
        subs: 1000,
        label: '1,000',
        aMonthly: 9,
        bMonthly: 45,
        aAnnualMo: 8,
        bAnnualMo: 45,
        annualDiffUsd: 444,
        cheaper: 'a',
        note: 'Brevo 4x/mo ($8 annual) beats Mailchimp ($45) by 82.2%; add +$12 if removing Starter logo.',
      },
      {
        subs: 5000,
        label: '5,000',
        aMonthly: 29,
        bMonthly: 135,
        aAnnualMo: 26,
        bAnnualMo: 135,
        annualDiffUsd: 1308,
        cheaper: 'a',
        note: 'Brevo 20k emails/mo ($26 annual) saves $1,308/yr vs bloated Mailchimp ($135/mo).',
      },
      {
        subs: 10000,
        label: '10,000',
        aMonthly: 49,
        bMonthly: 215,
        aAnnualMo: 44,
        bAnnualMo: 215,
        annualDiffUsd: 2052,
        cheaper: 'a',
        note: 'Brevo 40k emails/mo ($44 annual) slashes Mailchimp’s bloated $215/mo bill by 79.5%.',
      },
      {
        subs: 25000,
        label: '25,000',
        aMonthly: 89,
        bMonthly: 345,
        aAnnualMo: 80,
        bAnnualMo: 345,
        annualDiffUsd: 3180,
        cheaper: 'a',
        note: 'Brevo 100k emails/mo ($80 annual) beats Mailchimp ($345/mo) by 76.8%.',
      },
      {
        subs: 50000,
        label: '50,000',
        aMonthly: 189,
        bMonthly: 685,
        aAnnualMo: 170,
        bAnnualMo: 685,
        annualDiffUsd: 6180,
        cheaper: 'a',
        note: 'Brevo 200k emails/mo ($170 annual) saves $6,180/yr vs Mailchimp 75k bloat cliff.',
      },
      {
        subs: 100000,
        label: '100,000',
        aMonthly: 359,
        bMonthly: 1190,
        aAnnualMo: 323,
        bAnnualMo: 1190,
        annualDiffUsd: 10404,
        cheaper: 'a',
        note: 'Brevo 400k emails/mo ($323 annual) saves $10,404/yr vs Mailchimp 130k ($1,190).',
      },
    ],
    tco3Yr: {
      subs: 25000,
      aTotalUsd: 2880,
      bTotalUsd: 12420,
      savingsUsd: 9540,
      winnerName: 'Brevo',
      formulaCode:
        '3-Year TCO at 25,000 Active Subscribers (4 Weekly Sends = 100,000 Emails/Mo)\nMailchimp Standard (29,500 w/ 18% bloat):     $345/mo × 36 = $12,420\nBrevo Starter/Biz Annual (100k emails, -10%): $80/mo  × 36 = $2,880\n3-Year Savings on Brevo:                      +$9,540 (76.8% lower total spend)\n\nCADENCE STRESS TEST (Daily 20 Sends/Mo = 500,000 Emails/Mo):\nBrevo jumps to ~$440+/mo ($15,840/3yr) -> loses to beehiiv ($5,868) & MailerLite ($4,824)!',
      narrative:
        'The cadence stress test decides this matchup: Brevo is a massive bargain for weekly and bi-weekly businesses, yet daily senders should skip both Brevo and Mailchimp in favor of unlimited-send beehiiv or MailerLite.',
    },
    trapsA: [
      'Starter plan stamps a Brevo logo in every email footer unless you pay a +$12/mo branding removal add-on; Business ($18+ entry) removes it automatically.',
      'Starter caps marketing automation at 2,000 contacts total; scaling automations requires Business.',
      'High-frequency senders (12–25 sends/month) burn through monthly email credits rapidly, flipping Brevo from cheapest to expensive.',
    ],
    trapsB: [
      'Bills unsubscribed and non-subscribed records (+18% average overhang) even when you only email your list once a month.',
      'Charges twice for contacts stored in separate Audiences.',
      'Crossing 100,000 total contacts forces the 130k bracket at $1,190/mo.',
    ],
    winnerBySize: [
      { range: '1,000 to 100,000 contacts (1 to 8 sends/month)', winner: 'Brevo', reason: 'Unlimited contact storage saves $444 to $10,404/yr against bloated Mailchimp tiers.' },
      { range: 'Large dormant / seasonal lists (50k contacts emailed 1x/month)', winner: 'Brevo ($44–$80/mo)', reason: 'Storing 50,000 contacts and sending 50,000 emails/mo costs under $80/mo on Brevo vs $685/mo on Mailchimp.' },
      { range: 'Daily senders (15–30 sends/month at 25k+)', winner: 'Neither (pick beehiiv or MailerLite)', reason: 'Daily volume breaks Brevo’s email meter and Mailchimp’s 12x send limit.' },
    ],
    workedScenario: {
      heading: 'Worked Seasonal List Case: 45,000-Contact Event & Conference Organizer',
      paragraphs: [
        'An annual B2B conference organizer holds 45,000 past attendees and sponsors in its CRM, emailing the full list only twice per month (90,000 emails/month) with zero daily blasts.',
        'On Mailchimp Standard, 45,000 active contacts plus 8,100 unsubscribed records (53,100 total) forces the 75,000-contact tier at $685/mo ($8,220/yr). That means paying $685 every month even during quiet off-season months when only 15,000 emails go out.',
        'On Brevo annual (100,000 monthly emails tier), storing all 53,100 contacts costs $0 and sending 90,000 emails/month costs $80/mo ($960/yr). That saves $7,260 every single year ($21,780 over 3 years) while folding transactional SMTP ticket receipts into the same plan.',
      ],
    },
    skipA: [
      'Skip Brevo if you publish a daily newsletter (20+ sends/month) to 15,000+ subscribers: unlimited-send MailerLite ($134/mo at 25k) and beehiiv ($163/mo at 25k) beat Brevo by $250+/mo.',
      'Skip Brevo Starter if you need marketing automation above 2,000 contacts or unbranded footers without the +$12/mo add-on.',
    ],
    skipB: [
      'Skip Mailchimp completely if you hold a large CRM list and send fewer than 8 campaigns per month: paying contact-storage rent wastes 75%–90% of your email budget.',
      'Skip Mailchimp if you want unified marketing and transactional SMTP emails in one bill (Mailchimp charges extra for Transactional Email blocks).',
    ],
    relatedTiers: [
      { slug: '25000-subscribers', label: '25,000 Subscribers Cost Table' },
      { slug: '100000-subscribers', label: '100,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'mailchimp-unsubscribed-contact-trap', label: 'Mailchimp Unsubscribed Bloat Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Migrating Off Mailchimp Safely' },
    ],
    faqs: [
      {
        q: 'Does Brevo really allow unlimited contacts on paid plans?',
        a: 'Yes. Brevo stores 100,000+ contacts (and millions on Enterprise) with zero per-contact rent: you pay solely for the monthly email volume tier you send.',
      },
      {
        q: 'Does Brevo include transactional SMTP emails in the same plan?',
        a: 'Yes. Your monthly email allowance on Brevo covers both marketing campaigns and transactional SMTP/API emails (password resets, invoices, receipts), eliminating Mailchimp’s separate Transactional Email add-on.',
      },
      {
        q: 'When does Brevo become more expensive than Mailchimp?',
        a: 'Only if you send 12+ full-list emails per month at 25,000+ subscribers. At that cadence, Mailchimp also hits its 12x send ceiling, meaning unlimited-send beehiiv or MailerLite beats both.',
      },
      {
        q: 'How much does Brevo cost for 10,000 subscribers sending weekly?',
        a: 'Sending 4 weekly emails to 10,000 subscribers uses 40,000 emails/month, which costs $49/mo monthly or $44/mo billed annually ($528/yr) compared to $215/mo ($2,580/yr) on bloated Mailchimp Standard.',
      },
    ],
  },
  {
    slug: 'mailchimp-vs-mailerlite',
    title: 'Mailchimp vs MailerLite Pricing (2026): Save $1,944/yr',
    description:
      '2026 Mailchimp vs MailerLite pricing from 1k to 100k subs. MailerLite saves $1,944/yr at 10k ($5,832 in 3 yrs) with unlimited sends and zero bloat.',
    headline: 'Mailchimp vs MailerLite: 2026 Pricing & Active-Only Savings Breakdown',
    aSlug: 'mailchimp',
    aName: 'Mailchimp',
    aPlanLabel: 'Standard (w/ 18% Bloat)',
    bSlug: 'mailerlite',
    bName: 'MailerLite',
    bPlanLabel: 'Growing Business (Annual, 10% Off)',
    overallWinnerSlug: 'mailerlite',
    overallWinnerName: 'MailerLite',
    headlineSavings3Yr: 5832,
    benchmarkSubs: 10000,
    firstThreeLinesProof:
      'Verified across 6 subscriber tiers in 2026 (1,000 to 100,000 active readers): MailerLite Growing Business annual costs $53/mo ($636/yr) at 10,000 subscribers with unlimited sends and zero billing on unsubscribed addresses. Mailchimp Standard hits $215/mo ($2,580/yr) once 18% unsubscribed bloat pushes billable headcount to 11,800, meaning MailerLite saves $1,944/yr ($5,832 over 3 years) at 10k and $8,352/yr at 100k.',
    uniqueIntro:
      'Mailchimp vs MailerLite is the clearest apples-to-apples switch in SMB email marketing because both platforms target newsletters, agencies, SaaS teams, and visual drag-and-drop campaign builders. Yet MailerLite undercuts bloated Mailchimp by 58% to 75% at every single bracket from 1,000 to 100,000 subscribers. MailerLite stops billing the second a contact unsubscribes, drops monthly send ceilings completely on paid plans, and gives a 10% annual prepay discount. Mailchimp charges for dead unsubscribed rows, caps Standard sends at 12x contacts, and offers 0% standard annual discount.',
    ladder: [
      {
        subs: 1000,
        label: '1,000',
        aMonthly: 45,
        bMonthly: 15,
        aAnnualMo: 45,
        bAnnualMo: 14,
        annualDiffUsd: 372,
        cheaper: 'b',
        note: 'MailerLite is $0 free up to 1k (12k sends) or $14/mo annual unlimited vs Mailchimp $45/mo.',
      },
      {
        subs: 5000,
        label: '5,000',
        aMonthly: 135,
        bMonthly: 39,
        aAnnualMo: 135,
        bAnnualMo: 35,
        annualDiffUsd: 1200,
        cheaper: 'b',
        note: 'MailerLite ($35/mo annual) slashes bloated Mailchimp ($135/mo) by 74.1%.',
      },
      {
        subs: 10000,
        label: '10,000',
        aMonthly: 215,
        bMonthly: 59,
        aAnnualMo: 215,
        bAnnualMo: 53,
        annualDiffUsd: 1944,
        cheaper: 'b',
        note: 'Peak SMB spread: $636/yr on MailerLite vs $2,580/yr on Mailchimp ($1,944/yr saved).',
      },
      {
        subs: 25000,
        label: '25,000',
        aMonthly: 345,
        bMonthly: 149,
        aAnnualMo: 345,
        bAnnualMo: 134,
        annualDiffUsd: 2532,
        cheaper: 'b',
        note: 'MailerLite ($134/mo) saves $2,532/yr with unlimited sends and zero contact bloat.',
      },
      {
        subs: 50000,
        label: '50,000',
        aMonthly: 685,
        bMonthly: 289,
        aAnnualMo: 685,
        bAnnualMo: 260,
        annualDiffUsd: 5100,
        cheaper: 'b',
        note: 'Mailchimp’s 59k bloat jump ($685/mo) costs 2.63x MailerLite ($260/mo annual).',
      },
      {
        subs: 100000,
        label: '100,000',
        aMonthly: 1190,
        bMonthly: 549,
        aAnnualMo: 1190,
        bAnnualMo: 494,
        annualDiffUsd: 8352,
        cheaper: 'b',
        note: 'MailerLite saves $8,352/yr ($25,056 over 3 years) vs Mailchimp 130k ($1,190/mo).',
      },
    ],
    tco3Yr: {
      subs: 10000,
      aTotalUsd: 7740,
      bTotalUsd: 1908,
      savingsUsd: 5832,
      winnerName: 'MailerLite',
      formulaCode:
        '3-Year TCO at 10,000 Active Subscribers (36 Months)\nMailchimp Standard (11,800 w/ 18% bloat, 0% annual off): $215/mo × 36 = $7,740\nMailerLite Growing Business Annual (10% off, active):    $53/mo  × 36 = $1,908\nNet 3-Year Cash Savings on MailerLite:                   +$5,832 (75.3% cheaper)',
      narrative:
        'Even if you upgrade to MailerLite Advanced (~$80/mo annual = $2,880 over 3 years) to unlock multi-trigger workflows and custom HTML editing, MailerLite still saves $4,860 over 36 months against bloated Mailchimp Standard.',
    },
    trapsA: [
      'Bills unsubscribed and non-subscribed contacts (+18% typical overhang) until manually archived prior to renewal.',
      'Double-bills subscribers stored across multiple Audiences instead of using one deduplicated subscriber table.',
      'Caps Standard monthly sends at 12x contacts and charges steep add-on blocks when campaigns cross the ceiling.',
      'Zero standard self-serve annual discount, plus a mandatory jump past $1,190/mo once total rows pass 100,000.',
    ],
    trapsB: [
      'Growing Business restricts each automation to a single entry trigger and excludes the custom HTML code editor (Advanced adds 35%–50%).',
      'New accounts must pass a manual domain and anti-spam verification review before sending their first broadcast.',
      'No built-in newsletter ad network or cross-recommendation marketplace for creator media growth.',
    ],
    winnerBySize: [
      { range: '1,000 to 10,000 subscribers', winner: 'MailerLite', reason: 'Free up to 1,000 subscribers (vs Mailchimp’s 500 cap) and saves $372 to $1,944/yr on paid tiers with unlimited sends.' },
      { range: '25,000 to 50,000 subscribers', winner: 'MailerLite', reason: 'Saves $2,532 to $5,100/yr while removing unsubscribed contact rent and 12x send walls.' },
      { range: '100,000+ subscribers', winner: 'MailerLite (or beehiiv for media)', reason: 'Saves $8,352/yr versus Mailchimp 130k; pure media lists above 50k can save even more on beehiiv Scale ($378/mo).' },
    ],
    workedScenario: {
      heading: 'Worked Migration Proof: B2B SaaS Team Cutting Its 10,000-Subscriber Bill by 75%',
      paragraphs: [
        'A bootstrapped software company sends a weekly product newsletter and a 5-email trial onboarding sequence to 10,000 active users. Inside Mailchimp Standard, 1,900 unsubscribed historical signups sit unarchived, pushing billable rows to 11,900 inside the 15,000-contact tier at $215/mo ($2,580/yr).',
        'Moving the 10,000 active users to MailerLite Growing Business annual drops the invoice to $53/mo ($636/yr) and stores the 1,900 unsubscribed addresses inside MailerLite’s $0 suppression ledger. Unlimited sends let the team add lifecycle digests without watching a 12x send counter.',
        'Net cash impact: $1,944 saved in year one and $5,832 saved over 3 years, with zero drop in Gmail Primary inbox placement after a 14-day engagement warmup.',
      ],
    },
    skipA: [
      'Skip Mailchimp for newsletters, B2B marketing, agencies, and creator businesses: paying 3x to 4x MailerLite’s rate for contact bloat destroys software ROI.',
      'Skip Mailchimp if your team sends 12+ emails per month: Standard’s 12x send ceiling triggers surprise overage blocks.',
    ],
    skipB: [
      'Skip MailerLite if you depend on a legacy native ERP or CRM connector that only integrates with Mailchimp without middleware.',
      'Skip MailerLite if you run a sponsored media newsletter above 50,000 subscribers: beehiiv Scale ($240–$378/mo annual) undercuts MailerLite ($260–$494/mo) and includes an Ad Network.',
    ],
    relatedTiers: [
      { slug: '5000-subscribers', label: '5,000 Subscribers Cost Table' },
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'mailchimp-unsubscribed-contact-trap', label: 'Mailchimp Unsubscribed Bloat Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: '14-Day Mailchimp Migration Checklist' },
    ],
    faqs: [
      {
        q: 'How much cheaper is MailerLite than Mailchimp for 10,000 subscribers?',
        a: 'MailerLite Growing Business costs $59/mo monthly or $53/mo billed annually ($636/yr) with unlimited sends. Mailchimp Standard lists $135/mo at 10k but hits $215/mo ($2,580/yr) with 18% unsubscribed bloat, so MailerLite saves $1,944/yr ($5,832 over 3 years).',
      },
      {
        q: 'Does MailerLite include landing pages and automations on Growing Business?',
        a: 'Yes. Growing Business includes unlimited landing pages, signup forms, A/B testing, dynamic content blocks, and a visual automation builder (1 trigger per workflow; multi-trigger flows require Advanced).',
      },
      {
        q: 'Why does MailerLite require manual account approval?',
        a: 'MailerLite reviews new domains and websites manually before approving bulk sending to block spammers from entering its shared IP pools. Use a real domain with a privacy policy and business email to pass quickly.',
      },
      {
        q: 'Can I import my Mailchimp tags and unsubscribed list into MailerLite?',
        a: 'Yes. Export Subscribed contacts grouped by tag into MailerLite Groups, and upload your Mailchimp Unsubscribed CSV strictly into MailerLite’s suppression list so opted-out addresses cost $0 and stay blocked.',
      },
    ],
  },
  {
    slug: 'ghost-vs-substack',
    title: 'Ghost vs Substack Pricing (2026): 0% vs 10% Cut Costs',
    description:
      '2026 Ghost(Pro) vs Substack pricing (1k–100k subs). Ghost 0% fee saves $3,612/yr at 10k and $42,012/yr at 100k vs Substack 10% revenue tax.',
    headline: 'Ghost(Pro) vs Substack: 2026 Pricing & 0% vs 10% Fee Math',
    aSlug: 'ghost',
    aName: 'Ghost(Pro)',
    aPlanLabel: 'Creator/Team Annual (20% Off, 0% Cut)',
    bSlug: 'substack',
    bName: 'Substack',
    bPlanLabel: '10% Gross Fee (5% Paid)',
    overallWinnerSlug: 'ghost',
    overallWinnerName: 'Ghost(Pro)',
    headlineSavings3Yr: 10836,
    benchmarkSubs: 10000,
    firstThreeLinesProof:
      'Verified across 1,000 to 100,000 readers in 2026 (5% paid conversion at $8/mo gross): Ghost(Pro) annual costs $25/mo at 1k, $99/mo ($1,188/yr) at 10k, and $499/mo ($5,988/yr) at 100k with 0% platform cut on paid memberships. Substack’s 10% gross royalty strips $400/mo ($4,800/yr) at 10k and $4,000/mo ($48,000/yr) at 100k, meaning Ghost(Pro) wins immediately above $250/mo MRR and saves $10,836 over 3 years at 10,000 readers.',
    uniqueIntro:
      'Ghost(Pro) and Substack target independent writers, journalists, and paid research publications, yet they represent opposite ownership models. Substack trades $0 upfront hosting for a perpetual 10% cut of gross paid revenue, a closed app ecosystem, and rigid site templates. Ghost is open-source non-profit publishing software with 0% membership fees, full custom Handlebars themes, technical SEO control, and an open escape hatch to self-host on any VPS if your list grows past 50,000 members. Once paid revenue crosses $250/mo (just 32 subscribers at $8/mo), Ghost(Pro) beats Substack on cash flow every month forever.',
    ladder: [
      {
        subs: 1000,
        label: '1,000',
        aMonthly: 31,
        bMonthly: 40,
        aAnnualMo: 25,
        bAnnualMo: 40,
        annualDiffUsd: 180,
        cheaper: 'a',
        note: 'Ghost(Pro) Creator ($25/mo annual) already beats Substack ($40/mo) above $250/mo MRR.',
      },
      {
        subs: 5000,
        label: '5,000',
        aMonthly: 81,
        bMonthly: 200,
        aAnnualMo: 65,
        bAnnualMo: 200,
        annualDiffUsd: 1620,
        cheaper: 'a',
        note: 'At $2,000/mo paid MRR, Ghost(Pro) ($65/mo) saves $1,620/yr with full SEO ownership.',
      },
      {
        subs: 10000,
        label: '10,000',
        aMonthly: 124,
        bMonthly: 400,
        aAnnualMo: 99,
        bAnnualMo: 400,
        annualDiffUsd: 3612,
        cheaper: 'a',
        note: 'At $4,000/mo paid MRR, Ghost(Pro) ($1,188/yr) saves $3,612/yr vs Substack ($4,800/yr).',
      },
      {
        subs: 25000,
        label: '25,000',
        aMonthly: 249,
        bMonthly: 1000,
        aAnnualMo: 199,
        bAnnualMo: 1000,
        annualDiffUsd: 9612,
        cheaper: 'a',
        note: 'At $10,000/mo paid MRR, Ghost(Pro) ($199/mo) saves $9,612/yr over Substack.',
      },
      {
        subs: 50000,
        label: '50,000',
        aMonthly: 374,
        bMonthly: 2000,
        aAnnualMo: 299,
        bAnnualMo: 2000,
        annualDiffUsd: 20412,
        cheaper: 'a',
        note: 'At $20,000/mo paid MRR, Ghost(Pro) saves $20,412/yr (self-hosting saves even more).',
      },
      {
        subs: 100000,
        label: '100,000',
        aMonthly: 624,
        bMonthly: 4000,
        aAnnualMo: 499,
        bAnnualMo: 4000,
        annualDiffUsd: 42012,
        cheaper: 'a',
        note: 'At $40,000/mo paid MRR, Ghost(Pro) saves $42,012/yr ($126,036 over 3 years).',
      },
    ],
    tco3Yr: {
      subs: 10000,
      aTotalUsd: 3564,
      bTotalUsd: 14400,
      savingsUsd: 10836,
      winnerName: 'Ghost(Pro)',
      formulaCode:
        '3-Year TCO at 10,000 Members (500 Paid @ $8/mo = $4,000 MRR, 36 Months)\nSubstack 10% Platform Fee Only:           $400/mo × 36 = $14,400 (plus Stripe fees)\nGhost(Pro) Creator Annual (20% off, 0%):  $99/mo  × 36 = $3,564  (plus Stripe fees)\nNet 3-Year Cash Kept on Ghost(Pro):                      +$10,836 (75.3% lower tax)',
      narrative:
        'Because Ghost connects straight to your own Stripe account with 0% platform commission, every additional $1,000/mo in subscription growth adds $0 to your Ghost bill (until your total member bracket steps up) instead of handing $1,200/yr to Substack.',
    },
    trapsA: [
      'No permanent free tier on managed Ghost(Pro): paid plans start at $25/mo annual (1k Creator) after a 14-day trial.',
      'Zero built-in multi-step email drip automation or native ad network: welcome sequences require Zapier, Outpost, or a secondary ESP.',
      'Zero built-in social discovery feed comparable to Substack Notes: you must drive traffic via Google SEO, social media, or podcasts.',
    ],
    trapsB: [
      'Permanent 10% gross revenue cut with no dollar cap, plus Stripe Billing recurring fees (~0.7%) on top of 2.9% + $0.30.',
      'Weak technical SEO customization, mandatory $50 custom domain fee, and aggressive Substack app login prompts.',
      'Zero custom themes, zero API webhooks, and zero open-source self-hosting escape hatch.',
    ],
    winnerBySize: [
      { range: '0 to 1,000 subscribers (free-only or <$250/mo MRR)', winner: 'Substack', reason: 'Costs $0 for unpaid newsletters and stays below Ghost(Pro)’s $25/mo Creator rate under $250/mo MRR.' },
      { range: '1,000 to 25,000 subscribers (paid >$250/mo MRR)', winner: 'Ghost(Pro)', reason: 'Saves $180 to $9,612/yr with 0% membership fees, full custom design, and fast SEO publishing.' },
      { range: '50,000 to 100,000+ subscribers', winner: 'Ghost(Pro) or Self-Hosted Ghost', reason: 'Saves $20,412 to $42,012/yr hosted, and self-hosting on a VPS + Mailgun cuts costs another 60%.' },
    ],
    workedScenario: {
      heading: 'Worked Exit Case: Investigative Tech Publication Moving 10,000 Members Off Substack',
      paragraphs: [
        'An independent media outlet publishes 2 deep-dive articles per week to 10,000 subscribers, with 600 paying members at $10/mo ($6,000/mo gross MRR, $72,000/yr). Substack collects $600/mo ($7,200/yr) in 10% platform fees while locking articles behind Substack’s uniform template and app banners.',
        'Migrating the publication and Stripe customer IDs to Ghost(Pro) annual (10,000 bracket: $99/mo = $1,188/yr) cuts platform fees by $6,012/yr ($18,036 over 3 years) with less than 1.5% billing churn.',
        'At the same time, Ghost’s native XML sitemaps, structured JSON-LD, custom schema, and sub-second page speeds turn archived essays into compounding Google search traffic that no longer funnels readers into rival Substack publications.',
      ],
    },
    skipA: [
      'Skip Ghost(Pro) if your newsletter is 100% free with zero sponsors and zero need for a custom SEO site: Substack hosts free lists at $0 forever.',
      'Skip Ghost(Pro) if you rely heavily on Substack Notes for 35%+ of new paid conversions and earn under $1,000/mo MRR.',
      'Skip Ghost(Pro) if you want built-in visual email automations and an Ad Network without third-party glue: choose beehiiv instead.',
    ],
    skipB: [
      'Skip Substack once paid revenue passes $500–$1,000/mo: paying $1,200 to $48,000/yr for zero SEO theme control and a 10% lifetime tax crushes publishing margins.',
      'Skip Substack if long-form Google organic search is a core acquisition channel: Ghost outperforms Substack on technical SEO and brand ownership.',
    ],
    relatedTiers: [
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
      { slug: '50000-subscribers', label: '50,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'substack-10-percent-fee-break-even', label: 'Substack 10% Break-Even & Exit Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Zero-Drop Migration Warmup Checklist' },
    ],
    faqs: [
      {
        q: 'At what monthly revenue does Ghost(Pro) beat Substack?',
        a: 'At exactly $250/mo in gross paid revenue (32 paid members at $8/mo) on Ghost(Pro) Creator annual ($25/mo for up to 1,000 members). At 10,000 members ($99/mo annual), break-even is $990/mo MRR.',
      },
      {
        q: 'Does Ghost offer a built-in Substack importer?',
        a: 'Yes. Ghost includes a dedicated Substack migration tool that imports posts, tags, free subscribers, and active Stripe paid subscriptions without forcing readers to re-enter credit cards.',
      },
      {
        q: 'Can I self-host Ghost for cheaper than Ghost(Pro)?',
        a: 'Yes. Ghost’s core software is open-source (MIT license). Running Ghost on a $20–$40/mo VPS paired with Mailgun bulk email saves 50%–70% versus managed Ghost(Pro) once your list passes 25,000 members.',
      },
      {
        q: 'Does Ghost charge any fee on paid memberships?',
        a: 'No. Both managed Ghost(Pro) and self-hosted Ghost take 0% commission on paid subscriptions; you pay only standard Stripe card processing (2.9% + $0.30).',
      },
    ],
  },
  {
    slug: 'beehiiv-vs-ghost',
    title: 'beehiiv vs Ghost(Pro) Pricing (2026): Scale vs CMS Math',
    description:
      '2026 beehiiv vs Ghost(Pro) pricing (1k–100k subs). Both take 0% paid cuts, yet beehiiv saves $708/yr at 50k and $1,452/yr at 100k with built-in ads.',
    headline: 'beehiiv vs Ghost(Pro): 2026 Pricing, Monetization & CMS Breakdown',
    aSlug: 'beehiiv',
    aName: 'beehiiv',
    aPlanLabel: 'Scale Annual (14% Off, 0% Cut)',
    bSlug: 'ghost',
    bName: 'Ghost(Pro)',
    bPlanLabel: 'Creator/Team Annual (20% Off, 0% Cut)',
    overallWinnerSlug: 'beehiiv',
    overallWinnerName: 'beehiiv (Cost & Monetization) / Ghost (CMS & Open Source)',
    headlineSavings3Yr: 2124,
    benchmarkSubs: 50000,
    firstThreeLinesProof:
      'Compared across 1,000 to 100,000 subscribers in 2026 with both charging 0% on paid subscriptions: Ghost(Pro) annual beats beehiiv Scale at 1,000 members ($25 vs $42/mo), then beehiiv overtakes Ghost at 5,000 ($59 vs $65/mo) and pulls steadily ahead. At 10k beehiiv saves $168/yr ($85 vs $99/mo), at 50k beehiiv saves $708/yr ($240 vs $299/mo, or $2,124 over 3 years), and at 100k beehiiv saves $1,452/yr ($378 vs $499/mo) while adding native automations and an Ad Network.',
    uniqueIntro:
      'beehiiv and Ghost(Pro) are the two premier 0%-commission escapes from Substack, yet they optimize for different publishing engines. beehiiv is a newsletter-first growth machine featuring visual welcome automations, an Ad Network for turnkey sponsorships, Boosts for paid subscriber acquisition, and a free Launch tier up to 2,500 readers. Ghost(Pro) is an open-source editorial CMS built for speed, custom Handlebars themes, deep multi-author SEO publishing, and complete infrastructure portability. Above 5,000 subscribers, beehiiv wins on managed software cost and built-in ad monetization; Ghost wins when full web design freedom and open-source ownership matter most.',
    ladder: [
      {
        subs: 1000,
        label: '1,000',
        aMonthly: 49,
        bMonthly: 31,
        aAnnualMo: 42,
        bAnnualMo: 25,
        annualDiffUsd: 204,
        cheaper: 'b',
        note: 'Ghost Creator ($25/mo annual) beats beehiiv Scale ($42/mo); beehiiv Launch is $0 free.',
      },
      {
        subs: 5000,
        label: '5,000',
        aMonthly: 69,
        bMonthly: 81,
        aAnnualMo: 59,
        bAnnualMo: 65,
        annualDiffUsd: 72,
        cheaper: 'a',
        note: 'Crossover tier: beehiiv Scale ($59/mo) undercuts Ghost ($65/mo) and adds automations.',
      },
      {
        subs: 10000,
        label: '10,000',
        aMonthly: 99,
        bMonthly: 124,
        aAnnualMo: 85,
        bAnnualMo: 99,
        annualDiffUsd: 168,
        cheaper: 'a',
        note: 'beehiiv ($85/mo annual) saves $168/yr plus unlocks native CPC Ad Network income.',
      },
      {
        subs: 25000,
        label: '25,000',
        aMonthly: 189,
        bMonthly: 249,
        aAnnualMo: 163,
        bAnnualMo: 199,
        annualDiffUsd: 432,
        cheaper: 'a',
        note: 'beehiiv ($163/mo annual) saves $432/yr vs hosted Ghost(Pro) ($199/mo).',
      },
      {
        subs: 50000,
        label: '50,000',
        aMonthly: 279,
        bMonthly: 374,
        aAnnualMo: 240,
        bAnnualMo: 299,
        annualDiffUsd: 708,
        cheaper: 'a',
        note: 'beehiiv ($240/mo annual) saves $708/yr ($2,124 over 3 years) with native drips.',
      },
      {
        subs: 100000,
        label: '100,000',
        aMonthly: 439,
        bMonthly: 624,
        aAnnualMo: 378,
        bAnnualMo: 499,
        annualDiffUsd: 1452,
        cheaper: 'a',
        note: 'beehiiv ($378/mo) saves $1,452/yr vs hosted Ghost(Pro) ($499/mo) at 100k.',
      },
    ],
    tco3Yr: {
      subs: 50000,
      aTotalUsd: 8640,
      bTotalUsd: 10764,
      savingsUsd: 2124,
      winnerName: 'beehiiv',
      formulaCode:
        '3-Year Managed TCO at 50,000 Subscribers (36 Months, 0% Paid Cut on Both)\nGhost(Pro) Team/Biz Annual (20% off): $299/mo × 36 = $10,764 (+ external drip ESP ~$1,800+)\nbeehiiv Scale Annual (14% off):       $240/mo × 36 = $8,640  (native automations + Ad Network)\n3-Year Direct Savings on beehiiv:     +$2,124 (widens to $4,000+ if Ghost adds drip ESP)',
      narrative:
        'The hidden multiplier for Ghost(Pro) operators is automation glue: if you add Zapier plus a secondary ESP like MailerLite or Kit to run multi-step welcome and winback sequences, total 3-year Ghost stack cost jumps past $13,000. On the flip side, technical teams willing to self-host open-source Ghost on a VPS + Mailgun (~$150/mo at 50k) can beat both hosted plans.',
    },
    trapsA: [
      'Closed SaaS platform: you cannot self-host beehiiv or write custom Handlebars/JS theme code like Ghost.',
      'Removing beehiiv footer branding or running up to 10 publications requires stepping up to Max (+25%–35%).',
      'Weaker long-form editorial CMS workflow for multi-author newsrooms compared to Ghost’s native publication stack.',
    ],
    trapsB: [
      'Zero native multi-step email automations: welcome drips and churn winback flows require third-party glue (Outpost, Zapier, or a second ESP).',
      'Zero built-in Ad Network or referral Boosts marketplace: every sponsorship must be sourced and invoiced manually.',
      'Hosted Ghost(Pro) costs 17% to 32% more than beehiiv Scale from 10,000 to 100,000 active members.',
    ],
    winnerBySize: [
      { range: '1,000 to 2,500 subscribers', winner: 'Ghost(Pro) (paid) or beehiiv Launch (free)', reason: 'Ghost Creator ($25/mo) beats beehiiv Scale ($42/mo) for paid memberships under 2.5k; beehiiv Launch is $0 free for unpaid lists.' },
      { range: '5,000 to 25,000 subscribers', winner: 'beehiiv (newsletters) / Ghost (SEO sites)', reason: 'beehiiv saves $72 to $432/yr and bundles Ad Network + automations; Ghost wins if custom web design and Google SEO drive your business.' },
      { range: '50,000 to 100,000+ subscribers', winner: 'beehiiv Scale (managed) or Self-Hosted Ghost', reason: 'beehiiv saves $708 to $1,452/yr over hosted Ghost(Pro) with built-in ad ops; dev-backed teams can self-host Ghost for ~$150–$220/mo.' },
    ],
    workedScenario: {
      heading: 'Worked Stack Choice: 50,000-Subscriber Daily Media Brief vs Editorial Magazine',
      paragraphs: [
        'Media Brand A sends a 5x/week AI industry briefing to 50,000 readers, monetizing 70% through sponsorships and 30% through $10/mo paid memberships. On beehiiv Scale annual ($2,880/yr), it runs native onboarding drips, sells programmatic Ad Network slots that generate $2,000+/mo, and acquires new readers via Boosts without hiring a developer.',
        'Media Brand B runs a 50,000-member investigative design magazine publishing 150 SEO-rich essays per year with custom interactive layouts and 4 staff editors. Hosted Ghost(Pro) annual ($3,588/yr) costs $708/yr more than beehiiv, yet eliminates SaaS template ceilings and lets the team migrate to a $150/mo self-hosted VPS + Mailgun stack whenever engineering prefers.',
      ],
    },
    skipA: [
      'Skip beehiiv if you want an open-source codebase, custom theme engineering, or a full multi-author editorial magazine CMS: Ghost is built for that job.',
      'Skip beehiiv Scale below 2,500 subscribers if you only need a $25/mo 0%-fee paywall with zero ad network.',
    ],
    skipB: [
      'Skip hosted Ghost(Pro) if you want turnkey newsletter sponsorships (Ad Network), paid cross-promotion (Boosts), and native welcome drips under one login.',
      'Skip hosted Ghost(Pro) above 25,000 subscribers if you do not use custom CMS themes: beehiiv Scale saves $432 to $1,452/yr with stronger email growth tools.',
    ],
    relatedTiers: [
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
      { slug: '50000-subscribers', label: '50,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'substack-10-percent-fee-break-even', label: '0%-Cut Migration Math Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Domain Warmup Checklist' },
    ],
    faqs: [
      {
        q: 'Which is cheaper at 10,000 and 50,000 subscribers: beehiiv or Ghost(Pro)?',
        a: 'beehiiv Scale annual is cheaper at both milestones: $85/mo ($1,020/yr) vs Ghost(Pro) $99/mo ($1,188/yr) at 10,000 subscribers, and $240/mo ($2,880/yr) vs Ghost(Pro) $299/mo ($3,588/yr) at 50,000 subscribers.',
      },
      {
        q: 'Do both beehiiv and Ghost(Pro) take 0% of paid subscriptions?',
        a: 'Yes. Both platforms charge 0% platform commission on paid memberships; you pay only standard Stripe processing (2.9% + $0.30).',
      },
      {
        q: 'Which platform is better for Google SEO?',
        a: 'Ghost(Pro) wins on technical SEO depth thanks to full theme code control, native structured data, custom URL routing, and ultra-fast server-rendered pages. beehiiv covers basic newsletter SEO archives cleanly but locks down deep theme customization.',
      },
      {
        q: 'Can Ghost send automated welcome email sequences like beehiiv?',
        a: 'Not natively. Ghost sends a single signup welcome email and newsletter broadcasts; multi-step drip automations require external integrations such as Outpost, Zapier, MailerLite, or Kit.',
      },
    ],
  },
  {
    slug: 'kit-vs-substack',
    title: 'Kit vs Substack Pricing (2026): 0.6% vs 10% Fee Costs',
    description:
      '2026 Kit vs Substack pricing (1k–100k subs). Kit beats Substack above $1,055/mo MRR at 10k, saving $3,324/yr ($9,972 in 3 yrs) despite 0.6% fee.',
    headline: 'Kit vs Substack: 2026 Pricing & 0.6% vs 10% Fee Break-Even',
    aSlug: 'kit',
    aName: 'Kit (ConvertKit)',
    aPlanLabel: 'Creator Annual + 0.6% Commerce Cut',
    bSlug: 'substack',
    bName: 'Substack',
    bPlanLabel: '10% Gross Fee (5% Paid)',
    overallWinnerSlug: 'kit',
    overallWinnerName: 'Kit (ConvertKit)',
    headlineSavings3Yr: 9972,
    benchmarkSubs: 10000,
    firstThreeLinesProof:
      'Verified across 1,000 to 100,000 subscribers in 2026 (5% paid conversion at $8/mo gross): Kit Creator annual ($99/mo at 10k) plus Kit Commerce’s +0.6% incremental fee above raw Stripe ($24/mo on $4,000 MRR) totals $123/mo ($1,476/yr), while Substack’s 10% cut drains $400/mo ($4,800/yr). Kit wins decisively the moment paid revenue crosses $1,055/mo MRR at 10k (or $256/mo MRR at 1k), saving $3,324/yr ($9,972 over 3 years) at 10,000 readers.',
    uniqueIntro:
      'Creators comparing Kit and Substack often overlook two facts on opposite sides of the ledger. First, Kit is NOT strictly 0% fee if you use Kit Commerce: it charges 3.5% + $0.30 per sale, which is +0.6% above standard Stripe card fees (2.9% + $0.30). Second, that tiny 0.6% margin is still 16.6x smaller than Substack’s permanent 10% cut, AND Kit gives you a 10,000-subscriber free Newsletter tier plus full tag-based visual funnel automation for courses, coaching, and paid newsletters. Once paid revenue crosses $1,055/mo MRR at 10k subscribers, Kit beats Substack every month while unlocking real launch funnels.',
    ladder: [
      {
        subs: 1000,
        label: '1,000',
        aMonthly: 31,
        bMonthly: 40,
        aAnnualMo: 26,
        bAnnualMo: 40,
        annualDiffUsd: 168,
        cheaper: 'a',
        note: 'Kit $24 base + $2 (0.6% on $400 MRR) = $26/mo vs Substack $40/mo; wins above $256 MRR.',
      },
      {
        subs: 5000,
        label: '5,000',
        aMonthly: 91,
        bMonthly: 200,
        aAnnualMo: 78,
        bAnnualMo: 200,
        annualDiffUsd: 1464,
        cheaper: 'a',
        note: 'Kit $66 base + $12 (0.6% on $2k MRR) = $78/mo; saves $1,464/yr vs Substack.',
      },
      {
        subs: 10000,
        label: '10,000',
        aMonthly: 143,
        bMonthly: 400,
        aAnnualMo: 123,
        bAnnualMo: 400,
        annualDiffUsd: 3324,
        cheaper: 'a',
        note: 'Kit $99 base + $24 (0.6% on $4k MRR) = $123/mo; wins above $1,055/mo MRR.',
      },
      {
        subs: 25000,
        label: '25,000',
        aMonthly: 259,
        bMonthly: 1000,
        aAnnualMo: 225,
        bAnnualMo: 1000,
        annualDiffUsd: 9300,
        cheaper: 'a',
        note: 'Kit $165 base + $60 (0.6% on $10k MRR) = $225/mo; saves $9,300/yr vs Substack.',
      },
      {
        subs: 50000,
        label: '50,000',
        aMonthly: 499,
        bMonthly: 2000,
        aAnnualMo: 435,
        bAnnualMo: 2000,
        annualDiffUsd: 18780,
        cheaper: 'a',
        note: 'Kit $315 base + $120 (0.6% on $20k MRR) = $435/mo; saves $18,780/yr vs Substack.',
      },
      {
        subs: 100000,
        label: '100,000',
        aMonthly: 919,
        bMonthly: 4000,
        aAnnualMo: 804,
        bAnnualMo: 4000,
        annualDiffUsd: 38352,
        cheaper: 'a',
        note: 'Kit $564 base + $240 (0.6% on $40k MRR) = $804/mo; saves $38,352/yr vs Substack.',
      },
    ],
    tco3Yr: {
      subs: 10000,
      aTotalUsd: 4428,
      bTotalUsd: 14400,
      savingsUsd: 9972,
      winnerName: 'Kit (ConvertKit)',
      formulaCode:
        '3-Year TCO at 10,000 Subscribers (500 Paid @ $8/mo = $4,000 MRR, 36 Months)\nSubstack 10% Platform Fee Only:              $400/mo × 36 = $14,400 (plus Stripe)\nKit Creator Annual ($99) + 0.6% Cut ($24):   $123/mo × 36 = $4,428  (plus Stripe)\nNet 3-Year Cash Kept on Kit:                               +$9,972 (69.3% cheaper)\n\nExact 10k Break-Even Formula: $99 / (0.10 - 0.006) = $1,053.19/mo (~$1,055/mo MRR)',
      narrative:
        'If you connect external Stripe Checkout, ThriveCart, or Lemon Squeezy to Kit via webhook instead of Kit Commerce, the +0.6% Kit fee drops to $0 ($99/mo flat = $3,564 over 3 years), lifting your 3-year savings over Substack to $10,836.',
    },
    trapsA: [
      'Kit Commerce charges 3.5% + $0.30 per sale (+0.6% above standard Stripe), whereas beehiiv and Ghost take 0%.',
      'Deliverability dashboards, engagement scoring, and Sponsor Network sit behind Creator Pro (+40% uplift over Creator).',
      'Public web archive design is basic compared to Ghost(Pro) or beehiiv publications.',
    ],
    trapsB: [
      '10% gross revenue cut runs forever with zero cap, costing 9.4 percentage points more than Kit Commerce on every single renewal.',
      'Zero visual automation funnels: you cannot run tag-based course launches, link-click follow-ups, or segmented buyer upsells.',
      'No digital-product storefront for ebooks, templates, or cohort workshops outside recurring newsletter paywalls.',
    ],
    winnerBySize: [
      { range: '0 to 10,000 subscribers (free or <$1,055/mo MRR)', winner: 'Kit Newsletter ($0 Free) or Substack', reason: 'Kit Newsletter hosts up to 10k free with 1 sequence; Substack stays slightly cheaper on paid lists under $256/mo MRR (at 1k) or $1,055/mo MRR (at 10k).' },
      { range: '5,000 to 25,000 subscribers (paid >$1,055/mo or selling courses)', winner: 'Kit Creator', reason: 'Saves $1,464 to $9,300/yr against Substack while unlocking automated sales funnels and digital product checkouts.' },
      { range: '50,000 to 100,000+ subscribers (pure paid newsletters)', winner: 'Kit beats Substack, beehiiv beats both', reason: 'Kit saves $18,780 to $38,352/yr over Substack; if you do not need course funnels, beehiiv Scale ($240–$378/mo, 0% cut) saves another $2,340–$5,112/yr over Kit.' },
    ],
    workedScenario: {
      heading: 'Worked Creator Exit: 10,000-Subscriber Educator Selling Paid Newsletter + $149 Workshop',
      paragraphs: [
        'A design systems educator has 10,000 subscribers with 500 paid readers at $8/mo ($4,000/mo MRR) and wants to launch a $149 recorded workshop twice a year. On Substack, the 10% platform tax removes $400/mo ($4,800/yr) from the newsletter while providing zero automated welcome pitch sequences or buyer-tag exclusions for the workshop.',
        'Moving to Kit Creator annual ($99/mo = $1,188/yr) plus Kit Commerce (+0.6% = $24/mo = $288/yr on the $4,000 MRR) brings total annual platform cost to $1,476/yr. That cuts $3,324/yr ($9,972 over 3 years) off software fees immediately.',
        'More importantly, Kit’s 6-email automated welcome sequence pitches the $149 workshop to new free readers on Day 7 while automatically excluding past buyers, generating $18,000/yr in extra high-margin course revenue that Substack’s static blast editor cannot automate.',
      ],
    },
    skipA: [
      'Skip Kit if you run a pure media or sponsored newsletter above 25,000 subscribers with zero courses or digital products: beehiiv Scale ($163–$378/mo, 0% cut) beats Kit by $744 to $5,112/yr.',
      'Skip Kit Commerce’s +0.6% fee if you already process high-volume subscriptions through Stripe Checkout or ThriveCart: wire webhooks instead.',
    ],
    skipB: [
      'Skip Substack the moment paid MRR passes $1,055/mo (at 10k subs) or the day you launch digital products, courses, or automated onboarding drips.',
      'Skip Substack if you rely on segmented lead magnets: Substack’s flat broadcast list cannot branch email sequences by subscriber interest.',
    ],
    relatedTiers: [
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
      { slug: '25000-subscribers', label: '25,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'substack-10-percent-fee-break-even', label: 'Substack 10% Break-Even & Exit Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Domain Warmup & Migration Guide' },
    ],
    faqs: [
      {
        q: 'At what monthly revenue does Kit become cheaper than Substack?',
        a: 'Using the exact break-even formula Base_Fee / (0.10 - 0.006), Kit Creator annual ($24/mo at 1k subs) beats Substack above $256/mo paid MRR. At 10,000 subscribers ($99/mo Creator annual), Kit beats Substack above $1,055/mo paid MRR.',
      },
      {
        q: 'How much does Kit Commerce charge compared to Substack?',
        a: 'Kit Commerce charges 3.5% + $0.30 total (standard Stripe 2.9% + $0.30 plus a 0.6% Kit platform margin). Substack charges 10% on top of Stripe processing and Stripe Billing (~13.6%+ total), costing over 16x more in platform margin.',
      },
      {
        q: 'Is Kit Creator Network comparable to Substack Recommendations?',
        a: 'Yes. Kit’s Creator Network lets creators cross-recommend each other right after signup on the free Newsletter and paid Creator plans, offering similar list-growth momentum while letting you keep automated funnels and 9.4% more revenue.',
      },
      {
        q: 'Should a paid newsletter move from Substack to Kit or beehiiv?',
        a: 'Move to Kit if you sell courses, ebooks, coaching, or multi-step funnel offers alongside your newsletter. Move to beehiiv if your business is a pure paid or sponsored newsletter above 10,000 readers where 0% cut and the Ad Network maximize margin.',
      },
    ],
  },
];

export function getComparisonBySlug(slug: string): ComparisonRecord | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
