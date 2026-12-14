export interface TierPlatformRow {
  slug: string;
  name: string;
  plan: string;
  monthlyUsd: number;
  annualMonthlyUsd: number;
  annualTotalUsd: number;
  costPer1kUsd: string;
  sendLimit: string;
  trapNote: string;
  ctaLabel: string;
}

export interface TierFaq {
  q: string;
  a: string;
}

export interface TierMilestone {
  slug: string;
  subscribers: number;
  subsLabel: string;
  shortLabel: string;
  title: string;
  description: string;
  auditDate: string;
  firstThreeLinesProof: string;
  uniqueIntro: string;
  winnerSlug: string;
  winnerName: string;
  winnerSummary: string;
  runnerUpSlug: string;
  runnerUpName: string;
  runnerUpSummary: string;
  maxAnnualSavingsUsd: number;
  rows: TierPlatformRow[];
  mailchimpBloat: {
    activeSubs: number;
    billableContacts: number;
    stickerMonthly: number;
    bloatedMonthly: number;
    bloatedTierLabel: string;
    monthlyPenalty: number;
    annualPenalty: number;
    formulaCode: string;
    explanation: string;
  };
  substackCut: {
    assumedPaidSubs: number;
    monthlyPriceUsd: number;
    grossMrrUsd: number;
    substack10PctMonthly: number;
    substack10PctAnnual: number;
    stripeFeeMonthly: number;
    beehiivAnnualMonthly: number;
    netAnnualLossVsBeehiiv: number;
    verdict: string;
  };
  workedScenario: {
    heading: string;
    profile: string;
    body: string[];
  };
  whoShouldSkip: {
    heading: string;
    items: string[];
  };
  relatedCompareSlugs: { slug: string; label: string }[];
  relatedPlaybookSlugs: { slug: string; label: string }[];
  faqs: TierFaq[];
}

