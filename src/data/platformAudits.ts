export interface PlatformTierRow {
  subsLabel: string;
  planName: string;
  monthlyUsd: string;
  annualMonthlyUsd: string;
  annualTotalUsd: string;
  sendLimit: string;
  notes: string;
}

export interface PlatformAlternative {
  slug: string;
  name: string;
  whyCheaper: string;
  compareSlug?: string;
}

export interface PlatformAudit {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  billingUnit: string;
  freeTierCeiling: string;
  annualDiscountLabel: string;
  paidSubCut: string;
  trapSeverity: 'Low' | 'Moderate' | 'High' | 'Severe';
  title: string;
  description: string;
  headline: string;
  firstThreeLinesProof: string;
  uniqueIntro: string;
  freeTierDetails: string[];
  tiers: PlatformTierRow[];
  overageForensics: {
    heading: string;
    formulaCode: string;
    bullets: string[];
  };
  workedScenario: {
    heading: string;
    paragraphs: string[];
  };
  whoShouldSkip: string[];
  alternatives: PlatformAlternative[];
  relatedTiers: { slug: string; label: string }[];
  relatedPlaybooks: { slug: string; label: string }[];
  faqs: { q: string; a: string }[];
}

export const PLATFORM_AUDITS: PlatformAudit[] = [
  {
    slug: 'beehiiv',
    name: 'beehiiv',
    shortName: 'beehiiv',
    category: 'Newsletter & Media Platform',
    billingUnit: 'Active Subscribers (Unlimited Sends)',
    freeTierCeiling: '2,500 subscribers (Launch plan)',
    annualDiscountLabel: '14% off annual billing',
    paidSubCut: '0% (Stripe 2.9% + $0.30 only)',
    trapSeverity: 'Low',
    title: 'beehiiv Pricing (2026): 500–250k Tiers & Scale Catches',
    description:
      'Complete 2026 beehiiv pricing breakdown from 500 to 250k subscribers. Free to 2.5k, Scale $42–$378/mo annual (14% off), 0% paid sub cut.',
    headline: 'beehiiv Pricing (2026): Every Tier From 500 to 250,000 Subscribers',
    firstThreeLinesProof:
      'Verified against live 2026 beehiiv rate cards from 500 to 250,000 subscribers: Launch costs $0/mo up to 2,500 active readers, while Scale annual (14% off) runs $42/mo at 1k–2.5k ($49 monthly), $85/mo at 10k ($1,020/yr), $240/mo at 50k, and $378/mo at 100k ($3.78 per 1,000 readers) with unlimited sends and 0% cut on paid subscriptions. Above 50,000 active readers, beehiiv beats MailerLite, Kit, Ghost(Pro), Mailchimp, and Klaviyo simultaneously.',
    uniqueIntro:
      'beehiiv built its pricing curve specifically to capture scaling newsletters fleeing Substack’s 10% tax and Mailchimp’s unsubscribed contact penalties. Rather than metering sends or taxing subscription MRR, beehiiv charges flat active-subscriber brackets and bundles an Ad Network plus Boosts referral marketplace directly into the Scale tier. Even so, buyers should check two upgrade triggers before signing up: Launch excludes automations and monetization completely, and removing beehiiv footer branding or running 10 publications pushes accounts up to the Max tier (+25% to +35%).',
    freeTierDetails: [
      'Launch ($0/mo) covers up to 2,500 active subscribers with unlimited email sends, custom web archives, and basic newsletter publishing.',
      'Hard free-tier gates: zero visual automations, zero Ad Network placements, zero Boosts payouts, zero paid subscription paywalls, and beehiiv branding stays visible.',
      'Upgrading to Scale ($42/mo annual, $49 monthly) enables all monetization tools and multi-step automations immediately, even below 2,500 readers.',
    ],
    tiers: [
      { subsLabel: '500', planName: 'Launch / Scale', monthlyUsd: '$0 / $49', annualMonthlyUsd: '$0 / $42', annualTotalUsd: '$0 / $504', sendLimit: 'Unlimited', notes: 'Free on Launch; $42/mo annual if automations or paid tiers needed.' },
      { subsLabel: '1,000', planName: 'Launch / Scale', monthlyUsd: '$0 / $49', annualMonthlyUsd: '$0 / $42', annualTotalUsd: '$0 / $504', sendLimit: 'Unlimited', notes: 'Same flat rate up to 2,500 subscribers.' },
      { subsLabel: '2,500', planName: 'Launch / Scale', monthlyUsd: '$0 / $49', annualMonthlyUsd: '$0 / $42', annualTotalUsd: '$0 / $504', sendLimit: 'Unlimited', notes: 'Free ceiling ends at 2,501 active subscribers.' },
      { subsLabel: '5,000', planName: 'Scale', monthlyUsd: '$69', annualMonthlyUsd: '$59', annualTotalUsd: '$708', sendLimit: 'Unlimited', notes: 'Beats Ghost ($65/mo), Kit ($66/mo), and Substack ($200/mo at 5% paid).' },
      { subsLabel: '10,000', planName: 'Scale', monthlyUsd: '$99', annualMonthlyUsd: '$85', annualTotalUsd: '$1,020', sendLimit: 'Unlimited', notes: 'Saves $1,560/yr vs bloated Mailchimp Standard ($215/mo).' },
      { subsLabel: '25,000', planName: 'Scale', monthlyUsd: '$189', annualMonthlyUsd: '$163', annualTotalUsd: '$1,956', sendLimit: 'Unlimited', notes: 'Edges out Kit ($165/mo) and beats Ghost(Pro) ($199/mo).' },
      { subsLabel: '50,000', planName: 'Scale', monthlyUsd: '$279', annualMonthlyUsd: '$240', annualTotalUsd: '$2,880', sendLimit: 'Unlimited', notes: 'Crossover tier: undercuts MailerLite ($260/mo) and Kit ($315/mo).' },
      { subsLabel: '75,000', planName: 'Scale', monthlyUsd: '$369', annualMonthlyUsd: '$317', annualTotalUsd: '$3,804', sendLimit: 'Unlimited', notes: 'Marginal cost falls to $4.23 per 1,000 subscribers.' },
      { subsLabel: '100,000', planName: 'Scale', monthlyUsd: '$439', annualMonthlyUsd: '$378', annualTotalUsd: '$4,536', sendLimit: 'Unlimited', notes: 'Lowest mainstream unlimited-send rate at 100k ($3.78/1k).' },
      { subsLabel: '250,000', planName: 'Enterprise (Est.)', monthlyUsd: '$999', annualMonthlyUsd: '$859', annualTotalUsd: '$10,308', sendLimit: 'Unlimited + Dedicated IP', notes: 'Custom Enterprise SLA above 100k includes dedicated IP & onboarding.' },
    ],
    overageForensics: {
      heading: 'Billing Trap & Overage Breakdown: beehiiv',
      formulaCode:
        'beehiiv Effective Annual Cost = Scale_Bracket(Active_Subs) × 0.86 × 12 + ($0 Paid Cut)\nMax Tier Uplift (if removing beehiiv branding / >3 publications): ~1.30 × Scale_Bracket\n\nExample at 10,000 subs w/ $4,000/mo Paid MRR:\n- beehiiv Scale Annual: $1,020/yr + $0 platform cut = $1,020/yr\n- beehiiv Max Annual:   ~$1,326/yr + $0 platform cut = $1,326/yr\n- Substack 10% Cut:     $0/yr + $4,800 platform cut  = $4,800/yr',
      bullets: [
        'No unsubscribed contact billing: unsubscribed and bounced profiles drop out of billable active subscriber counts automatically.',
        'Watch the Max upgrade trigger: Scale allows up to 3 team seats and keeps subtle beehiiv branding; removing branding or running 10 publications raises bills ~25%–35%.',
        'No send-volume overages: sending 30 daily editions to 50,000 subscribers (1.5M monthly emails) stays locked at $240/mo annual.',
      ],
    },
    workedScenario: {
      heading: 'Worked Economics: 25,000-Subscriber Daily Industry Brief on beehiiv Scale',
      paragraphs: [
        'A daily fintech newsletter sends 22 issues per month (550,000 emails/month) to 25,000 active readers and runs 400 paid memberships at $10/mo ($4,000/mo MRR) alongside 2 weekly Ad Network slots.',
        'beehiiv Scale annual costs $1,956/yr ($163/mo) with $0 paid subscription cut. Meanwhile, 8 monthly Ad Network placements at ~$2.00 CPC across ~100 clicks/issue generate ~$1,600/mo ($19,200/yr) in incremental revenue, turning the ESP from a $4,800/yr cost center on Klaviyo or $4,140/yr cost center on Mailchimp into a net profit engine.',
      ],
    },
    whoShouldSkip: [
      'Skip beehiiv if you run a Shopify or WooCommerce retail store needing SKU cart-abandonment flows (choose Klaviyo).',
      'Skip beehiiv if you sell multi-product online courses with deep link-click tagging and conditional webinar funnels (choose Kit Creator).',
      'Skip beehiiv Scale below 2,500 subscribers if you want cheap automations without monetization yet: MailerLite Growing Business ($14/mo annual) saves $336/yr at 1,000 subscribers.',
    ],
    alternatives: [
      { slug: 'mailerlite', name: 'MailerLite', whyCheaper: 'Costs $14–$134/mo annual from 1k to 25k subscribers with unlimited sends and cheaper starter automations.', compareSlug: 'mailerlite-vs-kit' },
      { slug: 'ghost', name: 'Ghost(Pro)', whyCheaper: 'Costs $25/mo annual at 1k (vs $42 Scale) with full open-source CMS and custom theme ownership.', compareSlug: 'beehiiv-vs-ghost' },
      { slug: 'kit', name: 'Kit (ConvertKit)', whyCheaper: 'Free Newsletter plan covers up to 10,000 subscribers (4x beehiiv Launch) with deeper visual funnel triggers.', compareSlug: 'beehiiv-vs-kit' },
    ],
    relatedTiers: [
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
      { slug: '50000-subscribers', label: '50,000 Subscribers Cost Table' },
      { slug: '100000-subscribers', label: '100,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'substack-10-percent-fee-break-even', label: 'Substack 10% Break-Even Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Safe ESP Migration Checklist' },
    ],
    faqs: [
      { q: 'Does beehiiv charge a percentage of paid newsletter subscriptions?', a: 'No. beehiiv takes 0% platform fee on paid subscriptions on Scale, Max, and Enterprise plans. You pay only standard Stripe payment processing (2.9% + $0.30 per charge).' },
      { q: 'Does beehiiv bill for unsubscribed contacts like Mailchimp?', a: 'No. beehiiv bills strictly on active subscribers. Unsubscribed addresses, hard bounces, and suppressed profiles do not count toward your tier limit.' },
      { q: 'What happens if my list crosses 100,000 subscribers on beehiiv?', a: 'Self-serve Scale covers up to 100,000 subscribers ($378/mo annual). Beyond 100,000 active readers, accounts move to custom Enterprise pricing (~$859/mo annual at 250k) with a dedicated sending IP.' },
      { q: 'Is beehiiv Scale worth it at 5,000 subscribers?', a: 'Yes if you monetize via paid tiers or sponsorships: at $59/mo annual ($708/yr), beehiiv undercuts Kit Creator ($792/yr) and saves $1,692/yr versus Substack at 250 paid readers.' },
    ],
  },
  {
    slug: 'kit',
    name: 'Kit (ConvertKit)',
    shortName: 'Kit',
    category: 'Creator Automation & Commerce ESP',
    billingUnit: 'Deduplicated Active Subscribers',
    freeTierCeiling: '10,000 subscribers (Newsletter plan, 1 automation)',
    annualDiscountLabel: '17% off annual billing',
    paidSubCut: '3.5% + $0.30 via Kit Commerce (+0.6% above Stripe)',
    trapSeverity: 'Low',
    title: 'Kit (ConvertKit) Pricing (2026): 500–250k Tier Breakdown',
    description:
      '2026 Kit (ConvertKit) pricing from 500 to 250k subs. Free to 10k, Creator $24–$564/mo annual (17% off), Creator Pro uplift, and 3.5% Commerce fees.',
    headline: 'Kit (ConvertKit) Pricing (2026): Every Tier From 500 to 250,000 Subscribers',
    firstThreeLinesProof:
      'Verified against 2026 Kit rate cards from 500 to 250,000 active subscribers: Kit Newsletter stays $0/mo up to 10,000 subscribers (1 basic visual automation), while Kit Creator annual (17% off) runs $24/mo at 1k, $99/mo at 10k ($1,188/yr), $315/mo at 50k, and $564/mo at 100k with unlimited sends and zero duplicate-tag billing. Watch two uplifts: Creator Pro adds ~40%, and Kit Commerce takes 3.5% + $0.30 per digital sale.',
    uniqueIntro:
      'Rebranded from ConvertKit to Kit, this platform remains the benchmark for solo educators, authors, podcasters, and multi-product digital creators. Its single-database tag architecture guarantees you never pay twice for a subscriber across multiple lead magnets or courses, and its 10,000-subscriber free Newsletter tier is the largest free active-list ceiling outside Substack. However, once you pass 25,000 subscribers, Kit Creator prices rise 20%–49% above beehiiv Scale, and gating deliverability analytics behind Creator Pro adds $468 to $2,196/yr.',
    freeTierDetails: [
      'Newsletter plan ($0/mo) supports up to 10,000 active subscribers with unlimited broadcasts, landing pages, and opt-in forms.',
      'Strict free limits: capped at 1 visual automation, 1 email sequence, no third-party Zapier/webhook integrations, and requires enabling Kit Recommendations.',
      'Upgrading to Creator ($24/mo annual at 1k, $99/mo annual at 10k) unlocks unlimited sequences, branching automations, and API integrations.',
    ],
    tiers: [
      { subsLabel: '500', planName: 'Newsletter / Creator', monthlyUsd: '$0 / $29', annualMonthlyUsd: '$0 / $24', annualTotalUsd: '$0 / $288', sendLimit: 'Unlimited', notes: 'Free to 10k (1 sequence); Creator unlocks unlimited flows.' },
      { subsLabel: '1,000', planName: 'Creator', monthlyUsd: '$29', annualMonthlyUsd: '$24', annualTotalUsd: '$288', sendLimit: 'Unlimited', notes: 'Creator Pro adds ~40% for deliverability reports & referrals.' },
      { subsLabel: '3,000', planName: 'Creator', monthlyUsd: '$49', annualMonthlyUsd: '$41', annualTotalUsd: '$492', sendLimit: 'Unlimited', notes: 'Clean step between 1k and 5k avoids steep jumps.' },
      { subsLabel: '5,000', planName: 'Creator', monthlyUsd: '$79', annualMonthlyUsd: '$66', annualTotalUsd: '$792', sendLimit: 'Unlimited', notes: 'Saves $828/yr vs bloated Mailchimp Standard ($135/mo).' },
      { subsLabel: '10,000', planName: 'Creator', monthlyUsd: '$119', annualMonthlyUsd: '$99', annualTotalUsd: '$1,188', sendLimit: 'Unlimited', notes: 'Free ceiling ends at 10,000; saves $1,392/yr vs Mailchimp.' },
      { subsLabel: '25,000', planName: 'Creator', monthlyUsd: '$199', annualMonthlyUsd: '$165', annualTotalUsd: '$1,980', sendLimit: 'Unlimited', notes: 'Near tie with beehiiv Scale ($163/mo annual).' },
      { subsLabel: '50,000', planName: 'Creator', monthlyUsd: '$379', annualMonthlyUsd: '$315', annualTotalUsd: '$3,780', sendLimit: 'Unlimited', notes: '$900/yr pricier than beehiiv Scale ($2,880/yr).' },
      { subsLabel: '75,000', planName: 'Creator', monthlyUsd: '$499', annualMonthlyUsd: '$414', annualTotalUsd: '$4,968', sendLimit: 'Unlimited', notes: 'Creator Pro rises ~40% above Creator base rates.' },
      { subsLabel: '100,000', planName: 'Creator', monthlyUsd: '$679', annualMonthlyUsd: '$564', annualTotalUsd: '$6,768', sendLimit: 'Unlimited', notes: '$2,232/yr pricier than beehiiv Scale ($4,536/yr).' },
      { subsLabel: '250,000', planName: 'Creator', monthlyUsd: '$1,599', annualMonthlyUsd: '$1,327', annualTotalUsd: '$15,924', sendLimit: 'Unlimited', notes: 'Enterprise custom volume pricing available above 250k.' },
    ],
    overageForensics: {
      heading: 'Billing Trap & Overage Breakdown: Kit (ConvertKit)',
      formulaCode:
        'Kit True Cost = Creator_Annual(Active_Subs) + Pro_Uplift(~40%) + Commerce_Margin(0.6%)\n\nWorked Example at 25,000 Subscribers + $5,000/mo Paid Subscriptions:\n- Kit Creator Annual (17% off): $1,980/yr\n- Creator Pro Upgrade:          +$792/yr (needed for deliverability dashboard & Sponsor Net)\n- Kit Commerce 0.6% Margin:     +$360/yr (above raw Stripe 2.9% + $0.30)\n- Effective Total:              $3,132/yr vs beehiiv Scale $1,956/yr (+$1,176/yr)',
      bullets: [
        'Zero unsubscribed billing and zero duplicate-list billing: Kit’s core subscriber ledger is clean and fair.',
        'Watch the Creator Pro paywall: deliverability reporting, subscriber engagement scoring, and Sponsor Network add ~40% above Creator.',
        'Watch Kit Commerce fees: selling paid newsletters via Kit Commerce charges 3.5% + $0.30 total (+0.6% above raw Stripe), whereas beehiiv and Ghost charge 0% above Stripe.',
      ],
    },
    workedScenario: {
      heading: 'Worked Creator Launch Case: 10,000-Subscriber Course & Newsletter Business',
      paragraphs: [
        'A solo developer educator runs 4 free lead magnets feeding a 10,000-subscriber list and launches a $199 coding course twice per year ($45,000/yr gross sales).',
        'On Kit Creator annual, the base email engine costs $1,188/yr ($99/mo) with unlimited behavior-triggered visual funnels, tag exclusions for past buyers, and zero duplicate charges across the 4 lead magnets. By processing course checkout through Stripe or ThriveCart instead of Kit Commerce, the creator avoids Kit’s extra 0.6% transaction fee ($270/yr saved) while still firing automatic buyer tags via webhook.',
      ],
    },
    whoShouldSkip: [
      'Skip Kit if you run a pure media or sponsorship newsletter above 25,000 subscribers: beehiiv Scale is $900 to $2,232/yr cheaper and includes native Ad Network revenue.',
      'Skip Kit if you only send weekly newsletters with a basic welcome series below 25,000 subscribers: MailerLite Growing Business saves 19%–47% ($372–$552/yr).',
      'Skip Kit if you run a multi-SKU Shopify e-commerce catalog needing dynamic product-grid recommendations and browse abandonment (use Klaviyo).',
    ],
    alternatives: [
      { slug: 'mailerlite', name: 'MailerLite', whyCheaper: '47% cheaper than Kit Creator at 5k–10k subscribers ($35–$53/mo annual) with unlimited sends.', compareSlug: 'mailerlite-vs-kit' },
      { slug: 'beehiiv', name: 'beehiiv', whyCheaper: 'Cheaper from 5k to 100k subscribers ($59–$378/mo annual) with 0% paid subscription fee and native Ad Network.', compareSlug: 'beehiiv-vs-kit' },
      { slug: 'substack', name: 'Substack', whyCheaper: 'Free below $1,055/mo paid MRR at 10k, though Kit wins decisively above that MRR threshold.', compareSlug: 'kit-vs-substack' },
    ],
    relatedTiers: [
      { slug: '1000-subscribers', label: '1,000 Subscribers Cost Table' },
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
      { slug: '50000-subscribers', label: '50,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'mailchimp-unsubscribed-contact-trap', label: 'Why Kit Beats Mailchimp’s Bloat Model' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Migrating Off Mailchimp to Kit Safely' },
    ],
    faqs: [
      { q: 'Is Kit really free up to 10,000 subscribers in 2026?', a: 'Yes. The Kit Newsletter plan is $0/mo up to 10,000 active subscribers with unlimited broadcasts, though it restricts you to 1 visual automation, 1 email sequence, and requires enabling Kit Recommendations.' },
      { q: 'Does Kit charge for unsubscribed contacts?', a: 'No. Unsubscribed contacts are excluded from your billable subscriber count immediately, and tagging the same person across 10 forms never double-bills.' },
      { q: 'What is the difference between Kit Creator and Creator Pro?', a: 'Creator Pro costs ~40% more than Creator and adds deliverability reporting, subscriber engagement scoring, Facebook Custom Audiences, and Sponsor Network access.' },
      { q: 'Can I avoid Kit Commerce’s 3.5% fee?', a: 'Yes. Connect external Stripe checkout, Gumroad, Lemon Squeezy, or ThriveCart via webhook so Kit handles tag-based fulfillment without charging the extra 0.6% Kit Commerce margin.' },
    ],
  },
  {
    slug: 'mailchimp',
    name: 'Mailchimp',
    shortName: 'Mailchimp',
    category: 'Legacy SMB Marketing Suite',
    billingUnit: 'Total Contacts (Includes Unsubscribed & Duplicates)',
    freeTierCeiling: '500 contacts / 1,000 monthly sends (500/day)',
    annualDiscountLabel: '0% standard annual discount',
    paidSubCut: 'External processor required',
    trapSeverity: 'Severe',
    title: 'Mailchimp Pricing (2026): 500–250k Tiers & Contact Bloat',
    description:
      '2026 Mailchimp pricing from 500 to 250k contacts. Exposes 18% unsubscribed billing, duplicate audiences, 12x send caps, and the $1,190 130k cliff.',
    headline: 'Mailchimp Pricing (2026): Every Tier From 500 to 250,000 Contacts',
    firstThreeLinesProof:
      'Verified across 2026 Mailchimp Standard and Premium brackets from 500 to 250,000 contacts: Mailchimp’s sticker price hides an average 18% unsubscribed-contact overhang, duplicate billing across separate Audiences, 0% standard annual discount, and a 12x monthly send cap. At 10,000 active subscribers, 11,800 billable contacts bump Standard from $135/mo to $215/mo ($2,580/yr); at 100,000 active subscribers, 118,000 contacts hit the 130k bracket at $1,190/mo ($14,280/yr).',
    uniqueIntro:
      'Mailchimp remains the most recognizable name in email marketing, and its 2026 rate card banks on brand inertia. While modern ESPs bill active deduplicated subscribers or raw send volume, Mailchimp still bills total stored contacts across every unarchived unsubscribed address, transactional non-subscribed record, and duplicate contact living in multiple Audiences. Combined with overage add-on blocks when you cross a ceiling mid-cycle and a hard 100,000-contact wall on Standard, Mailchimp consistently lands as the highest-cost general-purpose ESP in our 2026 data.',
    freeTierDetails: [
      'Free plan sits at just 500 contacts, 1,000 monthly email sends, and a 500/day send cap, making it unusable for any active weekly newsletter above 250 readers.',
      'Free plan removes multi-step Customer Journeys, email scheduling, custom HTML templates, and support after the first 30 days.',
      'Standard ($20–$800/mo up to 100k) is required for real branching Customer Journeys and 12x monthly send allowances.',
    ],
    tiers: [
      { subsLabel: '500', planName: 'Standard', monthlyUsd: '$20', annualMonthlyUsd: '$20', annualTotalUsd: '$240', sendLimit: '6,000/mo (12x)', notes: '0% standard annual discount.' },
      { subsLabel: '1,500', planName: 'Standard', monthlyUsd: '$45', annualMonthlyUsd: '$45', annualTotalUsd: '$540', sendLimit: '18,000/mo (12x)', notes: '1,000 active + 18% bloat (1,180) lands right here ($45/mo).' },
      { subsLabel: '2,500', planName: 'Standard', monthlyUsd: '$60', annualMonthlyUsd: '$60', annualTotalUsd: '$720', sendLimit: '30,000/mo (12x)', notes: '2.6x cost of MailerLite ($23/mo annual).' },
      { subsLabel: '5,000', planName: 'Standard', monthlyUsd: '$100', annualMonthlyUsd: '$100', annualTotalUsd: '$1,200', sendLimit: '60,000/mo (12x)', notes: 'Real 5k active + 18% bloat (5,900) jumps to 10k tier ($135/mo).' },
      { subsLabel: '10,000', planName: 'Standard', monthlyUsd: '$135', annualMonthlyUsd: '$135', annualTotalUsd: '$1,620', sendLimit: '120,000/mo (12x)', notes: 'Real 10k active + 18% bloat (11,800) jumps to 15k tier ($215/mo).' },
      { subsLabel: '25,000', planName: 'Standard', monthlyUsd: '$310', annualMonthlyUsd: '$310', annualTotalUsd: '$3,720', sendLimit: '300,000/mo (12x)', notes: 'Real 25k active + 18% bloat (29,500) jumps to 30k tier ($345/mo).' },
      { subsLabel: '50,000', planName: 'Standard', monthlyUsd: '$450', annualMonthlyUsd: '$450', annualTotalUsd: '$5,400', sendLimit: '600,000/mo (12x)', notes: 'Real 50k active + 18% bloat (59,000) skips to 75k tier ($685/mo).' },
      { subsLabel: '75,000', planName: 'Standard', monthlyUsd: '$685', annualMonthlyUsd: '$685', annualTotalUsd: '$8,220', sendLimit: '900,000/mo (12x)', notes: 'Huge +$235/mo jump above 50,000 contacts.' },
      { subsLabel: '100,000', planName: 'Standard (Cap)', monthlyUsd: '$800', annualMonthlyUsd: '$800', annualTotalUsd: '$9,600', sendLimit: '1,200,000/mo (12x)', notes: 'Hard cap on Standard; 100k active + 18% bloat forces 130k tier ($1,190/mo).' },
      { subsLabel: '250,000', planName: 'Premium', monthlyUsd: '$2,250', annualMonthlyUsd: '$2,250', annualTotalUsd: '$27,000', sendLimit: '3,750,000/mo (15x)', notes: 'Over 2.6x beehiiv Enterprise annual ($859/mo).' },
    ],
    overageForensics: {
      heading: 'Billing Trap & Overage Breakdown: Mailchimp',
      formulaCode:
        'Mailchimp_Billable = Active_Subs + Unsubscribed_Contacts + Non_Subscribed_Records + Cross_Audience_Duplicates\n\n4 Compounding Traps:\n1. Unsubscribed Bloat (+18% avg): 10k active -> 11.8k billable -> $135 jumps to $215/mo (+$960/yr)\n2. Multi-Audience Double Billing: Same email in 2 lists = 2 billable contacts\n3. Overage Add-on Blocks: Crossing limit mid-month triggers $10–$60/block overages automatically\n4. 100k Standard Wall: 100,001 contacts forces 130k Premium tier ($1,190/mo = +$4,680/yr bloat)',
      bullets: [
        'Archiving unsubscribed contacts before your billing date stops Mailchimp from billing them, yet Mailchimp never archives unsubscribes automatically.',
        'Never create multiple Audiences inside Mailchimp: consolidate everything into 1 Audience with Tags/Groups to eliminate duplicate contact rent.',
        'Watch the 12x send ceiling on Standard: a 10,000-contact list sending 15 emails/month (150k sends) incurs send overage blocks on top of contact fees.',
      ],
    },
    workedScenario: {
      heading: 'Worked Rescue Case: Cutting a 50,000-Subscriber Mailchimp Bill by $5,340/yr',
      paragraphs: [
        'A SaaS content team discovered its Mailchimp Standard invoice climbed to $685/mo ($8,220/yr) despite emailing only 49,200 active subscribers. Reviewing the Audience dashboard exposed 9,800 unsubscribed contacts and 2,400 duplicated contacts across a legacy Webinar Audience, totaling 61,400 billable rows inside the 75,000 bracket.',
        'Phase 1 (20 minutes): archiving unsubscribes and merging the Webinar Audience dropped Mailchimp back to $450/mo (-$2,820/yr). Phase 2 (14-day migration): moving the clean 49,200 active subscribers to beehiiv Scale annual ($240/mo = $2,880/yr) saved another $2,520/yr, cutting total annual spend from $8,220 to $2,880 (-65.0%).',
      ],
    },
    whoShouldSkip: [
      'Skip Mailchimp for newsletters, creator businesses, and content marketing: beehiiv, MailerLite, Kit, and Brevo cost 54% to 80% less with zero unsubscribed-contact tax.',
      'Skip Mailchimp for growing Shopify/WooCommerce stores: Klaviyo costs less up to 10,000 contacts and generates materially higher flow revenue.',
      'Skip Mailchimp if your list sits near 5k, 10k, 50k, or 100k contacts: unsubscribed bloat triggers immediate +35% to +59% bracket cliffs.',
    ],
    alternatives: [
      { slug: 'mailerlite', name: 'MailerLite', whyCheaper: 'Unlimited sends and active-only billing save $1,944/yr at 10k subscribers ($53 vs $215/mo).', compareSlug: 'mailchimp-vs-mailerlite' },
      { slug: 'brevo', name: 'Brevo', whyCheaper: 'Unlimited contact storage cuts weekly-sender bills by 75%–82% ($44–$170/mo at 10k–50k).', compareSlug: 'brevo-vs-mailchimp' },
      { slug: 'kit', name: 'Kit (ConvertKit)', whyCheaper: 'Deduplicated tag ledger saves $1,392 to $7,512/yr with stronger visual automations.', compareSlug: 'mailchimp-vs-kit' },
    ],
    relatedTiers: [
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
      { slug: '50000-subscribers', label: '50,000 Subscribers Cost Table' },
      { slug: '100000-subscribers', label: '100,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'mailchimp-unsubscribed-contact-trap', label: 'Mailchimp Unsubscribed Bloat Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Zero-Drop Mailchimp Migration Guide' },
    ],
    faqs: [
      { q: 'Does Mailchimp still charge for unsubscribed contacts in 2026?', a: 'Yes. Unsubscribed and non-subscribed contacts remain counted in your billable audience total until you explicitly select and Archive them before your billing renewal date.' },
      { q: 'How do I check how much Mailchimp bloat I am paying for right now?', a: 'Open Audience -> All Contacts, filter by Email Marketing Status = Unsubscribed and Non-Subscribed, and compare that sum to your current tier ceiling. If archiving them drops you below 5k, 10k, 15k, 25k, 50k, or 100k, downgrade immediately.' },
      { q: 'Does Mailchimp offer an annual billing discount?', a: 'No standard self-serve annual discount exists on Essentials or Standard plans in 2026 (unlike beehiiv, MailerLite, Brevo, Kit, and Ghost, which offer 10%–20% off annual prepay).' },
      { q: 'Will migrating off Mailchimp hurt my open rates?', a: 'Not if you authenticate SPF/DKIM/DMARC on your new ESP and warm your sending domain over 14 days by sending first to your 30-day engaged openers before mailing 90-day readers.' },
    ],
  },
  {
    slug: 'klaviyo',
    name: 'Klaviyo',
    shortName: 'Klaviyo',
    category: 'E-Commerce CDP & Marketing Automation',
    billingUnit: 'Active Profiles (Auto-Upgrade Enforced)',
    freeTierCeiling: '250 active profiles / 500 monthly emails',
    annualDiscountLabel: '0% standard SMB annual discount',
    paidSubCut: 'Native Shopify / WooCommerce sync',
    trapSeverity: 'High',
    title: 'Klaviyo Pricing (2026): 500–250k Profiles & Auto-Upgrade',
    description:
      '2026 Klaviyo pricing (500–250k profiles). Exposes auto-upgrades, 10x send caps, unpruned Shopify sync bloat, and monthly suppression math.',
    headline: 'Klaviyo Pricing (2026): Every Tier From 500 to 250,000 Active Profiles',
    firstThreeLinesProof:
      'Verified across 2026 Klaviyo Email tiers from 500 to 250,000 active profiles: pricing climbs sharply from $30/mo at 1k and $150/mo at 10k to $400/mo at 25k, $720/mo at 50k, $1,420/mo at 100k ($17,040/yr), and $2,900/mo at 250k with 0% SMB annual discount and a rigid 10x monthly email send cap. Klaviyo enforces automatic tier upgrades whenever unpruned store profiles cross your bracket ceiling.',
    uniqueIntro:
      'Klaviyo is the leading revenue engine for scaling Shopify, Shopify Plus, and WooCommerce brands, and simultaneously one of the costliest mistakes a non-e-commerce newsletter can buy. Because Klaviyo bills on Active Profiles rather than opted-in email subscribers, every one-time guest buyer synced from Shopify who never checked the marketing consent box still consumes a paid profile slot until you actively suppress them. Pairing automatic profile upgrades with a 10x monthly send ceiling means stores without monthly suppression hygiene routinely overpay Klaviyo by 25% to 45%.',
    freeTierDetails: [
      'Free plan caps at 250 active profiles and 500 monthly email sends (plus 150 free SMS credits), suitable strictly for pre-launch flow testing.',
      'All core e-commerce features (predictive LTV, Shopify real-time event triggers, flow splits, A/B tests) activate immediately on the $20/mo entry Email tier.',
      'Adding Email + SMS bundles SMS credits on top of base profile pricing, commonly adding $150 to $1,500+/mo during Q4 promotional peaks.',
    ],
    tiers: [
      { subsLabel: '500', planName: 'Email', monthlyUsd: '$20', annualMonthlyUsd: '$20', annualTotalUsd: '$240', sendLimit: '5,000/mo (10x)', notes: 'Full e-comm flow suite included; 0% annual discount.' },
      { subsLabel: '1,000', planName: 'Email', monthlyUsd: '$30', annualMonthlyUsd: '$30', annualTotalUsd: '$360', sendLimit: '10,000/mo (10x)', notes: 'Cheaper than bloated Mailchimp ($45/mo).' },
      { subsLabel: '2,500', planName: 'Email', monthlyUsd: '$60', annualMonthlyUsd: '$60', annualTotalUsd: '$720', sendLimit: '25,000/mo (10x)', notes: 'Ties Mailchimp sticker ($60) with far superior Shopify sync.' },
      { subsLabel: '5,000', planName: 'Email', monthlyUsd: '$100', annualMonthlyUsd: '$100', annualTotalUsd: '$1,200', sendLimit: '50,000/mo (10x)', notes: '2.85x cost of MailerLite ($35/mo annual).' },
      { subsLabel: '10,000', planName: 'Email', monthlyUsd: '$150', annualMonthlyUsd: '$150', annualTotalUsd: '$1,800', sendLimit: '100,000/mo (10x)', notes: 'Next jump at 15,000 profiles spikes +80% to $270/mo.' },
      { subsLabel: '25,000', planName: 'Email', monthlyUsd: '$400', annualMonthlyUsd: '$400', annualTotalUsd: '$4,800', sendLimit: '250,000/mo (10x)', notes: 'Crossover above bloated Mailchimp ($345/mo).' },
      { subsLabel: '50,000', planName: 'Email', monthlyUsd: '$720', annualMonthlyUsd: '$720', annualTotalUsd: '$8,640', sendLimit: '500,000/mo (10x)', notes: '3.0x cost of beehiiv Scale ($240/mo annual).' },
      { subsLabel: '75,000', planName: 'Email', monthlyUsd: '$1,050', annualMonthlyUsd: '$1,050', annualTotalUsd: '$12,600', sendLimit: '750,000/mo (10x)', notes: 'Mandatory 30-day profile suppression saves $2k–$4k/yr here.' },
      { subsLabel: '100,000', planName: 'Email', monthlyUsd: '$1,420', annualMonthlyUsd: '$1,420', annualTotalUsd: '$17,040', sendLimit: '1,000,000/mo (10x)', notes: 'Highest fixed SaaS rate across all 8 platforms.' },
      { subsLabel: '250,000', planName: 'Enterprise', monthlyUsd: '$2,900', annualMonthlyUsd: '$2,900', annualTotalUsd: '$34,800', sendLimit: '2,500,000/mo (10x)', notes: 'Custom sales contract options above 250k active profiles.' },
    ],
    overageForensics: {
      heading: 'Billing Trap & Overage Breakdown: Klaviyo',
      formulaCode:
        'Klaviyo_Billable = Opted_In_Subs + Unopted_Shopify_Checkout_Profiles + Dormant_Non_Openers\n(ONLY explicitly Suppressed profiles are excluded from Active Profile billing!)\n\n2026 Auto-Upgrade Impact Example (Shopify Store):\n- Opted-in engaged subscribers: 16,000\n- Unopted past guest buyers & 365-day ghosts synced from Shopify: +9,500\n- Total Active Profiles = 25,500 -> Auto-upgraded to 30k tier ($500/mo = $6,000/yr)\n- After Monthly Suppression Flow: 16,000 active -> 20k tier ($375/mo) or 15k ($270/mo)\n- Immediate Savings Without Leaving Klaviyo: $1,500 to $2,760/yr',
      bullets: [
        'Auto-upgrade policy: crossing your profile limit triggers an automatic billing tier increase. You must manually downgrade after running bulk suppression.',
        '10x send cap trap: sending 14 promotional campaigns during November BFCM on a 25k tier exceeds 250,000 emails, forcing a send-volume tier upgrade.',
        'Never delete profiles when cleaning Klaviyo (deleting wipes order history); always Suppress them so historical revenue data stays intact at $0/mo.',
      ],
    },
    workedScenario: {
      heading: 'Worked E-Commerce ROI Gate: When $720/mo on Klaviyo Pays for Itself',
      paragraphs: [
        'A Shopify apparel brand with 50,000 active profiles pays $720/mo ($8,640/yr) on Klaviyo Email. Automated Abandoned Cart, Browse Abandonment, Post-Purchase Upsell, and 60-Day Winback flows directly generate $29,400/mo in attributed store revenue (32% of total store sales), a 40.8x direct return on software spend.',
        'Conversely, a B2B SaaS newsletter with 50,000 subscribers and no Shopify catalog pays the exact same $8,640/yr on Klaviyo with zero e-commerce flow attribution, burning $5,760/yr compared to beehiiv Scale ($2,880/yr) and hitting a 500k monthly send wall.',
      ],
    },
    whoShouldSkip: [
      'Skip Klaviyo completely if you are a newsletter publisher, blogger, SaaS team, or B2B agency without an e-commerce store: you pay 3x–5x market rates for zero usable e-commerce triggers.',
      'Skip Klaviyo if your Shopify store generates under $10,000/mo: start on MailerLite or Brevo until abandoned-cart revenue justifies $150–$400/mo.',
      'Skip Klaviyo if you send 12+ full-list broadcasts every month: the 10x send ceiling punishes daily editorial calendars.',
    ],
    alternatives: [
      { slug: 'mailerlite', name: 'MailerLite', whyCheaper: 'Saves $1,164/yr at 10k and $5,520/yr at 50k with unlimited sends and lightweight Shopify sync.', compareSlug: 'mailchimp-vs-mailerlite' },
      { slug: 'beehiiv', name: 'beehiiv', whyCheaper: '73% cheaper than Klaviyo at 100k subscribers ($378 vs $1,420/mo) with unlimited sends.', compareSlug: 'beehiiv-vs-kit' },
      { slug: 'mailchimp', name: 'Mailchimp', whyCheaper: 'Cheaper on raw bill above 25k contacts ($345 vs $400 at 25k), though weaker on Shopify flows.', compareSlug: 'mailchimp-vs-klaviyo' },
    ],
    relatedTiers: [
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
      { slug: '25000-subscribers', label: '25,000 Subscribers Cost Table' },
      { slug: '100000-subscribers', label: '100,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'klaviyo-active-profile-pricing-audit', label: 'Klaviyo Active Profile Suppression Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'ESP Domain Warmup Checklist' },
    ],
    faqs: [
      { q: 'Why did my Klaviyo bill jump automatically without emailing new people?', a: 'Klaviyo bills on total Active Profiles, not emailed recipients, and enforces automatic tier upgrades in 2026. New Shopify guest checkouts or pop-up leads push you over your tier ceiling unless you run scheduled suppression flows.' },
      { q: 'Should I delete or suppress unengaged profiles in Klaviyo?', a: 'Always Suppress, never Delete. Suppressed profiles cost $0/mo, cannot be emailed accidentally, and retain full historical order and LTV analytics inside Klaviyo.' },
      { q: 'Does Klaviyo give an annual discount?', a: 'Not on standard self-serve SMB tiers. Custom enterprise contracts above 150,000–250,000 profiles may negotiate volume concessions directly with Klaviyo sales.' },
      { q: 'What is Klaviyo’s monthly email send limit?', a: 'Klaviyo caps Email plans at 10x your active profile tier per month (100,000 emails/mo on the 10k tier; 500,000 emails/mo on the 50k tier).' },
    ],
  },
  {
    slug: 'mailerlite',
    name: 'MailerLite',
    shortName: 'MailerLite',
    category: 'Value Active-Subscriber ESP',
    billingUnit: 'Active Subscribers (Unlimited Sends)',
    freeTierCeiling: '1,000 subscribers / 12,000 monthly emails',
    annualDiscountLabel: '10% off annual billing',
    paidSubCut: '0% (Direct Stripe integration)',
    trapSeverity: 'Low',
    title: 'MailerLite Pricing (2026): 500–250k Tiers & Free Limit',
    description:
      '2026 MailerLite pricing (500–250k subs). Free up to 1,000 subs, Growing Business $9–$494/mo annual (10% off), unlimited sends, and Advanced uplift.',
    headline: 'MailerLite Pricing (2026): Every Tier From 500 to 250,000 Subscribers',
    firstThreeLinesProof:
      'Verified across 2026 MailerLite Growing Business and Advanced tiers from 500 to 250,000 active subscribers: Free covers up to 1,000 subscribers (12,000 emails/mo), while Growing Business annual (10% off) costs $14/mo at 1k, $35/mo at 5k, $53/mo at 10k ($636/yr), and $134/mo at 25k with unlimited monthly sends and zero billing on unsubscribed contacts. Watch one caveat: custom HTML templates and multi-trigger automations require Advanced (+35%–50%).',
    uniqueIntro:
      'MailerLite is the cleanest all-around value ESP between 1,000 and 25,000 subscribers in 2026. It avoids Mailchimp’s unsubscribed-contact trap, avoids Brevo’s daily send-volume trap, and undercuts Kit Creator by 19% to 47% on starter and mid-size tiers while delivering strict anti-spam approval that preserves inbox reputation. Only at 50,000+ subscribers does beehiiv Scale overtake MailerLite on unlimited-send pricing.',
    freeTierDetails: [
      'Free plan supports up to 1,000 active subscribers and 12,000 monthly emails for 1 user.',
      'Free plan excludes unlimited monthly sends, pre-built newsletter templates, dynamic content blocks, and live chat support.',
      'Every new account undergoes a manual anti-spam verification review before sending: strict on day one, beneficial for shared-IP deliverability.',
    ],
    tiers: [
      { subsLabel: '500', planName: 'Free / Growing Biz', monthlyUsd: '$0 / $10', annualMonthlyUsd: '$0 / $9', annualTotalUsd: '$0 / $108', sendLimit: '12k / Unlimited', notes: 'Growing Business unlocks unlimited sends and templates.' },
      { subsLabel: '1,000', planName: 'Free / Growing Biz', monthlyUsd: '$0 / $15', annualMonthlyUsd: '$0 / $14', annualTotalUsd: '$0 / $168', sendLimit: '12k / Unlimited', notes: 'Free tier ceiling ends at 1,000 active subscribers.' },
      { subsLabel: '2,500', planName: 'Growing Business', monthlyUsd: '$25', annualMonthlyUsd: '$23', annualTotalUsd: '$276', sendLimit: 'Unlimited', notes: 'Nearly half the price of beehiiv Scale ($42/mo annual).' },
      { subsLabel: '5,000', planName: 'Growing Business', monthlyUsd: '$39', annualMonthlyUsd: '$35', annualTotalUsd: '$420', sendLimit: 'Unlimited', notes: 'Lowest unlimited-send price at 5k subscribers.' },
      { subsLabel: '10,000', planName: 'Growing Business', monthlyUsd: '$59', annualMonthlyUsd: '$53', annualTotalUsd: '$636', sendLimit: 'Unlimited', notes: 'Saves $552/yr vs Kit ($1,188) and $1,944/yr vs Mailchimp ($2,580).' },
      { subsLabel: '25,000', planName: 'Growing Business', monthlyUsd: '$149', annualMonthlyUsd: '$134', annualTotalUsd: '$1,608', sendLimit: 'Unlimited', notes: 'Advanced tier adds 35%–50% for multi-trigger flows.' },
      { subsLabel: '50,000', planName: 'Growing Business', monthlyUsd: '$289', annualMonthlyUsd: '$260', annualTotalUsd: '$3,120', sendLimit: 'Unlimited', notes: 'beehiiv Scale ($240/mo annual) overtakes MailerLite here.' },
      { subsLabel: '75,000', planName: 'Growing Business', monthlyUsd: '$429', annualMonthlyUsd: '$386', annualTotalUsd: '$4,632', sendLimit: 'Unlimited', notes: 'Linear ~$5.15/1k scaling.' },
      { subsLabel: '100,000', planName: 'Growing Business', monthlyUsd: '$549', annualMonthlyUsd: '$494', annualTotalUsd: '$5,928', sendLimit: 'Unlimited', notes: 'Saves $8,352/yr vs bloated Mailchimp 130k ($1,190/mo).' },
      { subsLabel: '250,000', planName: 'Growing Business', monthlyUsd: '$1,199', annualMonthlyUsd: '$1,079', annualTotalUsd: '$12,948', sendLimit: 'Unlimited', notes: 'Custom Enterprise SLA + dedicated IP optional above 100k.' },
    ],
    overageForensics: {
      heading: 'Billing Trap & Overage Breakdown: MailerLite',
      formulaCode:
        'MailerLite_Annual = Growing_Business(Active_Subs) × 0.90 × 12\nAdvanced_Uplift (if multiple automation triggers / custom HTML / live chat): +35% to +50%\n\nExample at 10,000 Active Subscribers:\n- Growing Business Annual: $53/mo × 12 = $636/yr (1 trigger per workflow)\n- Advanced Annual:         ~$80/mo × 12 = $960/yr (up to 3 triggers + custom HTML + 24/7 chat)\n- External Ad Ops Tool:    +$49/mo (+$588/yr) if running programmatic newsletter ads',
      bullets: [
        'Zero unsubscribed contact billing: unsubscribes, bounces, and junk complaints drop off your billable subscriber count automatically.',
        'Single-trigger automation limit on Growing Business: if one workflow needs to trigger from both a form signup and a tag update, you must upgrade to Advanced.',
        'No built-in newsletter ad network or cross-recommendation marketplace: pure media publishers wanting automated sponsorship fill earn more on beehiiv.',
      ],
    },
    workedScenario: {
      heading: 'Worked SMB Case: 10,000-Subscriber SaaS Onboarding & Weekly Digest',
      paragraphs: [
        'A bootstrapped SaaS tool sends 4 product newsletters per month plus a 6-email trial onboarding drip to 10,000 active users. Because onboarding triggers cleanly from one API group assignment, Growing Business annual ($636/yr, $53/mo) covers 100% of requirements with unlimited sends.',
        'Over 3 years, MailerLite costs $1,908 compared to $3,564 on Kit Creator and $7,740 on bloated Mailchimp Standard, freeing $5,832 in operating cash.',
      ],
    },
    whoShouldSkip: [
      'Skip MailerLite if you have 1,001 to 2,500 subscribers and want $0 software cost: beehiiv Launch (2,500 free) and Kit Newsletter (10,000 free) beat MailerLite’s 1,000-subscriber free cap.',
      'Skip MailerLite above 50,000 subscribers if you run a monetized newsletter: beehiiv Scale ($240–$378/mo annual) is cheaper and adds Ad Network income.',
      'Skip MailerLite if you send <=4 campaigns/month to 25,000+ contacts on a strict budget: Brevo ($80/mo at 25k) costs 40% less than MailerLite ($134/mo).',
    ],
    alternatives: [
      { slug: 'beehiiv', name: 'beehiiv', whyCheaper: 'Free to 2.5k and cheaper above 50k ($240 vs $260 at 50k; $378 vs $494 at 100k) with native Ad Network.', compareSlug: 'beehiiv-vs-kit' },
      { slug: 'brevo', name: 'Brevo', whyCheaper: '40% cheaper than MailerLite at 25k subscribers ($80 vs $134/mo) if you send <=4 emails/month.', compareSlug: 'brevo-vs-mailchimp' },
      { slug: 'kit', name: 'Kit (ConvertKit)', whyCheaper: 'Free up to 10,000 subscribers (vs MailerLite 1,000) with deeper multi-trigger creator sales funnels.', compareSlug: 'mailerlite-vs-kit' },
    ],
    relatedTiers: [
      { slug: '1000-subscribers', label: '1,000 Subscribers Cost Table' },
      { slug: '5000-subscribers', label: '5,000 Subscribers Cost Table' },
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Migrating From Mailchimp to MailerLite' },
      { slug: 'mailchimp-unsubscribed-contact-trap', label: 'Why Active-Only Billing Beats Mailchimp' },
    ],
    faqs: [
      { q: 'Does MailerLite limit monthly emails on paid plans?', a: 'No. Both Growing Business and Advanced plans include unlimited monthly email sends regardless of whether you email your list once a month or daily.' },
      { q: 'Does MailerLite charge for unsubscribed subscribers?', a: 'No. MailerLite counts only active subscribers toward your billing bracket; unsubscribed and bounced addresses cost $0.' },
      { q: 'When should I upgrade from Growing Business to MailerLite Advanced?', a: 'Upgrade only if you need multiple entry triggers inside a single automation, a custom raw HTML email editor, Facebook audience integration, or 24/7 live chat support.' },
      { q: 'Why did MailerLite reject my new account during signup?', a: 'MailerLite manually screens new domains to protect shared IP deliverability. Use a live domain website with an explicit privacy policy and real business email (never a free Gmail address) to pass approval cleanly.' },
    ],
  },
  {
    slug: 'brevo',
    name: 'Brevo (Sendinblue)',
    shortName: 'Brevo',
    category: 'Volume-Based Marketing + SMTP Platform',
    billingUnit: 'Monthly Email Volume (Unlimited Stored Contacts)',
    freeTierCeiling: 'Unlimited contacts / 300 emails per day (~9k/mo)',
    annualDiscountLabel: '10% off annual billing',
    paidSubCut: 'External checkout required',
    trapSeverity: 'Moderate',
    title: 'Brevo Pricing (2026): 500–250k Tiers & Volume Cadence',
    description:
      '2026 Brevo pricing (500–250k contacts). Unlimited contact storage cuts weekly-sender bills 75%–82%, but daily sends invert the math.',
    headline: 'Brevo Pricing (2026): Volume Tiers From 500 to 250,000 Contacts',
    firstThreeLinesProof:
      'Verified across 2026 Brevo Starter and Business email-volume tiers (4 weekly sends/month estimate): storing up to 100,000 contacts costs $0 while annual pricing (10% off) runs $8/mo at 1k subs, $26/mo at 5k, $44/mo at 10k ($528/yr), $80/mo at 25k, $170/mo at 50k, and $323/mo at 100k. Critical catch: sending daily (20x/mo) multiplies email consumption 5x, flipping Brevo from cheapest to pricier than beehiiv.',
    uniqueIntro:
      'Brevo breaks contact-rent pricing by charging exclusively for emails dispatched each month rather than rows sitting idle in your database. For businesses with large seasonal lists, event databases, SaaS user tables, or strict weekly and bi-weekly newsletters, Brevo cuts annual bills by 40% to 82% versus MailerLite and Mailchimp while folding transactional SMTP receipts into the same quota. The trade-off is cadence discipline: once you cross 8 to 10 full-list sends per month, volume billing flips sharply against you.',
    freeTierDetails: [
      'Free plan stores up to 100,000 contacts with a 300 emails/day cap (~9,000/month), transactional SMTP access, and Brevo footer branding.',
      'Starter ($9+/mo) removes the daily cap, but charges a +$12/mo add-on to remove Brevo branding and caps marketing automations at 2,000 contacts.',
      'Business ($18+/mo entry) removes branding automatically, adds A/B testing, send-time optimization, and removes the 2,000-contact automation ceiling.',
    ],
    tiers: [
      { subsLabel: '500 (2k sends)', planName: 'Free / Starter', monthlyUsd: '$0 / $9', annualMonthlyUsd: '$0 / $8', annualTotalUsd: '$0 / $96', sendLimit: '4x/mo est.', notes: '300/day free covers 500 subs if split across 2 days.' },
      { subsLabel: '1,000 (4k sends)', planName: 'Starter / Biz', monthlyUsd: '$9', annualMonthlyUsd: '$8', annualTotalUsd: '$96', sendLimit: '5,000/mo', notes: 'Add +$12/mo to remove Starter logo, or start Business at $18/mo.' },
      { subsLabel: '2,500 (10k sends)', planName: 'Starter / Biz', monthlyUsd: '$17', annualMonthlyUsd: '$15', annualTotalUsd: '$180', sendLimit: '10,000/mo', notes: 'Includes transactional SMTP in same quota.' },
      { subsLabel: '5,000 (20k sends)', planName: 'Starter / Biz', monthlyUsd: '$29', annualMonthlyUsd: '$26', annualTotalUsd: '$312', sendLimit: '20,000/mo', notes: 'Beats MailerLite ($35/mo annual) by $108/yr at 4 sends/mo.' },
      { subsLabel: '10,000 (40k sends)', planName: 'Starter / Biz', monthlyUsd: '$49', annualMonthlyUsd: '$44', annualTotalUsd: '$528', sendLimit: '40,000/mo', notes: 'Lowest cost across all 8 ESPs for weekly 10k newsletters.' },
      { subsLabel: '25,000 (100k sends)', planName: 'Starter / Biz', monthlyUsd: '$89', annualMonthlyUsd: '$80', annualTotalUsd: '$960', sendLimit: '100,000/mo', notes: '40% below MailerLite ($134) and 77% below Mailchimp ($345).' },
      { subsLabel: '50,000 (200k sends)', planName: 'Starter / Biz', monthlyUsd: '$189', annualMonthlyUsd: '$170', annualTotalUsd: '$2,040', sendLimit: '200,000/mo', notes: 'Saves $840/yr vs beehiiv ($240) at 4 sends/mo.' },
      { subsLabel: '75,000 (300k sends)', planName: 'Starter / Biz', monthlyUsd: '$279', annualMonthlyUsd: '$251', annualTotalUsd: '$3,012', sendLimit: '300,000/mo', notes: 'Dedicated IP add-on available for high-volume senders.' },
      { subsLabel: '100,000 (400k sends)', planName: 'Starter / Biz', monthlyUsd: '$359', annualMonthlyUsd: '$323', annualTotalUsd: '$3,876', sendLimit: '400,000/mo', notes: 'Saves $10,404/yr vs bloated Mailchimp 130k ($1,190/mo).' },
      { subsLabel: '250,000 (1M sends)', planName: 'Business / Ent', monthlyUsd: '$729', annualMonthlyUsd: '$656', annualTotalUsd: '$7,872', sendLimit: '1,000,000/mo', notes: 'Enterprise required above 100k contacts if exceeding standard CRM cap.' },
    ],
    overageForensics: {
      heading: 'Billing Trap & Overage Breakdown: Brevo',
      formulaCode:
        'Brevo_Monthly_Volume = Active_Subs × Campaigns_Per_Month + Transactional_SMTP_Emails\n\nCadence Inversion Check at 25,000 Subscribers:\n- 2 sends/month  = 50,000 emails  -> $80/mo annual (Brevo wins easily)\n- 4 sends/month  = 100,000 emails -> $80/mo annual (Brevo beats MailerLite by 40%)\n- 8 sends/month  = 200,000 emails -> $170/mo annual (Loses to MailerLite $134 & beehiiv $163)\n- 20 sends/month = 500,000 emails -> ~$440+/mo (Loses to beehiiv $163/mo by +$3,300/yr!)',
      bullets: [
        'Starter branding trap: never buy Starter if you want clean white-label emails; Starter + $12/mo logo removal costs more than Business at low tiers while keeping a 2,000-contact automation cap.',
        'Cadence inversion: the moment your newsletter moves from weekly (4x/mo) to 2x–5x/week, recalculate immediately against unlimited-send MailerLite and beehiiv.',
        'Shared transactional + marketing quota: heavy password-reset or order-receipt volume counts against the same monthly email bucket.',
      ],
    },
    workedScenario: {
      heading: 'Worked Cadence Case: 60,000-Contact SaaS Changelog Sent Monthly',
      paragraphs: [
        'A developer tools company holds 60,000 registered user emails and sends 1 monthly product changelog plus 15,000 transactional billing receipts (75,000 total monthly emails).',
        'Contact-based ESPs charge for all 60,000 rows every month: $289–$429/mo on MailerLite, $685/mo on Mailchimp, or $1,050/mo on Klaviyo. On Brevo annual (100,000 monthly emails tier), both the changelog and transactional SMTP run inside a single $80/mo ($960/yr) invoice, saving $7,260/yr versus Mailchimp.',
      ],
    },
    whoShouldSkip: [
      'Skip Brevo if you send 8+ full-list newsletters per month at 25,000+ subscribers: unlimited-send MailerLite ($134/mo) and beehiiv ($163/mo) crush Brevo’s volume meters.',
      'Skip Brevo if you want a built-in creator paywall, hosted SEO newsletter archive, or programmatic sponsor ad network (choose beehiiv or Ghost).',
      'Skip Brevo Starter if you need automations above 2,000 contacts: jump directly to Business.',
    ],
    alternatives: [
      { slug: 'beehiiv', name: 'beehiiv', whyCheaper: 'Unlimited sends save $3,300+/yr on daily 25k newsletters and add native Ad Network monetization.', compareSlug: 'beehiiv-vs-kit' },
      { slug: 'mailerlite', name: 'MailerLite', whyCheaper: 'Beats Brevo the moment a 25k+ list reaches 8 sends/month ($134 vs $170/mo).', compareSlug: 'mailerlite-vs-kit' },
      { slug: 'kit', name: 'Kit (ConvertKit)', whyCheaper: 'Free up to 10,000 subscribers with stronger creator funnel branching and unlimited sends.', compareSlug: 'mailerlite-vs-kit' },
    ],
    relatedTiers: [
      { slug: '5000-subscribers', label: '5,000 Subscribers Cost Table' },
      { slug: '25000-subscribers', label: '25,000 Subscribers Cost Table' },
      { slug: '100000-subscribers', label: '100,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Mailchimp to Brevo Migration Checklist' },
      { slug: 'mailchimp-unsubscribed-contact-trap', label: 'Ending Contact-Storage Rent' },
    ],
    faqs: [
      { q: 'Does Brevo charge extra for storing unsubscribed contacts?', a: 'No. Because Brevo bills by monthly email volume rather than stored contact rows, unsubscribed contacts cost $0.' },
      { q: 'Should I choose Brevo Starter or Business in 2026?', a: 'Choose Business whenever you need automation above 2,000 contacts or unbranded footers. Starter stamps Brevo branding unless you pay +$12/mo extra.' },
      { q: 'Can Brevo replace both Mailchimp and SendGrid/Postmark?', a: 'Yes for SMB volumes up to 400k–1M emails/mo: Brevo includes transactional SMTP and REST email APIs in the exact same monthly send allowance.' },
      { q: 'What happens if I run out of Brevo email credits mid-month?', a: 'Scheduled campaigns pause until you either upgrade your monthly volume tier or purchase prepaid pay-as-you-go email credit packs (which never expire).' },
    ],
  },
  {
    slug: 'substack',
    name: 'Substack',
    shortName: 'Substack',
    category: 'Revenue-Share Publishing Network',
    billingUnit: '10% Gross Paid Subscription Revenue',
    freeTierCeiling: 'Unlimited free subscribers ($0/mo forever)',
    annualDiscountLabel: 'N/A (Permanent 10% revenue share)',
    paidSubCut: '10% Substack + 2.9% + $0.30 Stripe + 0.7% Billing (~13.6%+)',
    trapSeverity: 'Severe',
    title: 'Substack Pricing (2026): 10% Cut & Break-Even Numbers',
    description:
      '2026 Substack pricing across 500 to 250k readers. Free for unpaid lists, yet 10% gross cut drains $4,800/yr at 10k and $48,000/yr at 100k.',
    headline: 'Substack Pricing (2026): Real Cost of the 10% Cut From 500 to 250,000 Readers',
    firstThreeLinesProof:
      'Verified across 500 to 250,000 subscribers at a standard 5% paid conversion ($8/mo): Substack costs $0/mo for 100% free newsletters, yet its 10% gross platform cut extracts $40/mo at 1k readers ($400 MRR), $400/mo ($4,800/yr) at 10k readers, $1,000/mo ($12,000/yr) at 25k, and $4,000/mo ($48,000/yr) at 100k on top of ~3.6% Stripe processing & billing fees.',
    uniqueIntro:
      'Substack is the fastest zero-cash starting line for a solo essayist and the single most expensive hosting bill in publishing once paid subscriptions take off. Because Substack charges a permanent 10% royalty on gross subscription revenue with no annual cap, every dollar of growth you earn from X, YouTube, podcasts, or Google SEO pays Substack forever, even though Substack provides zero email welcome automations, zero API webhooks, zero custom segmentation branches, and charges a $50 one-time custom domain fee.',
    freeTierDetails: [
      '100% free newsletters pay $0/mo at 1,000, 50,000, or 250,000 subscribers with unlimited email sends and Substack Notes distribution.',
      'Custom domain mapping costs a one-time $50 setup fee; removing Substack app upsell friction is not possible.',
      'Turning on paid subscriptions immediately activates the permanent 10% Substack cut plus Stripe card processing (2.9% + $0.30) plus Stripe Billing (0.7%) = ~13.6%+ effective gross fee.',
    ],
    tiers: [
      { subsLabel: '500 (25 paid @ $8)', planName: '10% Paid Fee', monthlyUsd: '$20', annualMonthlyUsd: '$20', annualTotalUsd: '$240', sendLimit: 'Unlimited', notes: 'Cheaper than beehiiv Scale ($42) and Ghost Creator ($25).' },
      { subsLabel: '1,000 (50 paid @ $8)', planName: '10% Paid Fee', monthlyUsd: '$40', annualMonthlyUsd: '$40', annualTotalUsd: '$480', sendLimit: 'Unlimited', notes: 'Right at break-even vs beehiiv Scale ($42/mo); pricier than Ghost ($25).' },
      { subsLabel: '2,500 (125 paid @ $8)', planName: '10% Paid Fee', monthlyUsd: '$100', annualMonthlyUsd: '$100', annualTotalUsd: '$1,200', sendLimit: 'Unlimited', notes: 'Already 2.4x cost of beehiiv Scale ($42/mo annual).' },
      { subsLabel: '5,000 (250 paid @ $8)', planName: '10% Paid Fee', monthlyUsd: '$200', annualMonthlyUsd: '$200', annualTotalUsd: '$2,400', sendLimit: 'Unlimited', notes: 'Loses $1,692/yr vs beehiiv Scale ($708/yr).' },
      { subsLabel: '10,000 (500 paid @ $8)', planName: '10% Paid Fee', monthlyUsd: '$400', annualMonthlyUsd: '$400', annualTotalUsd: '$4,800', sendLimit: 'Unlimited', notes: 'Loses $3,780/yr vs beehiiv Scale ($1,020/yr).' },
      { subsLabel: '25,000 (1,250 paid)', planName: '10% Paid Fee', monthlyUsd: '$1,000', annualMonthlyUsd: '$1,000', annualTotalUsd: '$12,000', sendLimit: 'Unlimited', notes: 'Loses $10,044/yr vs beehiiv Scale ($1,956/yr).' },
      { subsLabel: '50,000 (2,500 paid)', planName: '10% Paid Fee', monthlyUsd: '$2,000', annualMonthlyUsd: '$2,000', annualTotalUsd: '$24,000', sendLimit: 'Unlimited', notes: 'Loses $21,120/yr vs beehiiv Scale ($2,880/yr).' },
      { subsLabel: '75,000 (3,750 paid)', planName: '10% Paid Fee', monthlyUsd: '$3,000', annualMonthlyUsd: '$3,000', annualTotalUsd: '$36,000', sendLimit: 'Unlimited', notes: 'Loses $32,196/yr vs beehiiv Scale ($3,804/yr).' },
      { subsLabel: '100,000 (5,000 paid)', planName: '10% Paid Fee', monthlyUsd: '$4,000', annualMonthlyUsd: '$4,000', annualTotalUsd: '$48,000', sendLimit: 'Unlimited', notes: 'Loses $43,464/yr vs beehiiv Scale ($4,536/yr).' },
      { subsLabel: '250,000 (12.5k paid)', planName: '10% Paid Fee', monthlyUsd: '$10,000', annualMonthlyUsd: '$10,000', annualTotalUsd: '$120,000', sendLimit: 'Unlimited', notes: 'Loses ~$109,692/yr vs beehiiv Enterprise ($10,308/yr).' },
    ],
    overageForensics: {
      heading: 'Revenue Tax & Break-Even Formula: Substack',
      formulaCode:
        'Substack_BreakEven_MRR = Flat_ESP_Monthly_Cost / 0.10\n\nExact 2026 Break-Even Thresholds (Monthly Gross Paid MRR):\n- vs Ghost(Pro) Creator Annual ($25/mo @ 1k):  $250/mo MRR (~32 paid @ $8/mo)\n- vs beehiiv Scale Annual ($42/mo @ 2.5k):     $420/mo MRR (~53 paid @ $8/mo)\n- vs beehiiv Scale Annual ($85/mo @ 10k):      $850/mo MRR (~107 paid @ $8/mo)\n- vs Ghost(Pro) Creator Annual ($99/mo @ 10k): $990/mo MRR (~124 paid @ $8/mo)\n- vs Kit Creator Annual ($99 + 0.6% @ 10k):    $1,055/mo MRR (~132 paid @ $8/mo)\n\nAbove those exact MRR lines, every extra $1,000/mo in revenue costs you $1,200/yr forever.',
      bullets: [
        'Uncapped royalty: Substack never caps its 10% fee, whether you earn $500/mo or $100,000/mo.',
        'Hidden Stripe Billing surcharge: in addition to 10% + 2.9% + $0.30, Stripe Billing recurring fees add another ~0.7% on top of gross receipts.',
        'Zero automation tax: unable to run automated 7-day free-to-paid upgrade drips, which typically lift paid conversion by 20%–40% on beehiiv or Kit.',
      ],
    },
    workedScenario: {
      heading: 'Worked Exit Math: 15,000-Reader Finance Publication Leaving Substack',
      paragraphs: [
        'A macro newsletter has 15,000 subscribers and 900 paid members at $10/mo ($9,000/mo MRR = $108,000/yr). Substack’s 10% platform tax drains $900/mo ($10,800/yr), leaving zero automation sequences to convert the remaining 14,100 free readers.',
        'Migrating the Stripe subscription ledger to beehiiv Scale annual (25k bracket: $163/mo = $1,956/yr) saves $8,844/yr immediately ($26,532 over 3 years) and lets the writer deploy a 5-email trial-to-paid drip sequence.',
      ],
    },
    whoShouldSkip: [
      'Skip Substack the moment paid newsletter MRR exceeds $1,000/mo unless Substack Notes directly drives >25% of your brand-new paid conversions every month.',
      'Skip Substack if you rely on B2B lead generation, automated welcome drips, Zapier/API integrations, or sponsorship ad slots.',
      'Skip Substack if brand independence matters: Substack prompts readers to install the Substack app and cross-promotes competing writers inside your ecosystem.',
    ],
    alternatives: [
      { slug: 'beehiiv', name: 'beehiiv', whyCheaper: '0% paid subscription fee saves $3,780/yr at 10k and $43,464/yr at 100k plus Ad Network income.', compareSlug: 'beehiiv-vs-substack' },
      { slug: 'ghost', name: 'Ghost(Pro)', whyCheaper: '0% membership fee with full SEO blog CMS; saves $3,612/yr at 10k and $42,012/yr at 100k.', compareSlug: 'ghost-vs-substack' },
      { slug: 'kit', name: 'Kit (ConvertKit)', whyCheaper: '0.6% commerce margin vs 10% Substack tax saves $3,324/yr at 10k plus full funnel automation.', compareSlug: 'kit-vs-substack' },
    ],
    relatedTiers: [
      { slug: '5000-subscribers', label: '5,000 Subscribers Cost Table' },
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
      { slug: '25000-subscribers', label: '25,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'substack-10-percent-fee-break-even', label: 'Substack 10% Fee Break-Even Playbook' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Domain Warmup After Migration' },
    ],
    faqs: [
      { q: 'How much does Substack take in total fees including Stripe?', a: 'Substack takes 10% of gross revenue, Stripe takes 2.9% + $0.30 per charge, and Stripe Billing adds ~0.7% on recurring subscriptions, totaling ~13.6% + $0.30 per monthly invoice (higher on cheap $5/mo plans).' },
      { q: 'Does Substack charge 10% if I earn money from sponsorships instead of paid tiers?', a: 'No. Substack takes 0% of direct sponsorships you sell privately outside Substack’s paywall, though Substack provides no ad marketplace or sponsor tracking tools.' },
      { q: 'Do I lose my paid subscribers if I move off Substack?', a: 'No. You own both your email list CSV and the underlying Stripe customer/subscription records, allowing beehiiv or Ghost to import active recurring credit cards directly.' },
      { q: 'When is staying on Substack actually smart?', a: 'Stay on Substack while your newsletter is 100% free, or while paid MRR is under $420–$850/mo and Substack Notes is actively bringing in a large share of your new readers.' },
    ],
  },
  {
    slug: 'ghost',
    name: 'Ghost(Pro)',
    shortName: 'Ghost',
    category: 'Open-Source Membership CMS & Newsletter',
    billingUnit: 'Active Members (0% Membership Cut)',
    freeTierCeiling: '14-day free trial (Open-source self-host is free)',
    annualDiscountLabel: '20% off annual billing',
    paidSubCut: '0% (Stripe 2.9% + $0.30 only)',
    trapSeverity: 'Low',
    title: 'Ghost(Pro) Pricing (2026): 500–250k Hosted vs Self-Host',
    description:
      'Complete 2026 Ghost(Pro) pricing from 500 to 250k members. 0% membership cut, $25–$499/mo annual (20% off) hosted, plus self-hosted VPS + Mailgun math.',
    headline: 'Ghost(Pro) Pricing (2026): Hosted vs Self-Hosted From 500 to 250,000 Members',
    firstThreeLinesProof:
      'Verified across 2026 hosted Ghost(Pro) Creator and Team tiers from 500 to 250,000 members (20% off annual): annual rates run $25/mo at 1k, $65/mo at 5k, $99/mo at 10k ($1,188/yr), $199/mo at 25k, $299/mo at 50k, and $499/mo at 100k with 0% platform cut on paid memberships. Above 25,000 members, self-hosting open-source Ghost on a VPS + Mailgun cuts hosting costs by 50%–70%.',
    uniqueIntro:
      'Ghost is an open-source publishing platform built by a non-profit foundation for independent media sites that want both an ultra-fast SEO blog CMS and a 0%-fee membership paywall under one roof. Unlike beehiiv, Kit, or Substack, Ghost gives you full code ownership, custom Handlebars themes, and a zero-lock-in escape hatch: if hosted Ghost(Pro) pricing grows steep above 25,000 members, you can export your entire publication onto a $20–$40/mo cloud VPS with Mailgun in a single weekend.',
    freeTierDetails: [
      'Hosted Ghost(Pro) offers a 14-day free trial (no permanent free tier); Creator starts at $25/mo annual ($31 monthly) for up to 1,000 members.',
      'Creator unlocks custom Handlebars themes, Zapier/API integrations, unlimited staff seats, and 0%-cut Stripe membership tiers.',
      'Self-hosted open-source Ghost costs $0 in software licensing: you pay only ~$12–$40/mo for a VPS (Hetzner/DigitalOcean) plus Mailgun bulk email delivery (~$35–$125/mo).',
    ],
    tiers: [
      { subsLabel: '500', planName: 'Creator', monthlyUsd: '$31', annualMonthlyUsd: '$25', annualTotalUsd: '$300', sendLimit: 'Unlimited', notes: '20% annual discount; full custom themes & 0% paid cut.' },
      { subsLabel: '1,000', planName: 'Creator', monthlyUsd: '$31', annualMonthlyUsd: '$25', annualTotalUsd: '$300', sendLimit: 'Unlimited', notes: '0% paid cut beats Substack above $250/mo MRR.' },
      { subsLabel: '2,500', planName: 'Creator', monthlyUsd: '$50', annualMonthlyUsd: '$40', annualTotalUsd: '$480', sendLimit: 'Unlimited', notes: 'Includes full SEO blog + membership paywall.' },
      { subsLabel: '5,000', planName: 'Creator', monthlyUsd: '$81', annualMonthlyUsd: '$65', annualTotalUsd: '$780', sendLimit: 'Unlimited', notes: 'Saves $1,620/yr vs Substack at 5% paid conversion.' },
      { subsLabel: '10,000', planName: 'Creator', monthlyUsd: '$124', annualMonthlyUsd: '$99', annualTotalUsd: '$1,188', sendLimit: 'Unlimited', notes: 'Ties Kit Creator ($99/mo); saves $3,612/yr vs Substack.' },
      { subsLabel: '25,000', planName: 'Team', monthlyUsd: '$249', annualMonthlyUsd: '$199', annualTotalUsd: '$2,388', sendLimit: 'Unlimited', notes: '$432/yr pricier than beehiiv Scale ($1,956/yr).' },
      { subsLabel: '50,000', planName: 'Team', monthlyUsd: '$374', annualMonthlyUsd: '$299', annualTotalUsd: '$3,588', sendLimit: 'Unlimited', notes: 'Self-hosted Ghost + Mailgun runs ~$150/mo at 50k.' },
      { subsLabel: '75,000', planName: 'Team', monthlyUsd: '$499', annualMonthlyUsd: '$399', annualTotalUsd: '$4,788', sendLimit: 'Unlimited', notes: 'Priority support & managed infrastructure SLA included.' },
      { subsLabel: '100,000', planName: 'Team', monthlyUsd: '$624', annualMonthlyUsd: '$499', annualTotalUsd: '$5,988', sendLimit: 'Unlimited', notes: '$1,452/yr pricier than beehiiv Scale ($4,536/yr).' },
      { subsLabel: '250,000', planName: 'Enterprise', monthlyUsd: '$1,499', annualMonthlyUsd: '$1,199', annualTotalUsd: '$14,388', sendLimit: 'Unlimited', notes: 'Self-hosting saves $10,000+/yr at 250k members.' },
    ],
    overageForensics: {
      heading: 'Cost Breakdown: Hosted Ghost(Pro) vs Self-Hosted Ghost',
      formulaCode:
        'Hosted Ghost(Pro) Team Annual at 50,000 Members = $299/mo ($3,588/yr)\nSelf-Hosted Ghost at 50,000 Members (4 weekly sends = 200,000 emails/mo):\n- Cloud VPS (4 vCPU / 8GB RAM + backups):  $28/mo\n- Mailgun Foundation / Scale (200k sends): $125/mo\n- Total Self-Hosted Cost:                  $153/mo ($1,836/yr)\n- Net Annual Savings Self-Hosting:         +$1,752/yr (48.8% cheaper) with 0% lock-in',
      bullets: [
        'No native drip automations: Ghost sends newsletter issues and signup confirmations, not multi-step welcome sequences; adding automated drips requires Outpost, Zapier, or syncing members to MailerLite/Kit.',
        'Hosted vs beehiiv spread: Ghost(Pro) runs $14 to $121/mo above beehiiv Scale from 10k to 100k members while excluding an Ad Network.',
        'Zero unsubscribed billing trap and 0% paid membership fee keep Ghost’s core billing completely transparent.',
      ],
    },
    workedScenario: {
      heading: 'Worked Publisher Case: SEO Media Site With 10,000 Members & 600 Paid Readers',
      paragraphs: [
        'An investigative tech site publishes 120 long-form SEO articles per year alongside a weekly subscriber newsletter, earning $4,800/mo MRR from 600 paid members at $8/mo.',
        'On Ghost(Pro) Creator annual ($99/mo = $1,188/yr), the publisher gets sub-100ms Core Web Vitals, clean canonical/schema SEO, custom Handlebars templates, and keeps 100% of its $57,600/yr membership revenue minus raw Stripe fees. That saves $4,572/yr compared to Substack ($5,760/yr in 10% fees) without maintaining a Linux server.',
      ],
    },
    whoShouldSkip: [
      'Skip Ghost(Pro) if you rely on behavior-triggered welcome drips, course launch funnels, or tag-based sales automation (use Kit or MailerLite).',
      'Skip hosted Ghost(Pro) above 10,000 members if you only want a pure newsletter with sponsorships and zero custom blog engineering: beehiiv Scale ($85–$378/mo) saves $168 to $1,452/yr.',
      'Skip self-hosted Ghost unless someone on your team is comfortable managing Ubuntu security updates, Mailgun webhooks, and database backups.',
    ],
    alternatives: [
      { slug: 'beehiiv', name: 'beehiiv', whyCheaper: 'Saves $168/yr at 10k, $708/yr at 50k, and $1,452/yr at 100k while adding native automations & Ad Network.', compareSlug: 'beehiiv-vs-ghost' },
      { slug: 'substack', name: 'Substack', whyCheaper: 'Costs $0 for unpaid newsletters or below $250/mo MRR, though Ghost saves $3,612/yr at 10k paid.', compareSlug: 'ghost-vs-substack' },
      { slug: 'mailerlite', name: 'MailerLite', whyCheaper: 'Saves $552/yr at 10k ($53 vs $99/mo) with built-in visual automations and 0% Stripe paywall fee.', compareSlug: 'mailerlite-vs-kit' },
    ],
    relatedTiers: [
      { slug: '1000-subscribers', label: '1,000 Subscribers Cost Table' },
      { slug: '10000-subscribers', label: '10,000 Subscribers Cost Table' },
      { slug: '50000-subscribers', label: '50,000 Subscribers Cost Table' },
    ],
    relatedPlaybooks: [
      { slug: 'substack-10-percent-fee-break-even', label: 'Leaving Substack for Ghost or beehiiv' },
      { slug: 'migrating-from-mailchimp-without-hurting-deliverability', label: 'Safe Migration & Warmup Checklist' },
    ],
    faqs: [
      { q: 'Does Ghost(Pro) take any percentage of paid member revenue?', a: 'No. Both hosted Ghost(Pro) and self-hosted open-source Ghost charge 0% transaction fees on paid memberships; you pay only standard Stripe processing (2.9% + $0.30).' },
      { q: 'Can Ghost send automated multi-email welcome sequences?', a: 'Not natively out of the box. Ghost focuses on web publishing and newsletter broadcasts; multi-step email drips require connecting an external automation tool like Kit, MailerLite, or Outpost.' },
      { q: 'When does self-hosting Ghost become cheaper than Ghost(Pro)?', a: 'Above 10,000 to 25,000 members. At 50,000 members (200k monthly sends), self-hosting on a VPS plus Mailgun costs ~$153/mo versus $299/mo annual on hosted Ghost(Pro), saving ~$1,752/yr.' },
      { q: 'Why is Ghost better for SEO than Substack or Kit?', a: 'Ghost ships full canonical URL control, structured JSON-LD metadata, native XML sitemaps, custom Handlebars themes, and fast HTML pages on your primary domain without Substack app popups.' },
    ],
  },
];

export function getPlatformAuditBySlug(slug: string): PlatformAudit | undefined {
  return PLATFORM_AUDITS.find((p) => p.slug === slug);
}