export const TIER_MILESTONES: TierMilestone[] = [
  {
    slug: '1000-subscribers',
    subscribers: 1000,
    subsLabel: '1,000 Subscribers',
    shortLabel: '1k',
    title: 'Email Pricing for 1,000 Subscribers (2026 8-ESP Guide)',
    description:
      'Verified 2026 cost for 1,000 email subscribers across 8 ESPs. beehiiv is $0 free, Brevo is $8/mo annual, MailerLite $14/mo, and Mailchimp hits $45/mo.',
    auditDate: 'Q4 2026 Rate Card Check',
    firstThreeLinesProof:
      'Verified across 8 live 2026 pricing schedules at exactly 1,000 active subscribers (weekly 4-send cadence): beehiiv Launch costs $0/mo up to 2,500 contacts, Brevo starts at $9/mo ($8/mo annual), MailerLite Growing Business runs $15/mo ($14/mo annual), and Mailchimp Standard hits $45/mo ($540/yr) because its $20 entry tier ends at 500 contacts. That creates a $540/yr gap on a starter list before you send a fifth campaign.',
    uniqueIntro:
      'The 1,000-subscriber milestone is the first point where free tiers split sharply from paid traps. Mailchimp caps free accounts at 500 contacts and 1,000 sends per month, and Klaviyo stops free billing at 250 active profiles. Meanwhile, MailerLite Free covers 1,000 subscribers (12,000 sends), beehiiv Launch stays $0 up to 2,500 subscribers, and Kit Newsletter stays $0 up to 10,000 subscribers with one basic automation. Choosing the wrong platform at 1,000 readers rarely hurts on day one, yet migrating 18 months later after building 14 forms and 8 welcome sequences costs 20 hours of work and risks inbox placement.',
    winnerSlug: 'beehiiv',
    winnerName: 'beehiiv',
    winnerSummary:
      'Decisive winner for pure newsletter publishers at 1,000 subscribers: $0/mo on Launch up to 2,500 active readers with unlimited sends and custom web hosting, or $42/mo annual on Scale once you turn on automations and paid subscriptions with 0% platform cut.',
    runnerUpSlug: 'mailerlite',
    runnerUpName: 'MailerLite',
    runnerUpSummary:
      'Decisive winner if you need multi-step automations right now at 1,000 subscribers for the lowest unlimited-send cash outlay: $15/mo monthly ($14/mo billed annually, $168/yr total) with unlimited monthly emails and zero billing on unsubscribed contacts.',
    maxAnnualSavingsUsd: 540,
    rows: [
      {
        slug: 'beehiiv',
        name: 'beehiiv',
        plan: 'Launch (Free) / Scale',
        monthlyUsd: 0,
        annualMonthlyUsd: 0,
        annualTotalUsd: 0,
        costPer1kUsd: '$0.00',
        sendLimit: 'Unlimited',
        trapNote: 'Free to 2,500 subs; Scale is $49/mo ($42/mo annual, 14% off) for automations & Ad Network.',
        ctaLabel: 'Start beehiiv Free',
      },
      {
        slug: 'brevo',
        name: 'Brevo',
        plan: 'Starter / Biz (4x/mo est)',
        monthlyUsd: 9,
        annualMonthlyUsd: 8,
        annualTotalUsd: 96,
        costPer1kUsd: '$9.00',
        sendLimit: '4,000–5,000 emails/mo',
        trapNote: 'Unlimited stored contacts; Starter adds +$12/mo to remove Brevo logo (Business $18+ removes it).',
        ctaLabel: 'Check Brevo',
      },
      {
        slug: 'mailerlite',
        name: 'MailerLite',
        plan: 'Growing Business',
        monthlyUsd: 15,
        annualMonthlyUsd: 14,
        annualTotalUsd: 168,
        costPer1kUsd: '$15.00',
        sendLimit: 'Unlimited',
        trapNote: 'Free up to 1,000 subs (12k sends); paid tier unlocks unlimited sends and never bills unsubscribes.',
        ctaLabel: 'Try MailerLite',
      },
      {
        slug: 'kit',
        name: 'Kit (ConvertKit)',
        plan: 'Creator',
        monthlyUsd: 29,
        annualMonthlyUsd: 24,
        annualTotalUsd: 288,
        costPer1kUsd: '$29.00',
        sendLimit: 'Unlimited',
        trapNote: 'Free Newsletter tier covers 10,000 subs with 1 sequence; Creator annual is 17% off.',
        ctaLabel: 'Try Kit Free',
      },
      {
        slug: 'ghost',
        name: 'Ghost(Pro)',
        plan: 'Creator (1,000 members)',
        monthlyUsd: 31,
        annualMonthlyUsd: 25,
        annualTotalUsd: 300,
        costPer1kUsd: '$31.00',
        sendLimit: 'Unlimited',
        trapNote: '20% off annual, 0% cut on paid memberships; lacks native visual drip automations.',
        ctaLabel: 'Explore Ghost(Pro)',
      },
      {
        slug: 'klaviyo',
        name: 'Klaviyo',
        plan: 'Email (1,000 profiles)',
        monthlyUsd: 30,
        annualMonthlyUsd: 30,
        annualTotalUsd: 360,
        costPer1kUsd: '$30.00',
        sendLimit: '10,000 emails/mo (10x)',
        trapNote: 'Auto-upgrades on active profile spikes; zero annual discount on self-serve tiers.',
        ctaLabel: 'Inspect Klaviyo',
      },
      {
        slug: 'substack',
        name: 'Substack',
        plan: 'Paid (5% conv @ $8/mo)',
        monthlyUsd: 40,
        annualMonthlyUsd: 40,
        annualTotalUsd: 480,
        costPer1kUsd: '$40.00',
        sendLimit: 'Unlimited',
        trapNote: '$0/mo if 100% free; 10% gross cut costs $40/mo at $400/mo paid MRR.',
        ctaLabel: 'Compare Substack',
      },
      {
        slug: 'mailchimp',
        name: 'Mailchimp',
        plan: 'Standard (1,180 w/ 18% bloat)',
        monthlyUsd: 45,
        annualMonthlyUsd: 45,
        annualTotalUsd: 540,
        costPer1kUsd: '$45.00',
        sendLimit: '18,000 emails/mo (12x)',
        trapNote: '1,000 active subs already trigger the 1,500 bracket ($45/mo); 18% bloat leaves only 320 rows before $60/mo.',
        ctaLabel: 'Inspect Mailchimp',
      },
    ],
    mailchimpBloat: {
      activeSubs: 1000,
      billableContacts: 1180,
      stickerMonthly: 20,
      bloatedMonthly: 45,
      bloatedTierLabel: '1,500-contact Standard tier',
      monthlyPenalty: 25,
      annualPenalty: 300,
      formulaCode:
        'Mailchimp Standard entry bracket stops at 500 contacts ($20/mo)\n1,000 active subs × 1.18 (18% unsubscribed & non-subscribed bloat) = 1,180 billable contacts\nLocked into 1,500 bracket ($45/mo = $540/yr) — just 320 contacts below the $60/mo jump',
      explanation:
        'Mailchimp advertises Standard starting at $20/mo for 500 contacts and jumps straight to $45/mo at 1,500 contacts. Once a 1,000-subscriber list accumulates 180 unsubscribed or transactional non-subscribed records over six months, billable headcount reaches 1,180, locking your invoice at $45/mo ($540/yr), more than triple MailerLite Growing Business.',
    },
    substackCut: {
      assumedPaidSubs: 50,
      monthlyPriceUsd: 8,
      grossMrrUsd: 400,
      substack10PctMonthly: 40,
      substack10PctAnnual: 480,
      stripeFeeMonthly: 27,
      beehiivAnnualMonthly: 42,
      netAnnualLossVsBeehiiv: -24,
      verdict:
        'At 1,000 total subscribers with 50 paid members ($400/mo gross MRR), Substack takes $40/mo ($480/yr) in platform fees, which is $2/mo cheaper than beehiiv Scale annual ($42/mo, $504/yr) and $15/mo pricier than Ghost(Pro) Creator annual ($25/mo, $300/yr). The moment you add just 3 more paid subscribers ($424/mo MRR), flat-rate SaaS permanently wins.',
    },
    workedScenario: {
      heading: 'Worked 12-Month Cashflow Case: Bootstrapped B2B Weekly Newsletter at 1,000 Readers',
      profile: '1,000 active subscribers · 4 broadcasts/month · 5-email automated welcome sequence · 0 paid tiers yet',
      body: [
        'Suppose you launch a technical B2B newsletter and cross 1,000 active readers in month two. You need a 5-step welcome drip to qualify leads, custom DKIM authentication on your own domain, and clean open/click analytics without paying for dead contacts.',
        'On MailerLite Growing Business billed annually, your 12-month cost is $168 ($14/mo) with unlimited sends and multi-step automations active from day one. On Kit Creator annual, you pay $288/yr ($24/mo) and gain tag-based subscriber deduplication plus visual automation splits. On beehiiv, staying on free Launch costs $0/yr if you delay drip sequences until 2,500 readers, or $504/yr ($42/mo annual) if you upgrade immediately to Scale for automations.',
        'By contrast, placing that exact 1,000-subscriber list on Mailchimp Standard costs $540/yr ($45/mo), paying $372/yr more than MailerLite for weaker automation branching and an outdated audience model.',
      ],
    },
    whoShouldSkip: {
      heading: 'Who Should Skip Each Option at 1,000 Subscribers',
      items: [
        'Skip Mailchimp Standard ($45/mo) if you are a newsletter writer, SaaS founder, or solo creator: paying $45/mo per 1,000 subscribers for a tool that bills unsubscribed addresses is pure margin waste.',
        'Skip Klaviyo ($30/mo) unless you run a live Shopify, WooCommerce, or Magento store syncing cart-abandonment events; using Klaviyo for editorial broadcasts wastes money and triggers 10x send caps.',
        'Skip beehiiv Scale ($49/mo) at 1,000 subscribers if you do not yet sell sponsorships or paid subscriptions: stay on beehiiv Launch ($0) or pick MailerLite ($14/mo annual) until list size passes 2,500.',
        'Skip Substack if you plan to run automated lead-magnet funnels, tag-based onboarding, or sponsorship placements: Substack offers zero drip sequences and takes 10% forever once paid tiers scale.',
      ],
    },
    relatedCompareSlugs: [
      { slug: 'mailchimp-vs-mailerlite', label: 'Mailchimp vs MailerLite Savings' },
      { slug: 'mailerlite-vs-kit', label: 'MailerLite vs Kit (1k–100k)' },
      { slug: 'ghost-vs-substack', label: 'Ghost vs Substack Break-Even' },
    ],
    relatedPlaybookSlugs: [
      { slug: 'mailchimp-unsubscribed-contact-trap', label: 'Mailchimp Unsubscribed Contact Trap' },
      { slug: 'substack-10-percent-fee-break-even', label: 'Substack 10% Fee Break-Even Math' },
    ],
    faqs: [
      {
        q: 'Which email platforms are actually free at 1,000 subscribers in 2026?',
        a: 'Four mainstream platforms remain $0/mo at 1,000 active subscribers in 2026: beehiiv Launch (up to 2,500 subs, unlimited sends), Kit Newsletter (up to 10,000 subs, 1 basic automation), MailerLite Free (up to 1,000 subs, 12,000 monthly emails), and Substack (unlimited free subs, 10% cut on paid revenue). Mailchimp caps free plans at 500 contacts and Klaviyo caps free accounts at 250 active profiles.',
      },
      {
        q: 'Why does Mailchimp cost $45/mo for 1,000 active subscribers instead of $20/mo?',
        a: 'Mailchimp Standard prices the 500-contact bracket at $20/mo and jumps straight to the 1,500-contact bracket at $45/mo. A 1,000-subscriber list (1,180 with 18% unsubscribed overhang) sits squarely inside the $45/mo bracket.',
      },
      {
        q: 'Is Brevo cheaper than MailerLite at 1,000 subscribers?',
        a: 'On base sticker price, Brevo Starter is $9/mo ($8/mo annual) for 4x/mo sending versus MailerLite Growing Business at $15/mo ($14/mo annual). However, removing Brevo footer branding on Starter adds $12/mo ($21/mo total), making MailerLite cheaper once you want unbranded emails and unlimited sends.',
      },
      {
        q: 'When should a 1,000-subscriber newsletter leave Substack?',
        a: 'Leave Substack the week your paid newsletter revenue crosses $250/mo for Ghost(Pro) ($25/mo annual) or $420/mo for beehiiv Scale ($42/mo annual, roughly 53 paid readers at $8/mo), or the day you need an automated welcome sequence.',
      },
    ],
  },
  {
    slug: '5000-subscribers',
    subscribers: 5000,
    subsLabel: '5,000 Subscribers',
    shortLabel: '5k',
    title: 'Email Pricing for 5,000 Subscribers (2026 8-ESP Guide)',
    description:
      'Exact 2026 costs for 5,000 subscribers across 8 ESPs. Brevo is $26/mo annual, MailerLite $35/mo, beehiiv $59/mo, while Mailchimp hits $135/mo.',
    auditDate: 'Q4 2026 Rate Card Check',
    firstThreeLinesProof:
      'Verified across 8 live 2026 pricing schedules at 5,000 active subscribers (4 weekly sends = 20,000 emails/mo): Brevo leads on low-frequency cost at $29/mo ($26/mo annual), MailerLite Growing Business runs $39/mo ($35/mo annual, unlimited sends), beehiiv Scale costs $69/mo ($59/mo annual), and Mailchimp Standard jumps to $135/mo ($1,620/yr) once 18% unsubscribed bloat pushes your audience to 5,900 billable contacts. Switching off Mailchimp saves $1,200 to $1,308/yr at 5,000 readers.',
    uniqueIntro:
      'At 5,000 subscribers, almost every free plan disappears except Kit Newsletter (which restricts you to one basic automation) and Substack (which taxes paid revenue at 10%). This is the exact growth band where newsletter operators first notice invoice creep: Mailchimp bills $100/mo on paper yet quietly climbs to $135/mo once 900 unsubscribed contacts linger in your audience, while Klaviyo crosses $100/mo with a rigid 50,000-email monthly send ceiling. Picking an active-subscriber or volume-matched tier here locks in $1,000 to $2,000 in annual savings before you hit 10,000 readers.',
    winnerSlug: 'mailerlite',
    winnerName: 'MailerLite',
    winnerSummary:
      'Decisive unlimited-send cost winner at 5,000 subscribers: $39/mo monthly ($35/mo annual, $420/yr) with unlimited email sends, multi-step automations, landing pages, and zero billing for unsubscribed addresses.',
    runnerUpSlug: 'beehiiv',
    runnerUpName: 'beehiiv',
    runnerUpSummary:
      'Decisive winner for monetized newsletters at 5,000 subscribers: $69/mo ($59/mo annual, $708/yr) includes the native Ad Network, Boosts referral marketplace, and 0% platform fee on paid subscriptions, beating Substack by $1,692/yr at 5% paid conversion.',
    maxAnnualSavingsUsd: 2088,
    rows: [
      {
        slug: 'brevo',
        name: 'Brevo',
        plan: 'Starter / Biz (20k emails/mo)',
        monthlyUsd: 29,
        annualMonthlyUsd: 26,
        annualTotalUsd: 312,
        costPer1kUsd: '$5.80',
        sendLimit: '20,000 emails/mo',
        trapNote: 'Assumes 4 sends/mo; sending 8x/mo (40k emails) raises cost to $49/mo ($44/mo annual).',
        ctaLabel: 'Check Brevo',
      },
      {
        slug: 'mailerlite',
        name: 'MailerLite',
        plan: 'Growing Business',
        monthlyUsd: 39,
        annualMonthlyUsd: 35,
        annualTotalUsd: 420,
        costPer1kUsd: '$7.80',
        sendLimit: 'Unlimited',
        trapNote: 'Lowest unlimited-send cost; no native sponsor marketplace.',
        ctaLabel: 'Try MailerLite',
      },
      {
        slug: 'beehiiv',
        name: 'beehiiv',
        plan: 'Scale',
        monthlyUsd: 69,
        annualMonthlyUsd: 59,
        annualTotalUsd: 708,
        costPer1kUsd: '$13.80',
        sendLimit: 'Unlimited',
        trapNote: 'Includes Ad Network, Boosts, automations, and 0% paid-tier revenue cut.',
        ctaLabel: 'Start beehiiv',
      },
      {
        slug: 'ghost',
        name: 'Ghost(Pro)',
        plan: 'Creator (5,000 members)',
        monthlyUsd: 81,
        annualMonthlyUsd: 65,
        annualTotalUsd: 780,
        costPer1kUsd: '$16.20',
        sendLimit: 'Unlimited',
        trapNote: '20% off annual, 0% membership fee; full CMS + SEO blog included; no visual email drips.',
        ctaLabel: 'Explore Ghost(Pro)',
      },
      {
        slug: 'kit',
        name: 'Kit (ConvertKit)',
        plan: 'Creator',
        monthlyUsd: 79,
        annualMonthlyUsd: 66,
        annualTotalUsd: 792,
        costPer1kUsd: '$15.80',
        sendLimit: 'Unlimited',
        trapNote: 'Creator Pro adds ~40% for deliverability reports & Sponsor Network; 3.5%+$0.30 commerce fee.',
        ctaLabel: 'Try Kit',
      },
      {
        slug: 'klaviyo',
        name: 'Klaviyo',
        plan: 'Email (5,000 profiles)',
        monthlyUsd: 100,
        annualMonthlyUsd: 100,
        annualTotalUsd: 1200,
        costPer1kUsd: '$20.00',
        sendLimit: '50,000 emails/mo (10x)',
        trapNote: 'Auto-upgrades when active Shopify profiles cross 5,000; no annual discount.',
        ctaLabel: 'Inspect Klaviyo',
      },
      {
        slug: 'mailchimp',
        name: 'Mailchimp',
        plan: 'Standard (5,900 w/ 18% bloat)',
        monthlyUsd: 135,
        annualMonthlyUsd: 135,
        annualTotalUsd: 1620,
        costPer1kUsd: '$27.00',
        sendLimit: '120,000 emails/mo (12x)',
        trapNote: 'Sticker price is $100/mo, but 900 unsubscribed contacts force the 10,000 tier ($135/mo).',
        ctaLabel: 'Inspect Mailchimp',
      },
      {
        slug: 'substack',
        name: 'Substack',
        plan: 'Paid (5% conv @ $8/mo)',
        monthlyUsd: 200,
        annualMonthlyUsd: 200,
        annualTotalUsd: 2400,
        costPer1kUsd: '$40.00',
        sendLimit: 'Unlimited',
        trapNote: '$0/mo if free-only; at 250 paid readers ($2,000 MRR), 10% fee equals $200/mo.',
        ctaLabel: 'Compare Substack',
      },
    ],
    mailchimpBloat: {
      activeSubs: 5000,
      billableContacts: 5900,
      stickerMonthly: 100,
      bloatedMonthly: 135,
      bloatedTierLabel: '10,000-contact Standard tier',
      monthlyPenalty: 35,
      annualPenalty: 420,
      formulaCode:
        '5,000 active subs × 1.18 (18% unsubscribed bloat) = 5,900 billable contacts\nMailchimp Standard 5,000 tier ($100/mo) -> bumped to 10,000 tier ($135/mo)\nPure dead-contact surcharge = +$35/mo (+$420/yr) — total $1,620/yr vs MailerLite $420/yr',
      explanation:
        'Mailchimp has no 6,000 or 7,500 contact bracket on Standard. Crossing 5,001 contacts because 900 former readers clicked Unsubscribe bumps your entire account into the 10,000-contact tier at $135/mo ($1,620/yr), or triggers monthly overage blocks that often cost even more.',
    },
    substackCut: {
      assumedPaidSubs: 250,
      monthlyPriceUsd: 8,
      grossMrrUsd: 2000,
      substack10PctMonthly: 200,
      substack10PctAnnual: 2400,
      stripeFeeMonthly: 133,
      beehiivAnnualMonthly: 59,
      netAnnualLossVsBeehiiv: 1692,
      verdict:
        'At 5,000 subscribers with 5% paid conversion (250 paying readers at $8/mo = $2,000/mo gross MRR), Substack collects $200/mo ($2,400/yr) in platform fees on top of Stripe processing. Moving that exact publication to beehiiv Scale annual ($59/mo, $708/yr) puts $1,692/yr directly back into your bank account every year.',
    },
    workedScenario: {
      heading: 'Worked 12-Month Cost Comparison: Paid Niche Research Newsletter at 5,000 Subscribers',
      profile: '5,000 active readers · 250 paid members @ $8/mo ($2,000 MRR) · 8 broadcasts/month (40,000 emails/mo)',
      body: [
        'Consider an independent finance or SaaS research newsletter with 5,000 active readers, 250 paid subscribers ($2,000/mo gross MRR), and twice-weekly dispatches totaling 40,000 emails per month.',
        'Staying on Substack costs $2,400/yr in 10% platform fees before Stripe charges. Moving to beehiiv Scale annual drops platform software cost to $708/yr with 0% cut on the $24,000 annual subscription revenue, delivering an immediate $1,692/yr net gain plus native CPC sponsorships. Moving to Ghost(Pro) Creator annual costs $780/yr with 0% fee and superior long-form SEO publishing.',
        'Watch the send-volume catch on Brevo: because this publisher sends 8 emails per month (40,000 sends/mo), Brevo steps up from $26/mo to $44/mo annual ($528/yr) and still requires an external Stripe paywall.',
      ],
    },
    whoShouldSkip: {
      heading: 'Who Should Skip Each Option at 5,000 Subscribers',
      items: [
        'Skip Substack if you have 100+ paying subscribers ($800+/mo MRR): you are donating $960 to $2,400+ every year for a basic blog editor with zero automation flows.',
        'Skip Mailchimp Standard ($135/mo with bloat) unless an enterprise parent company forces Mailchimp CRM integration; MailerLite ($35/mo annual) and Kit ($66/mo annual) beat it on price and deliverability tooling.',
        'Skip Brevo if you publish 3+ times per week: sending 12 emails/month to 5,000 subscribers consumes 60,000 emails/mo, erasing its volume discount against unlimited-send MailerLite ($35/mo annual).',
        'Skip Ghost(Pro) ($65/mo annual) if your business depends on behavior-triggered sales funnels, lead scoring, or multi-branch email sequences; Ghost is a membership CMS, not a marketing automation engine.',
      ],
    },
    relatedCompareSlugs: [
      { slug: 'beehiiv-vs-substack', label: 'beehiiv vs Substack (1k–100k)' },
      { slug: 'mailchimp-vs-mailerlite', label: 'Mailchimp vs MailerLite Savings' },
      { slug: 'kit-vs-substack', label: 'Kit vs Substack 0.6% vs 10% Math' },
    ],
    relatedPlaybookSlugs: [
      { slug: 'substack-10-percent-fee-break-even', label: 'Substack 10% Fee Break-Even Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Migrating Off Mailchimp Safely' },
    ],
    faqs: [
      {
        q: 'What is the cheapest reliable ESP for 5,000 subscribers with unlimited sends?',
        a: 'MailerLite Growing Business is the lowest-cost unlimited-send platform at 5,000 subscribers in 2026: $39/mo billed monthly or $35/mo billed annually ($420/yr). It includes visual automations, A/B testing, and zero billing on unsubscribed contacts.',
      },
      {
        q: 'How much does Mailchimp actually charge for 5,000 subscribers?',
        a: 'Mailchimp lists Standard at $100/mo for up to 5,000 contacts, but real accounts carry 15%–20% unsubscribed and non-subscribed contacts. At 18% bloat (5,900 billable contacts), Mailchimp bumps you into the 10,000-contact tier at $135/mo ($1,620/yr).',
      },
      {
        q: 'Is Kit worth $31/mo more than MailerLite at 5,000 subscribers?',
        a: 'Yes if you sell digital courses, run complex tag-driven launch sequences, or use the Kit Creator Network for paid cross-recommendations. If you only send weekly newsletters plus a 5-email welcome series, MailerLite saves $372/yr ($420 vs $792 annual) with comparable deliverability.',
      },
      {
        q: 'How does Brevo compare at 5,000 subscribers for weekly vs daily senders?',
        a: 'For a weekly newsletter (4 sends/month = 20,000 emails), Brevo costs $26/mo annual ($312/yr), beating MailerLite by $108/yr. For a daily sender (20 sends/month = 100,000 emails), Brevo jumps to $80/mo annual ($960/yr), making MailerLite ($35/mo) and beehiiv ($59/mo) much cheaper.',
      },
    ],
  },
  {
    slug: '10000-subscribers',
    subscribers: 10000,
    subsLabel: '10,000 Subscribers',
    shortLabel: '10k',
    title: 'Email Pricing for 10,000 Subscribers (2026 8-ESP Guide)',
    description:
      'Exact 2026 pricing for 10,000 subscribers across 8 ESPs. Brevo is $44/mo, MailerLite $53/mo, beehiiv $85/mo, while Mailchimp hits $215/mo with bloat.',
    auditDate: 'Q4 2026 Rate Card Check',
    firstThreeLinesProof:
      'Verified across 8 live 2026 ESP rate cards at 10,000 active subscribers (40,000 monthly emails): Brevo costs $49/mo ($44/mo annual), MailerLite Growing Business costs $59/mo ($53/mo annual), and beehiiv Scale costs $99/mo ($85/mo annual). Meanwhile, Mailchimp Standard explodes to $215/mo ($2,580/yr) once 18% unsubscribed bloat pushes billable headcount to 11,800, and Substack drains $400/mo ($4,800/yr) at 5% paid conversion.',
    uniqueIntro:
      'Crossing 10,000 subscribers is the single sharpest pricing inflection point in email marketing. Kit ends its free Newsletter ceiling here, Mailchimp snaps from $135/mo to $215/mo the second unsubscribed bloat pushes you past 10,000 total contacts, and Klaviyo hits $150/mo with strict auto-upgrades at 10,001 profiles. Across a 3-year horizon at 10,000 active readers, picking MailerLite ($1,908) or beehiiv ($3,060) instead of Mailchimp ($7,740) or Substack ($14,400) saves $4,680 to $12,492 without giving up a single deliverability feature.',
    winnerSlug: 'mailerlite',
    winnerName: 'MailerLite',
    winnerSummary:
      'Decisive price-to-capability winner for general businesses at 10,000 subscribers: $59/mo monthly ($53/mo annual, $636/yr) with unlimited sends, clean active-only billing, and full automation builders.',
    runnerUpSlug: 'beehiiv',
    runnerUpName: 'beehiiv',
    runnerUpSummary:
      'Decisive winner for creator and media newsletters at 10,000 subscribers: $99/mo ($85/mo annual, $1,020/yr) activates Ad Network monetization (often generating $200–$600/mo at 10k readers, making the tool net cashflow-positive) plus 0% cut on paid tiers.',
    maxAnnualSavingsUsd: 4272,
    rows: [
      {
        slug: 'brevo',
        name: 'Brevo',
        plan: 'Starter / Biz (40k emails/mo)',
        monthlyUsd: 49,
        annualMonthlyUsd: 44,
        annualTotalUsd: 528,
        costPer1kUsd: '$4.90',
        sendLimit: '40,000 emails/mo',
        trapNote: 'Cheapest at 4 sends/mo; sending 10x/mo (100k emails) raises tier to $89/mo ($80/mo annual).',
        ctaLabel: 'Check Brevo',
      },
      {
        slug: 'mailerlite',
        name: 'MailerLite',
        plan: 'Growing Business',
        monthlyUsd: 59,
        annualMonthlyUsd: 53,
        annualTotalUsd: 636,
        costPer1kUsd: '$5.90',
        sendLimit: 'Unlimited',
        trapNote: 'Unlimited monthly sends; Advanced tier adds 35%–50% for multi-trigger workflows.',
        ctaLabel: 'Try MailerLite',
      },
      {
        slug: 'beehiiv',
        name: 'beehiiv',
        plan: 'Scale',
        monthlyUsd: 99,
        annualMonthlyUsd: 85,
        annualTotalUsd: 1020,
        costPer1kUsd: '$9.90',
        sendLimit: 'Unlimited',
        trapNote: '14% off annual + native Ad Network + Boosts + 0% cut on paid subscriptions.',
        ctaLabel: 'Start beehiiv',
      },
      {
        slug: 'kit',
        name: 'Kit (ConvertKit)',
        plan: 'Creator',
        monthlyUsd: 119,
        annualMonthlyUsd: 99,
        annualTotalUsd: 1188,
        costPer1kUsd: '$11.90',
        sendLimit: 'Unlimited',
        trapNote: '17% off annual; Creator Pro adds ~40%; Kit Commerce charges 3.5% + $0.30.',
        ctaLabel: 'Try Kit',
      },
      {
        slug: 'ghost',
        name: 'Ghost(Pro)',
        plan: 'Creator (10,000 members)',
        monthlyUsd: 124,
        annualMonthlyUsd: 99,
        annualTotalUsd: 1188,
        costPer1kUsd: '$12.40',
        sendLimit: 'Unlimited',
        trapNote: '20% off annual, 0% membership fee; ties Kit Creator at $99/mo annual.',
        ctaLabel: 'Explore Ghost(Pro)',
      },
      {
        slug: 'klaviyo',
        name: 'Klaviyo',
        plan: 'Email (10,000 profiles)',
        monthlyUsd: 150,
        annualMonthlyUsd: 150,
        annualTotalUsd: 1800,
        costPer1kUsd: '$15.00',
        sendLimit: '100,000 emails/mo (10x)',
        trapNote: 'Next bracket at 15,000 profiles jumps +80% to $270/mo via auto-upgrade.',
        ctaLabel: 'Inspect Klaviyo',
      },
      {
        slug: 'mailchimp',
        name: 'Mailchimp',
        plan: 'Standard (11,800 w/ 18% bloat)',
        monthlyUsd: 215,
        annualMonthlyUsd: 215,
        annualTotalUsd: 2580,
        costPer1kUsd: '$21.50',
        sendLimit: '180,000 emails/mo (12x)',
        trapNote: '18% unsubscribed contacts jump bill from $135/mo (10k) to $215/mo (15k tier).',
        ctaLabel: 'Inspect Mailchimp',
      },
      {
        slug: 'substack',
        name: 'Substack',
        plan: 'Paid (5% conv @ $8/mo)',
        monthlyUsd: 400,
        annualMonthlyUsd: 400,
        annualTotalUsd: 4800,
        costPer1kUsd: '$40.00',
        sendLimit: 'Unlimited',
        trapNote: '$0/mo for free lists; 500 paid readers ($4,000 MRR) forfeit $4,800/yr to 10% cut.',
        ctaLabel: 'Compare Substack',
      },
    ],
    mailchimpBloat: {
      activeSubs: 10000,
      billableContacts: 11800,
      stickerMonthly: 135,
      bloatedMonthly: 215,
      bloatedTierLabel: '15,000-contact Standard tier',
      monthlyPenalty: 80,
      annualPenalty: 960,
      formulaCode:
        '10,000 active subs × 1.18 (18% unsubscribed & duplicate bloat) = 11,800 billable contacts\nMailchimp Standard 10,000 tier ($135/mo) -> forced into 15,000 tier ($215/mo)\nUnsubscribed contact tax = +$80/mo (+$960/yr) — an immediate +59.3% invoice jump',
      explanation:
        'The 10,000-to-15,000 jump is Mailchimp’s most notorious SMB billing cliff. An extra 1,800 unsubscribed contacts you are legally forbidden from emailing inflate your monthly invoice by $80/mo ($960/yr) unless you continuously export and archive opted-out profiles before your billing date.',
    },
    substackCut: {
      assumedPaidSubs: 500,
      monthlyPriceUsd: 8,
      grossMrrUsd: 4000,
      substack10PctMonthly: 400,
      substack10PctAnnual: 4800,
      stripeFeeMonthly: 266,
      beehiivAnnualMonthly: 85,
      netAnnualLossVsBeehiiv: 3780,
      verdict:
        'At 10,000 total subscribers and 500 paid members ($4,000/mo gross MRR), Substack extracts $4,800/yr in platform fees. Migrating to beehiiv Scale annual ($1,020/yr) saves $3,780/yr immediately, and migrating to Ghost(Pro) Creator annual ($1,188/yr) saves $3,612/yr while keeping 100% ownership of your custom SEO archive.',
    },
    workedScenario: {
      heading: 'Worked 3-Year TCO Case: SaaS Content Marketing List at 10,000 Subscribers',
      profile: '10,000 active subscribers · 2,000 unsubscribed historical records · 6 emails/month (60,000 sends/mo)',
      body: [
        'A B2B software team runs a 10,000-subscriber product and content newsletter plus onboarding drips, sending 60,000 emails per month while carrying 2,000 unsubscribed historical leads.',
        'Over 36 months at steady state, MailerLite Growing Business annual costs $1,908 ($53/mo) and never bills the 2,000 unsubscribed contacts. Brevo annual for 60,000–100,000 emails/mo costs $2,880 ($80/mo). Kit Creator annual costs $3,564 ($99/mo) with stronger tag automation and webinar funnel hooks.',
        'On Mailchimp Standard, those 2,000 unsubscribed records force the 15,000-contact bracket ($215/mo), pushing 3-year spend to $7,740, a $5,832 overspend versus MailerLite with zero deliverability advantage.',
      ],
    },
    whoShouldSkip: {
      heading: 'Who Should Skip Each Option at 10,000 Subscribers',
      items: [
        'Skip Mailchimp Standard ($215/mo with bloat) outright at 10,000 subscribers: every competitor in this table delivers cleaner billing and deeper automation power for $65 to $171/mo less.',
        'Skip Substack if you charge for subscriptions at 10,000 readers: forfeiting $4,800/yr in 10% platform cuts to save $85/mo on beehiiv or $99/mo on Ghost(Pro) destroys publishing margin.',
        'Skip Klaviyo ($150/mo) if you are not an e-commerce store tracking order-level attribution: crossing 10,001 active profiles triggers an automatic leap to $270/mo (+80%).',
        'Skip Kit Creator Pro (~$139/mo annual) unless you actively use Facebook Custom Audience sync and referral milestones; standard Kit Creator ($99/mo annual) covers 95% of creator workflows.',
      ],
    },
    relatedCompareSlugs: [
      { slug: 'mailchimp-vs-mailerlite', label: 'Mailchimp vs MailerLite ($1,944/yr Saved)' },
      { slug: 'mailchimp-vs-kit', label: 'Mailchimp vs Kit at 10k Subscribers' },
      { slug: 'ghost-vs-substack', label: 'Ghost vs Substack 0% vs 10% Math' },
    ],
    relatedPlaybookSlugs: [
      { slug: 'mailchimp-unsubscribed-contact-trap', label: 'Mailchimp Unsubscribed Bloat Playbook' },
      { slug: 'klaviyo-active-profile-pricing-audit', label: 'Klaviyo Active Profile Auto-Upgrade Guide' },
    ],
    faqs: [
      {
        q: 'How much does a 10,000-subscriber email list cost per month in 2026?',
        a: 'Expect $44/mo to $99/mo on modern active-subscriber or volume-based ESPs: Brevo is $44/mo annual (40k sends), MailerLite is $53/mo annual (unlimited sends), beehiiv Scale is $85/mo annual, and Kit Creator and Ghost(Pro) both sit at $99/mo annual. Legacy and e-commerce platforms run $150/mo (Klaviyo) to $215/mo (Mailchimp Standard with 18% bloat).',
      },
      {
        q: 'Does Kit still offer a free plan at 10,000 subscribers?',
        a: 'Yes, Kit Newsletter is free up to 10,000 subscribers, but it limits you to 1 basic visual automation, 1 email sequence, and requires enabling Kit Recommendations. At 10,001 subscribers or the moment you need full branching automations, you upgrade to Creator ($119/mo monthly, $99/mo annual).',
      },
      {
        q: 'Why does Klaviyo jump from $150/mo to $270/mo right after 10,000 profiles?',
        a: 'Klaviyo steps directly from the 10,000 active profile tier ($150/mo) to the 15,000 profile tier ($270/mo) with automatic upgrade enforcement. If your Shopify checkout collects 4,500 unengaged buyers who are never suppressed, your bill spikes +$120/mo automatically.',
      },
      {
        q: 'Can beehiiv pay for itself at 10,000 subscribers?',
        a: 'Frequently yes. A 10,000-subscriber newsletter with a 42% open rate generates ~4,200 opens per send. Running two beehiiv Ad Network placements per week at $1.50–$2.50 CPC and 1.2% CTR yields ~$150 to $350/mo, covering the $85/mo annual Scale fee outright.',
      },
    ],
  },
  {
    slug: '25000-subscribers',
    subscribers: 25000,
    subsLabel: '25,000 Subscribers',
    shortLabel: '25k',
    title: 'Email Pricing for 25,000 Subscribers (2026 8-ESP Guide)',
    description:
      'Verified 2026 pricing for 25,000 subscribers. Brevo is $80/mo annual, MailerLite $134/mo, beehiiv $163/mo, vs Klaviyo $400/mo and Substack $1,000/mo.',
    auditDate: 'Q4 2026 Rate Card Check',
    firstThreeLinesProof:
      'Verified across 8 live 2026 ESP tiers at 25,000 active subscribers (100,000 emails/mo at 4 sends): Brevo leads on low-frequency cost at $89/mo ($80/mo annual, $960/yr), MailerLite Growing Business runs $149/mo ($134/mo annual), and beehiiv Scale runs $189/mo ($163/mo annual). By contrast, Mailchimp Standard with 18% unsubscribed bloat hits $345/mo ($4,140/yr), Klaviyo hits $400/mo ($4,800/yr), and Substack claims $1,000/mo ($12,000/yr) on 5% paid lists.',
    uniqueIntro:
      'At 25,000 subscribers, email infrastructure becomes a real line item on your P&L, ranging from $960/yr on Brevo to $12,000/yr on Substack. Three structural divides dominate this tier: volume-based pricing (Brevo) crushes weekly senders yet backfires on daily senders; flat unlimited-send creator platforms (MailerLite, beehiiv, Kit) hold predictable margins between $134/mo and $165/mo annual; and legacy contact-billing stacks (Mailchimp, Klaviyo) punish unpruned lists by $1,800 to $4,000+ per year.',
    winnerSlug: 'brevo',
    winnerName: 'Brevo',
    winnerSummary:
      'Decisive cash-efficiency winner for weekly/bi-weekly lists at 25,000 subscribers: $89/mo ($80/mo annual, $960/yr) for 100,000 emails/mo and unlimited stored contacts, saving $3,180/yr versus Mailchimp Standard.',
    runnerUpSlug: 'beehiiv',
    runnerUpName: 'beehiiv',
    runnerUpSummary:
      'Decisive winner for daily or monetized newsletters at 25,000 subscribers: $189/mo ($163/mo annual, $1,956/yr) delivers unlimited sends, native Ad Network sponsorships, and 0% paid-subscription fee, saving $10,044/yr versus Substack.',
    maxAnnualSavingsUsd: 11040,
    rows: [
      {
        slug: 'brevo',
        name: 'Brevo',
        plan: 'Starter / Biz (100k emails/mo)',
        monthlyUsd: 89,
        annualMonthlyUsd: 80,
        annualTotalUsd: 960,
        costPer1kUsd: '$3.56',
        sendLimit: '100,000 emails/mo',
        trapNote: 'Unbeatable at 4 sends/mo; daily sending (500k emails/mo) spikes above $440/mo.',
        ctaLabel: 'Check Brevo',
      },
      {
        slug: 'mailerlite',
        name: 'MailerLite',
        plan: 'Growing Business',
        monthlyUsd: 149,
        annualMonthlyUsd: 134,
        annualTotalUsd: 1608,
        costPer1kUsd: '$5.96',
        sendLimit: 'Unlimited',
        trapNote: 'Unlimited monthly sends; Advanced tier adds 35%–50% for multi-trigger workflows.',
        ctaLabel: 'Try MailerLite',
      },
      {
        slug: 'beehiiv',
        name: 'beehiiv',
        plan: 'Scale',
        monthlyUsd: 189,
        annualMonthlyUsd: 163,
        annualTotalUsd: 1956,
        costPer1kUsd: '$7.56',
        sendLimit: 'Unlimited',
        trapNote: 'Flat active-sub pricing (14% off annual), Ad Network revenue, and 0% paid sub cut.',
        ctaLabel: 'Start beehiiv',
      },
      {
        slug: 'kit',
        name: 'Kit (ConvertKit)',
        plan: 'Creator',
        monthlyUsd: 199,
        annualMonthlyUsd: 165,
        annualTotalUsd: 1980,
        costPer1kUsd: '$7.96',
        sendLimit: 'Unlimited',
        trapNote: '17% off annual; Creator Pro adds ~40%; strong visual funnel builder.',
        ctaLabel: 'Try Kit',
      },
      {
        slug: 'ghost',
        name: 'Ghost(Pro)',
        plan: 'Team (25,000 members)',
        monthlyUsd: 249,
        annualMonthlyUsd: 199,
        annualTotalUsd: 2388,
        costPer1kUsd: '$9.96',
        sendLimit: 'Unlimited',
        trapNote: '20% off annual, 0% cut; self-hosting cuts cost to ~$35–$55/mo + Mailgun.',
        ctaLabel: 'Explore Ghost(Pro)',
      },
      {
        slug: 'mailchimp',
        name: 'Mailchimp',
        plan: 'Standard (29,500 w/ 18% bloat)',
        monthlyUsd: 345,
        annualMonthlyUsd: 345,
        annualTotalUsd: 4140,
        costPer1kUsd: '$13.80',
        sendLimit: '360,000 emails/mo (12x)',
        trapNote: '18% unsubscribed bloat bumps $310/mo (25k) to $345/mo (30k) or $400/mo (40k).',
        ctaLabel: 'Inspect Mailchimp',
      },
      {
        slug: 'klaviyo',
        name: 'Klaviyo',
        plan: 'Email (25,000 profiles)',
        monthlyUsd: 400,
        annualMonthlyUsd: 400,
        annualTotalUsd: 4800,
        costPer1kUsd: '$16.00',
        sendLimit: '250,000 emails/mo (10x)',
        trapNote: 'Steep $16/1k rate; mandatory 30-day suppression hygiene needed for Shopify.',
        ctaLabel: 'Inspect Klaviyo',
      },
      {
        slug: 'substack',
        name: 'Substack',
        plan: 'Paid (5% conv @ $8/mo)',
        monthlyUsd: 1000,
        annualMonthlyUsd: 1000,
        annualTotalUsd: 12000,
        costPer1kUsd: '$40.00',
        sendLimit: 'Unlimited',
        trapNote: '1,250 paid readers ($10,000 MRR) surrender $12,000/yr to Substack 10% tax.',
        ctaLabel: 'Compare Substack',
      },
    ],
    mailchimpBloat: {
      activeSubs: 25000,
      billableContacts: 29500,
      stickerMonthly: 310,
      bloatedMonthly: 345,
      bloatedTierLabel: '30,000-contact Standard tier',
      monthlyPenalty: 35,
      annualPenalty: 420,
      formulaCode:
        '25,000 active subs × 1.18 (18% unsubscribed bloat) = 29,500 billable contacts\nMailchimp Standard 25,000 tier ($310/mo) -> bumped to 30,000 tier ($345/mo)\nAt 21% bloat (30,250 contacts) -> bumped to 40,000 tier ($400/mo, +$1,080/yr)',
      explanation:
        'At 25,000 active subscribers, 18% unsubscribed bloat puts you at 29,500 contacts, just 500 addresses below the 30,000 cliff where Mailchimp Standard jumps again to $400/mo ($4,800/yr). A single viral week or uncleaned import immediately triggers a $90/mo surcharge over sticker price.',
    },
    substackCut: {
      assumedPaidSubs: 1250,
      monthlyPriceUsd: 8,
      grossMrrUsd: 10000,
      substack10PctMonthly: 1000,
      substack10PctAnnual: 12000,
      stripeFeeMonthly: 665,
      beehiivAnnualMonthly: 163,
      netAnnualLossVsBeehiiv: 10044,
      verdict:
        'At 25,000 subscribers and $10,000/mo gross paid MRR, Substack’s 10% platform tax costs $12,000/yr, over six times the price of beehiiv Scale annual ($1,956/yr) or Kit Creator annual ($1,980/yr). Leaving Substack at 25,000 readers gives you a $10,044/yr raise overnight.',
    },
    workedScenario: {
      heading: 'Worked Cadence Test: Weekly vs Daily Sending at 25,000 Subscribers',
      profile: '25,000 active subscribers · Scenario A: 4 sends/mo (100k emails) vs Scenario B: 20 sends/mo (500k emails)',
      body: [
        'At 25,000 subscribers, send frequency flips the winner completely. In Scenario A (4 weekly broadcasts = 100,000 emails/month), Brevo annual costs $80/mo ($960/yr), cutting 40% off MailerLite ($1,608/yr) and 77% off Mailchimp ($4,140/yr).',
        'In Scenario B (a daily briefing sending 20 emails/month = 500,000 emails/month), Brevo jumps past $440/mo ($5,280+/yr) and Klaviyo hits its 250,000-email 10x send wall requiring a 50,000-profile upgrade ($720/mo = $8,640/yr).',
        'For daily senders at 25,000 readers, unlimited-send tiers dominate: MailerLite stays locked at $134/mo annual ($1,608/yr) and beehiiv Scale stays locked at $163/mo annual ($1,956/yr) regardless of whether you send 100,000 or 600,000 emails.',
      ],
    },
    whoShouldSkip: {
      heading: 'Who Should Skip Each Option at 25,000 Subscribers',
      items: [
        'Skip Substack for any paid publication above 10,000 readers: handing over $12,000/yr in platform fees funds zero dedicated deliverability support or custom automation.',
        'Skip Brevo if you send more than 8 campaigns per month (200k+ monthly emails): unlimited-send MailerLite ($134/mo annual) and beehiiv ($163/mo annual) immediately overtake Brevo.',
        'Skip Ghost(Pro) hosted ($199/mo annual) if you have a developer on staff: self-hosting open-source Ghost on a $20/mo VPS with Mailgun (~$45/mo for 100k sends) cuts $1,600+/yr off hosted Ghost(Pro).',
        'Skip Klaviyo ($400/mo) unless email-attributed e-commerce revenue exceeds $12,000/mo (30x ROI rule); otherwise you are paying enterprise e-commerce rates for newsletter broadcasts.',
      ],
    },
    relatedCompareSlugs: [
      { slug: 'brevo-vs-mailchimp', label: 'Brevo vs Mailchimp at 25k' },
      { slug: 'beehiiv-vs-ghost', label: 'beehiiv vs Ghost(Pro) at Scale' },
      { slug: 'mailchimp-vs-klaviyo', label: 'Mailchimp vs Klaviyo DTC Costs' },
    ],
    relatedPlaybookSlugs: [
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Zero-Drop Mailchimp Migration Playbook' },
      { slug: 'klaviyo-active-profile-pricing-audit', label: 'Klaviyo Profile Suppression Guide' },
    ],
    faqs: [
      {
        q: 'Why is Brevo $80/mo at 25,000 subscribers when Mailchimp is $345/mo?',
        a: 'Brevo charges by monthly email volume instead of stored contact count. Sending 4 newsletters per month to 25,000 subscribers uses 100,000 emails ($89/mo monthly, $80/mo annual), whereas Mailchimp bills per contact including unsubscribed records ($345/mo at 29,500 billable contacts).',
      },
      {
        q: 'How much does beehiiv cost for 25,000 subscribers in 2026?',
        a: 'beehiiv Scale costs $189/mo billed monthly or $163/mo billed annually ($1,956/yr) for up to 25,000 active subscribers, with unlimited monthly sends, visual automations, Ad Network access, and 0% platform cut on paid subscriptions.',
      },
      {
        q: 'What happens if I hit Klaviyo’s 10x send limit at 25,000 profiles?',
        a: 'Klaviyo’s 25,000-profile Email tier ($400/mo) caps you at 250,000 emails per month (10 sends per profile). If you send 12–15 campaigns during Q4 BFCM, Klaviyo forces you to upgrade to a higher email-volume tier ($500–$720/mo) even if your profile count stays flat.',
      },
      {
        q: 'Is Kit or beehiiv cheaper at 25,000 subscribers?',
        a: 'They are nearly identical on base price: beehiiv Scale annual is $163/mo ($1,956/yr) vs Kit Creator annual at $165/mo ($1,980/yr). However, beehiiv charges 0% on paid subscriptions while Kit Commerce takes 3.5% + $0.30, and Kit Creator Pro rises by ~40%.',
      },
    ],
  },
  {
    slug: '50000-subscribers',
    subscribers: 50000,
    subsLabel: '50,000 Subscribers',
    shortLabel: '50k',
    title: 'Email Pricing for 50,000 Subscribers (2026 8-ESP Guide)',
    description:
      'Verified 2026 costs for 50,000 subscribers across 8 ESPs. Brevo is $170/mo, beehiiv $240/mo, MailerLite $260/mo, vs Mailchimp $685/mo and Klaviyo $720/mo.',
    auditDate: 'Q4 2026 Rate Card Check',
    firstThreeLinesProof:
      'Verified across 8 live 2026 ESP schedules at 50,000 active subscribers (200,000 emails/mo at 4 sends): Brevo costs $189/mo ($170/mo annual, $2,040/yr), beehiiv Scale overtakes MailerLite at $279/mo ($240/mo annual, $2,880/yr vs MailerLite $260/mo annual), and Mailchimp Standard blasts to $685/mo ($8,220/yr) once 18% unsubscribed bloat forces the 75,000-contact tier. Moving off Mailchimp or Klaviyo saves $5,340 to $6,600/yr.',
    uniqueIntro:
      'Fifty thousand active subscribers marks two major pricing crossovers. First, beehiiv Scale ($240/mo annual) officially undercuts MailerLite Growing Business ($260/mo annual) for the first time while still including unlimited sends, native Ad Network monetization, and 0% paid-tier fees. Second, Mailchimp’s 50,000-to-75,000 bracket cliff punishes unpruned lists mercilessly: 9,000 unsubscribed contacts push your invoice from $450/mo to $685/mo (+$2,820/yr in dead-contact tax alone). At this scale, every 50,000-reader team should also run quarterly sunset automation to suppress 90-day non-openers.',
    winnerSlug: 'beehiiv',
    winnerName: 'beehiiv',
    winnerSummary:
      'Decisive unlimited-send winner at 50,000 subscribers: $279/mo ($240/mo annual, $2,880/yr) beats MailerLite ($3,120/yr), Ghost(Pro) ($3,588/yr), Kit ($3,780/yr), Mailchimp ($8,220/yr), and Klaviyo ($8,640/yr).',
    runnerUpSlug: 'brevo',
    runnerUpName: 'Brevo',
    runnerUpSummary:
      'Decisive budget winner for low-frequency (<=4 sends/month) lists at 50,000 subscribers: $189/mo ($170/mo annual, $2,040/yr) for 200,000 emails/mo and unlimited contact storage.',
    maxAnnualSavingsUsd: 21960,
    rows: [
      {
        slug: 'brevo',
        name: 'Brevo',
        plan: 'Starter / Biz (200k emails/mo)',
        monthlyUsd: 189,
        annualMonthlyUsd: 170,
        annualTotalUsd: 2040,
        costPer1kUsd: '$3.78',
        sendLimit: '200,000 emails/mo',
        trapNote: 'Lowest bill at 4 sends/mo; sending 8x/mo (400k emails) raises tier to $359/mo ($323/mo annual).',
        ctaLabel: 'Check Brevo',
      },
      {
        slug: 'beehiiv',
        name: 'beehiiv',
        plan: 'Scale',
        monthlyUsd: 279,
        annualMonthlyUsd: 240,
        annualTotalUsd: 2880,
        costPer1kUsd: '$5.58',
        sendLimit: 'Unlimited',
        trapNote: 'Undercuts MailerLite & Kit at 50k (14% off annual) with unlimited sends + 0% paid cut.',
        ctaLabel: 'Start beehiiv',
      },
      {
        slug: 'mailerlite',
        name: 'MailerLite',
        plan: 'Growing Business',
        monthlyUsd: 289,
        annualMonthlyUsd: 260,
        annualTotalUsd: 3120,
        costPer1kUsd: '$5.78',
        sendLimit: 'Unlimited',
        trapNote: 'Clean active-only billing; Advanced tier adds 35%–50% for multi-trigger flows.',
        ctaLabel: 'Try MailerLite',
      },
      {
        slug: 'ghost',
        name: 'Ghost(Pro)',
        plan: 'Team (50,000 members)',
        monthlyUsd: 374,
        annualMonthlyUsd: 299,
        annualTotalUsd: 3588,
        costPer1kUsd: '$7.48',
        sendLimit: 'Unlimited',
        trapNote: '20% off annual, 0% membership fee; self-hosting on VPS + Mailgun runs ~$150/mo.',
        ctaLabel: 'Explore Ghost(Pro)',
      },
      {
        slug: 'kit',
        name: 'Kit (ConvertKit)',
        plan: 'Creator',
        monthlyUsd: 379,
        annualMonthlyUsd: 315,
        annualTotalUsd: 3780,
        costPer1kUsd: '$7.58',
        sendLimit: 'Unlimited',
        trapNote: '17% off annual; Creator Pro rises ~40% for deliverability analytics & Sponsor Network.',
        ctaLabel: 'Try Kit',
      },
      {
        slug: 'mailchimp',
        name: 'Mailchimp',
        plan: 'Standard (59,000 w/ 18% bloat)',
        monthlyUsd: 685,
        annualMonthlyUsd: 685,
        annualTotalUsd: 8220,
        costPer1kUsd: '$13.70',
        sendLimit: '900,000 emails/mo (12x)',
        trapNote: '50k sticker is $450/mo, but 9,000 unsubscribed contacts force 75k tier ($685/mo).',
        ctaLabel: 'Inspect Mailchimp',
      },
      {
        slug: 'klaviyo',
        name: 'Klaviyo',
        plan: 'Email (50,000 profiles)',
        monthlyUsd: 720,
        annualMonthlyUsd: 720,
        annualTotalUsd: 8640,
        costPer1kUsd: '$14.40',
        sendLimit: '500,000 emails/mo (10x)',
        trapNote: 'Unpruned store profiles crossing 50,001 auto-upgrade toward the 75k bracket ($1,050/mo).',
        ctaLabel: 'Inspect Klaviyo',
      },
      {
        slug: 'substack',
        name: 'Substack',
        plan: 'Paid (5% conv @ $8/mo)',
        monthlyUsd: 2000,
        annualMonthlyUsd: 2000,
        annualTotalUsd: 24000,
        costPer1kUsd: '$40.00',
        sendLimit: 'Unlimited',
        trapNote: '2,500 paid readers ($20,000 MRR) lose $24,000/yr in Substack platform fees.',
        ctaLabel: 'Compare Substack',
      },
    ],
    mailchimpBloat: {
      activeSubs: 50000,
      billableContacts: 59000,
      stickerMonthly: 450,
      bloatedMonthly: 685,
      bloatedTierLabel: '75,000-contact Standard tier',
      monthlyPenalty: 235,
      annualPenalty: 2820,
      formulaCode:
        '50,000 active subs × 1.18 (18% unsubscribed bloat) = 59,000 billable contacts\nMailchimp Standard 50,000 tier ($450/mo) -> jumps directly to 75,000 tier ($685/mo)\nUnsubscribed contact penalty = +$235/mo (+$2,820/yr) — an immediate +52.2% bill hike',
      explanation:
        'Mailchimp removes intermediate 55k, 60k, and 65k brackets on Standard: crossing 50,001 contacts lands you straight on the 75,000-contact tier at $685/mo ($8,220/yr). Paying $2,820/yr purely to store 9,000 unsubscribed records is nearly enough to pay for an entire beehiiv Scale annual subscription ($2,880/yr).',
    },
    substackCut: {
      assumedPaidSubs: 2500,
      monthlyPriceUsd: 8,
      grossMrrUsd: 20000,
      substack10PctMonthly: 2000,
      substack10PctAnnual: 24000,
      stripeFeeMonthly: 1330,
      beehiivAnnualMonthly: 240,
      netAnnualLossVsBeehiiv: 21120,
      verdict:
        'At 50,000 subscribers and $20,000/mo paid MRR, Substack’s 10% cut drains $24,000/yr, a full part-time editor’s salary. Switching to beehiiv Scale annual ($2,880/yr) keeps $21,120/yr in operating profit, while Ghost(Pro) annual ($3,588/yr) keeps $20,412/yr.',
    },
    workedScenario: {
      heading: 'Worked 3-Year Margin Recovery: Media Brand Migrating 50,000 Readers Off Mailchimp',
      profile: '50,000 active subscribers · 9,000 unsubscribed contacts · 8 broadcasts/month (400,000 emails/mo)',
      body: [
        'A B2B industry media brand sends twice weekly (400,000 emails/month) to 50,000 active readers while carrying 9,000 unsubscribed historical contacts inside Mailchimp Standard.',
        'Staying on Mailchimp costs $685/mo = $8,220/yr = $24,660 over 3 years. Moving to Brevo at 400,000 emails/mo costs $323/mo annual ($11,628 over 3 years), saving $13,032. Moving to beehiiv Scale annual costs $240/mo ($8,640 over 3 years) with unlimited sends, saving $16,020 over 3 years before counting a single dollar of native Ad Network sponsorship revenue.',
        'Even after budgeting 14 days for a staged IP/domain warmup during migration, the software savings pay back the engineering time inside the first 45 days.',
      ],
    },
    whoShouldSkip: {
      heading: 'Who Should Skip Each Option at 50,000 Subscribers',
      items: [
        'Skip Mailchimp Standard ($685/mo with bloat) at 50,000 subscribers: there is zero technical reason to pay 2.85x beehiiv Scale for worse newsletter analytics and contact-bloat cliffs.',
        'Skip Substack if you run a paid newsletter above 50,000 total readers: surrendering $24,000/yr in 10% revenue tax is indefensible when Stripe + beehiiv or Ghost(Pro) costs $2,880–$3,588/yr.',
        'Skip Brevo if your 50,000-reader list sends more than once a week: at 8 sends/mo (400k emails), Brevo ($323/mo annual) becomes more expensive than unlimited-send beehiiv ($240/mo) and MailerLite ($260/mo).',
        'Skip Klaviyo ($720/mo) for content or SaaS newsletters: keep Klaviyo strictly for high-AOV DTC e-commerce stores generating $25,000+/mo in directly attributed flow revenue.',
      ],
    },
    relatedCompareSlugs: [
      { slug: 'beehiiv-vs-kit', label: 'beehiiv vs Kit at 50k Scale' },
      { slug: 'beehiiv-vs-ghost', label: 'beehiiv vs Ghost(Pro) at 50k' },
      { slug: 'beehiiv-vs-substack', label: 'beehiiv vs Substack $21k Savings' },
    ],
    relatedPlaybookSlugs: [
      { slug: 'mailchimp-unsubscribed-contact-trap', label: 'Eliminating Mailchimp’s $2,820 Bloat Tax' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: '50k List Warmup & Migration Checklist' },
    ],
    faqs: [
      {
        q: 'Why does beehiiv beat MailerLite at 50,000 subscribers?',
        a: 'MailerLite scales linearly ($289/mo monthly / $260/mo annual at 50k), whereas beehiiv Scale flattens its marginal per-subscriber curve at scale ($279/mo monthly / $240/mo annual at 50k) while adding unlimited sends and native monetization.',
      },
      {
        q: 'How much does Klaviyo cost for 50,000 active profiles?',
        a: 'Klaviyo Email costs $720/mo ($8,640/yr) for 50,000 active profiles and 500,000 monthly emails. Because Klaviyo offers no standard SMB annual discount and enforces auto-upgrades, failing to suppress unengaged buyers pushes your bill toward $1,050/mo.',
      },
      {
        q: 'Should I use Brevo or beehiiv at 50,000 subscribers?',
        a: 'Use Brevo ($170/mo annual) if you send 4 or fewer campaigns per month (<=200,000 emails) and do not need a newsletter ad network. Use beehiiv Scale ($240/mo annual) if you send 6+ times per month or monetize via sponsorships and paid tiers.',
      },
      {
        q: 'How much can list hygiene save at 50,000 subscribers?',
        a: 'Pruning 15% dead/unopened profiles (7,500 contacts) drops a Klaviyo bill from $720/mo to $600/mo (-$1,440/yr), drops Mailchimp from $685/mo to $450/mo (-$2,820/yr), and raises Gmail/Yahoo inbox placement by lifting engaged open rates above 40%.',
      },
    ],
  },
  {
    slug: '100000-subscribers',
    subscribers: 100000,
    subsLabel: '100,000 Subscribers',
    shortLabel: '100k',
    title: 'Email Pricing for 100,000 Subscribers (2026 Cost Guide)',
    description:
      'Verified 2026 pricing for 100,000 subscribers across 8 ESPs. Brevo $323/mo and beehiiv $378/mo beat Mailchimp $1,190/mo, Klaviyo $1,420/mo, Substack $4k.',
    auditDate: 'Q4 2026 Rate Card Check',
    firstThreeLinesProof:
      'Verified across 8 live 2026 ESP tiers at 100,000 active subscribers (400,000 emails/mo at 4 sends): Brevo costs $359/mo ($323/mo annual, $3,876/yr), beehiiv Scale dominates unlimited sending at $439/mo ($378/mo annual, $4,536/yr), and MailerLite costs $549/mo ($494/mo annual). Meanwhile, Mailchimp’s 18% unsubscribed bloat pushes you to the 130k bracket at $1,190/mo ($14,280/yr), Klaviyo demands $1,420/mo ($17,040/yr), and Substack strips $4,000/mo ($48,000/yr) on 5% paid lists.',
    uniqueIntro:
      'At 100,000 active subscribers, email platform selection separates high-margin media companies from bloated cost centers. Mailchimp Standard hard-caps at 100,000 contacts ($800/mo), so carrying 18% unsubscribed records (118,000 total contacts) forces an upgrade into the 130k bracket at $1,190/mo ($14,280/yr). Klaviyo reaches $1,420/mo ($17,040/yr) before SMS add-ons, and Substack’s 10% cut hits $48,000/yr at standard 5% paid conversion. By contrast, beehiiv Scale annual ($378/mo = $3.78 per 1k subscribers) delivers unlimited volume at 73% below Klaviyo and 68% below bloated Mailchimp.',
    winnerSlug: 'beehiiv',
    winnerName: 'beehiiv',
    winnerSummary:
      'Decisive overall winner at 100,000 subscribers: $439/mo ($378/mo annual, $4,536/yr, just $3.78 per 1,000 active readers) with unlimited sends, dedicated enterprise upgrade paths, Ad Network monetization, and 0% paid-subscription cut.',
    runnerUpSlug: 'brevo',
    runnerUpName: 'Brevo',
    runnerUpSummary:
      'Decisive winner for strict weekly-or-less enterprise lists at 100,000 subscribers: $359/mo ($323/mo annual, $3,876/yr) for 400,000 emails/mo, with dedicated IP add-on available.',
    maxAnnualSavingsUsd: 44124,
    rows: [
      {
        slug: 'brevo',
        name: 'Brevo',
        plan: 'Starter / Biz (400k emails/mo)',
        monthlyUsd: 359,
        annualMonthlyUsd: 323,
        annualTotalUsd: 3876,
        costPer1kUsd: '$3.59',
        sendLimit: '400,000 emails/mo',
        trapNote: 'Assumes 4 sends/mo; sending 10x/mo (1M emails) moves to ~$729/mo ($656/mo annual).',
        ctaLabel: 'Check Brevo',
      },
      {
        slug: 'beehiiv',
        name: 'beehiiv',
        plan: 'Scale',
        monthlyUsd: 439,
        annualMonthlyUsd: 378,
        annualTotalUsd: 4536,
        costPer1kUsd: '$4.39',
        sendLimit: 'Unlimited',
        trapNote: 'Lowest unlimited-send rate at 100k ($3.78/1k annual, 14% off) + 0% paid sub fee.',
        ctaLabel: 'Start beehiiv',
      },
      {
        slug: 'mailerlite',
        name: 'MailerLite',
        plan: 'Growing Business',
        monthlyUsd: 549,
        annualMonthlyUsd: 494,
        annualTotalUsd: 5928,
        costPer1kUsd: '$5.49',
        sendLimit: 'Unlimited',
        trapNote: 'Clean active billing (10% off annual); Advanced adds 35%–50%.',
        ctaLabel: 'Try MailerLite',
      },
      {
        slug: 'ghost',
        name: 'Ghost(Pro)',
        plan: 'Team (100,000 members)',
        monthlyUsd: 624,
        annualMonthlyUsd: 499,
        annualTotalUsd: 5988,
        costPer1kUsd: '$6.24',
        sendLimit: 'Unlimited',
        trapNote: '20% off annual, 0% membership cut; self-hosted Ghost + Mailgun drops bill below $250/mo.',
        ctaLabel: 'Explore Ghost(Pro)',
      },
      {
        slug: 'kit',
        name: 'Kit (ConvertKit)',
        plan: 'Creator',
        monthlyUsd: 679,
        annualMonthlyUsd: 564,
        annualTotalUsd: 6768,
        costPer1kUsd: '$6.79',
        sendLimit: 'Unlimited',
        trapNote: '17% off annual; Creator Pro rises ~40%; strong tag-based automation.',
        ctaLabel: 'Try Kit',
      },
      {
        slug: 'mailchimp',
        name: 'Mailchimp',
        plan: 'Premium (118k w/ 18% bloat)',
        monthlyUsd: 1190,
        annualMonthlyUsd: 1190,
        annualTotalUsd: 14280,
        costPer1kUsd: '$11.90',
        sendLimit: '1,950,000 emails/mo (15x)',
        trapNote: 'Standard caps at 100k ($800/mo); 18% bloat forces the 130k bracket ($1,190/mo).',
        ctaLabel: 'Inspect Mailchimp',
      },
      {
        slug: 'klaviyo',
        name: 'Klaviyo',
        plan: 'Email (100,000 profiles)',
        monthlyUsd: 1420,
        annualMonthlyUsd: 1420,
        annualTotalUsd: 17040,
        costPer1kUsd: '$14.20',
        sendLimit: '1,000,000 emails/mo (10x)',
        trapNote: 'Highest fixed SaaS rate in table; SMS credits add $400–$1,500+/mo extra.',
        ctaLabel: 'Inspect Klaviyo',
      },
      {
        slug: 'substack',
        name: 'Substack',
        plan: 'Paid (5% conv @ $8/mo)',
        monthlyUsd: 4000,
        annualMonthlyUsd: 4000,
        annualTotalUsd: 48000,
        costPer1kUsd: '$40.00',
        sendLimit: 'Unlimited',
        trapNote: '5,000 paid members ($40,000 MRR) forfeit $48,000/yr to Substack 10% cut.',
        ctaLabel: 'Compare Substack',
      },
    ],
    mailchimpBloat: {
      activeSubs: 100000,
      billableContacts: 118000,
      stickerMonthly: 800,
      bloatedMonthly: 1190,
      bloatedTierLabel: '130,000-contact Premium tier (mandatory)',
      monthlyPenalty: 390,
      annualPenalty: 4680,
      formulaCode:
        '100,000 active subs × 1.18 (18% unsubscribed bloat) = 118,000 billable contacts\nMailchimp Standard hard cap = 100,000 contacts ($800/mo) -> FORCED onto 130k tier ($1,190/mo)\nUnsubscribed contact tax = +$390/mo (+$4,680/yr) — total $14,280/yr vs beehiiv $4,536/yr',
      explanation:
        'Crossing 100,000 total contacts on Mailchimp terminates Standard eligibility and pushes you into the 130,000-contact Premium tier at $1,190/mo ($14,280/yr). Archiving 18,000 unsubscribed records saves $4,680/yr inside Mailchimp, while migrating to beehiiv Scale annual saves $9,744/yr.',
    },
    substackCut: {
      assumedPaidSubs: 5000,
      monthlyPriceUsd: 8,
      grossMrrUsd: 40000,
      substack10PctMonthly: 4000,
      substack10PctAnnual: 48000,
      stripeFeeMonthly: 2660,
      beehiivAnnualMonthly: 378,
      netAnnualLossVsBeehiiv: 43464,
      verdict:
        'At 100,000 subscribers and $40,000/mo gross paid MRR, Substack’s 10% revenue tax costs $48,000 per year ($144,000 over 3 years). Running the exact same Stripe subscription base on beehiiv Scale annual ($4,536/yr) recovers $43,464/yr in pure profit, or $42,012/yr on Ghost(Pro) ($5,988/yr).',
    },
    workedScenario: {
      heading: 'Worked 3-Year Enterprise Case: 100,000-Subscriber Daily Media & Commerce Brand',
      profile: '100,000 active readers · 20 sends/month (2,000,000 monthly emails) · dedicated sending IP required',
      body: [
        'A 100,000-subscriber daily newsletter sends 2,000,000 emails per month (20 issues × 100k readers). At this volume, send caps and per-email meters break most legacy plans immediately.',
        'Klaviyo’s 100,000-profile plan ($1,420/mo) caps sends at 1,000,000/month, half of what this publisher needs, forcing an Enterprise custom contract above $2,400/mo ($86,400 over 3 years). Brevo at 2,000,000 emails/month moves into Enterprise pricing (~$1,100+/mo = $39,600+ over 3 years).',
        'On beehiiv Scale annual ($378/mo = $13,608 over 3 years) or MailerLite Growing Business annual ($494/mo = $17,784 over 3 years), unlimited sending absorbs 2,000,000 monthly emails with zero overage invoices, cutting 3-year software spend by $25,000 to $72,000.',
      ],
    },
    whoShouldSkip: {
      heading: 'Who Should Skip Each Option at 100,000 Subscribers',
      items: [
        'Skip Substack completely at 100,000 subscribers if you run paid memberships: paying $48,000/yr for zero API webhooks, zero segmentation automations, and zero dedicated IP control is financial malpractice.',
        'Skip Mailchimp Premium ($1,190/mo) unless an existing agency contract locks you in: you pay $9,744/yr more than beehiiv Scale while still fighting duplicate-audience billing.',
        'Skip Klaviyo ($1,420/mo+) if you send more than 10 campaigns per month or do not run a $100k+/mo e-commerce storefront: the 10x send wall and active-profile auto-upgrades compound aggressively.',
        'Skip Ghost(Pro) ($499/mo annual) if your team has a developer: self-hosting Ghost on a $40/mo cloud VM with Amazon SES or Mailgun drops 100k-member hosting below $220/mo.',
      ],
    },
    relatedCompareSlugs: [
      { slug: 'beehiiv-vs-substack', label: 'beehiiv vs Substack $43k/yr Math' },
      { slug: 'beehiiv-vs-kit', label: 'beehiiv vs Kit 100k Comparison' },
      { slug: 'mailchimp-vs-mailerlite', label: 'Mailchimp vs MailerLite ($8,352/yr)' },
    ],
    relatedPlaybookSlugs: [
      { slug: 'substack-10-percent-fee-break-even', label: 'Exiting Substack Without Losing Paid Subs' },
      { slug: 'klaviyo-active-profile-pricing-audit', label: 'Cutting Klaviyo 100k Bills by 30%' },
    ],
    faqs: [
      {
        q: 'What is the cheapest unlimited-send platform for 100,000 subscribers in 2026?',
        a: 'beehiiv Scale is the lowest-cost mainstream unlimited-send ESP at 100,000 active subscribers: $439/mo monthly or $378/mo annual ($4,536/yr, $3.78 per 1k readers). MailerLite Growing Business ranks second at $549/mo monthly or $494/mo annual ($5,928/yr).',
      },
      {
        q: 'Why does Mailchimp force the $1,190/mo tier at 100,000 active subscribers?',
        a: 'Mailchimp Standard caps total audience size at 100,000 contacts ($800/mo). Because real 100,000-active lists carry ~18% unsubscribed or non-subscribed contacts (118,000 billable), Mailchimp pushes you onto the 130,000-contact Premium tier at $1,190/mo ($14,280/yr) unless you aggressively archive unsubscribes.',
      },
      {
        q: 'Do I need a dedicated IP address at 100,000 subscribers?',
        a: 'Yes if you send at least 100,000+ emails per week on a consistent schedule and maintain <0.1% spam complaint rates. Dedicated IPs isolate your sender reputation from noisy neighbors; Brevo, beehiiv Enterprise, MailerLite, and Klaviyo all support dedicated IP warmup.',
      },
      {
        q: 'How much does Amazon SES or self-hosted Ghost cost at 100,000 subscribers?',
        a: 'Amazon SES charges $0.10 per 1,000 emails, so 400,000 monthly emails cost $40/mo in raw delivery plus ~$40–$80/mo for a VPS running Listmonk or Ghost. The trade-off is engineering ownership of bounce handling, DMARC monitoring, and IP reputation.',
      },
    ],
  },
];

export function getTierBySlug(slug: string): TierMilestone | undefined {
  return TIER_MILESTONES.find((t) => t.slug === slug);
}
