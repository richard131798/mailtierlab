export interface PlaybookTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface PlaybookSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PlaybookChecklistItem {
  step: string;
  title: string;
  detail: string;
}

export interface PlaybookRecord {
  slug: string;
  title: string;
  description: string;
  headline: string;
  kicker: string;
  readTimeMinutes: number;
  targetSavingsLabel: string;
  primaryCtaHref: string;
  primaryCtaLabel: string;
  affiliateCtaSlug: string;
  affiliateCtaLabel: string;
  firstThreeLinesProof: string;
  uniqueIntro: string;
  table: PlaybookTable;
  codeHeading: string;
  codeBlock: string;
  sections: PlaybookSection[];
  checklistHeading: string;
  checklist: PlaybookChecklistItem[];
  whoShouldSkip: string[];
  relatedLinks: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
}

export const PLAYBOOKS: PlaybookRecord[] = [
  {
    slug: 'mailchimp-unsubscribed-contact-trap',
    title: 'Mailchimp Unsubscribed Contact Trap (2026 Cost Guide)',
    description:
      '2026 breakdown of Mailchimp unsubscribed and duplicate billing. See why 18% bloat adds $420 to $4,680/yr and how to archive contacts safely.',
    headline: 'The Mailchimp Unsubscribed Contact Trap: How 18% Dead Weight Inflates 2026 Bills by Up to $4,680/yr',
    kicker: 'Playbook 01 · Billing Forensics · Q4 2026',
    readTimeMinutes: 7,
    targetSavingsLabel: '$420–$4,680/yr immediate recovery',
    primaryCtaHref: '/?subs=10000',
    primaryCtaLabel: 'Calculate Your Mailchimp Bloat Live →',
    affiliateCtaSlug: 'kit',
    affiliateCtaLabel: 'Compare Clean Active-Only ESP (Kit) ↗',
    firstThreeLinesProof:
      'Verified across live 2026 Mailchimp Standard and Premium brackets from 1,000 to 100,000 active readers: Mailchimp bills every unsubscribed and non-subscribed contact sitting in your Audience until you manually archive them. At an observed 18% unsubscribed overhang, a 10,000-active list pays $215/mo instead of $135/mo (+$960/yr), a 50,000-active list jumps from $450/mo to $685/mo (+$2,820/yr), and a 100,000-active list hits the 130k bracket at $1,190/mo (+$4,680/yr).',
    uniqueIntro:
      'Most marketing teams discover Mailchimp’s unsubscribed contact rule only after an unexpected +52% to +59% credit-card charge hits accounting. Unlike beehiiv, MailerLite, Kit, and Brevo (which stop billing the instant a subscriber opts out), Mailchimp defines billable contacts as the sum of Subscribed, Unsubscribed, and Non-Subscribed contacts across every separate Audience in your workspace. Worse, Mailchimp does not automatically archive unsubscribed addresses, and deleting them permanently destroys compliance opt-out logs. This playbook walks through the exact 2026 bracket math, the archive-versus-delete safety rule, and the exact threshold where migrating off Mailchimp beats constant manual pruning.',
    table: {
      caption: '2026 Mailchimp Standard & Premium Bloat Impact (18% Unsubscribed Overhang)',
      headers: [
        'Active Subscribers',
        'Billable Contacts (+18%)',
        'Sticker Bracket',
        'Actual Bloated Tier',
        'Hidden Monthly Tax',
        'Hidden Annual Tax',
      ],
      rows: [
        ['1,000', '1,180', '$45/mo (1,500 tier)', '$45/mo (320 from $60)', '$0/mo (near cliff)', '$0/yr (+$180 at 1,501)'],
        ['5,000', '5,900', '$100/mo (5,000 tier)', '$135/mo (10,000 tier)', '+$35/mo', '+$420/yr'],
        ['10,000', '11,800', '$135/mo (10,000 tier)', '$215/mo (15,000 tier)', '+$80/mo', '+$960/yr'],
        ['25,000', '29,500', '$310/mo (25,000 tier)', '$345/mo (30,000 tier)', '+$35/mo', '+$420/yr'],
        ['50,000', '59,000', '$450/mo (50,000 tier)', '$685/mo (75,000 tier)', '+$235/mo', '+$2,820/yr'],
        ['100,000', '118,000', '$800/mo (100k Std)', '$1,190/mo (130k Prem)', '+$390/mo', '+$4,680/yr'],
      ],
    },
    codeHeading: 'Mailchimp Audience Bloat & Overage Formula (Run Before Renewal Day)',
    codeBlock: `Billable_Contacts = SUM across ALL Audiences (
  Subscribed_Contacts
  + Unsubscribed_Contacts       // CANNOT email, STILL billed until Archived
  + Non_Subscribed_Contacts     // Transactional/store syncs, STILL billed
  + Pending_Double_Opt_Ins      // Unconfirmed leads sitting >14 days
)

// Quick ROI test inside Mailchimp vs Migration:
If (Unsubscribed + Non_Subscribed) / Active_Subs >= 0.12:
  1. Archive unsubscribes 48 hours BEFORE monthly renewal (never Delete!)
  2. Merge duplicate Audiences into 1 Master Audience using Tags
  3. Compare cleaned Standard ($135-$800/mo) vs MailerLite ($53-$494) or beehiiv ($85-$378)`,
    sections: [
      {
        heading: '1. Why Mailchimp Bills Unsubscribed and Non-Subscribed Contacts',
        paragraphs: [
          'Mailchimp shifted from list-based subscriber billing to CRM-style Audience contact billing in 2019 and tightened brackets repeatedly through 2025 and 2026. Inside Mailchimp’s billing engine, any address stored in an active Audience consumes a paid contact slot because Mailchimp argues you can still target unsubscribed records with paid social retargeting ads or postcards. For 98% of newsletters and SMBs who never buy Mailchimp postcards, that policy is dead-weight rent.',
          'The second silent multiplier is Non-Subscribed contacts. When you connect Shopify, WooCommerce, Stripe, or Eventbrite to Mailchimp, every guest buyer who unticks the marketing consent box still imports as a Non-Subscribed contact. Across a 12-month store cycle, Non-Subscribed buyers routinely add 10% to 25% extra billable rows you are legally barred from sending marketing campaigns to.',
          'The third multiplier is cross-Audience duplication. Mailchimp treats each Audience as an isolated database table. If the exact same customer email appears in your Main Newsletter Audience, your Lead Magnet Audience, and your Webinar Audience, Mailchimp counts and bills that single human being three separate times. Consolidating into one Audience with Tags fixes duplication immediately, though migrating historical Customer Journeys across Audiences takes careful mapping.',
        ],
      },
      {
        heading: '2. Archive vs Delete: The Compliance Trap That Causes Accidental Re-Imports',
        paragraphs: [
          'When operators notice 2,400 unsubscribed contacts inflating their invoice by $80/mo, their first instinct is to select all unsubscribed contacts and click Permanently Delete. Do NOT permanently delete unsubscribed contacts in Mailchimp. Permanent deletion erases the email address from Mailchimp’s suppression history, which means the very next time an employee uploads a trade-show CSV or syncs a CRM export containing that former subscriber, Mailchimp treats them as a brand-new active lead and emails them again, triggering instant spam complaints and CAN-SPAM / GDPR violations.',
          'Archiving is the only safe billing reduction action inside Mailchimp. Archived contacts drop to $0/mo on your billable headcount immediately, remain searchable inside your Archived Contacts ledger, preserve their opt-out status so they cannot be accidentally re-subscribed by a CSV import, and can be unarchived later if the user explicitly re-opts in via a hosted form.',
        ],
      },
      {
        heading: '3. Overage Add-On Blocks vs Voluntary Tier Upgrades',
        paragraphs: [
          'Mailchimp does not stop sending emails when unsubscribed bloat pushes you from 10,000 to 10,450 contacts mid-cycle. Instead, Mailchimp automatically bills overage add-on blocks (typically $10 to $60 per additional 250–1,000 contacts or send blocks) on your next invoice. Because overage blocks are priced at a 35% to 70% premium per contact over standard tier jumps, lingering in overage territory for two consecutive months often costs more than upgrading to the next tier.',
          'Worse still, downgrading a Mailchimp plan after archiving contacts does NOT happen automatically. Even if you archive 3,500 unsubscribed records today and drop from 12,500 contacts down to 9,000 contacts, Mailchimp continues billing you at the 15,000-contact tier ($215/mo) indefinitely until you manually open Billing -> Monthly Plans and downgrade back to the 10,000-contact tier ($135/mo).',
        ],
      },
      {
        heading: '4. When Manual Archiving Still Loses to Migrating Off Mailchimp',
        paragraphs: [
          'Archiving unsubscribes recovers $420 to $4,680/yr inside Mailchimp, yet even a spotless Mailchimp Standard account remains 27% to 67% pricier than 2026 active-subscriber alternatives. At 10,000 spotless active contacts, Mailchimp Standard still costs $135/mo ($1,620/yr, 0% annual discount) compared to Brevo ($44/mo = $528/yr at 4 sends/mo), MailerLite Growing Business ($53/mo = $636/yr unlimited), beehiiv Scale ($85/mo = $1,020/yr unlimited), and Kit Creator ($99/mo = $1,188/yr unlimited).',
          'At 50,000 spotless active contacts, Mailchimp costs $450/mo ($5,400/yr) versus beehiiv Scale annual at $240/mo ($2,880/yr), meaning you still save $2,520/yr even after executing perfect monthly Mailchimp hygiene. Treat archiving as an emergency tourniquet this week, then execute a 14-day migration off Mailchimp next month.',
        ],
      },
    ],
    checklistHeading: '7-Step Monthly Mailchimp Bloat Cleanup & Cost Recovery Checklist',
    checklist: [
      {
        step: 'Step 01',
        title: 'Inspect All Separate Audiences for Duplicates',
        detail: 'Open Audience -> Audience Dashboard -> Manage Audience -> View Audiences. If you have more than 1 Audience, export secondary lists and compare email overlap before merging into a single tagged Master Audience.',
      },
      {
        step: 'Step 02',
        title: 'Export a Local Compliance Backup of Unsubscribes',
        detail: 'Filter Email Marketing Status = Unsubscribed and export a dated CSV backup into encrypted storage before touching any records so you retain a permanent opt-out suppression file for future ESP migrations.',
      },
      {
        step: 'Step 03',
        title: 'Archive (Never Delete) All Unsubscribed Contacts',
        detail: 'Select all contacts where Email Marketing Status = Unsubscribed, open Actions -> Archive. Confirm billable contact count drops immediately while opt-out protection stays intact.',
      },
      {
        step: 'Step 04',
        title: 'Archive Non-Subscribed Store Sync Ghosts',
        detail: 'Filter Email Marketing Status = Non-Subscribed where Last Order Date > 90 days ago (or zero open transactional needs) and Archive them. Disable automatic syncing of non-opted-in customers in your store connector.',
      },
      {
        step: 'Step 05',
        title: 'Check Pending Unconfirmed Double-Opt-In Leads',
        detail: 'Locate contacts stuck in Pending status older than 30 days. They rarely convert and can bloat contact counts or distort acquisition metrics.',
      },
      {
        step: 'Step 06',
        title: 'Manually Downgrade Your Monthly Billing Bracket',
        detail: 'Open Account & Billing -> Monthly Plans -> Change Plan at least 48 hours before your next invoice date. Select the lower contact bracket manually; Mailchimp will never auto-downgrade for you.',
      },
      {
        step: 'Step 07',
        title: 'Run the 3-Year Migration ROI Benchmark',
        detail: 'Plug your cleaned active count into MailTierLab at /?subs=10000. If moving to MailerLite, Brevo, beehiiv, or Kit saves >$1,000/yr, schedule our 14-day zero-drop migration playbook.',
      },
    ],
    whoShouldSkip: [
      'Skip manual Mailchimp archiving if you are already planning to migrate to beehiiv, Kit, MailerLite, or Brevo within the next 14 days: export your Subscribed CSV and Unsubscribed suppression CSV directly and close Mailchimp before the next billing cycle.',
      'Skip archiving Non-Subscribed contacts if your team actively runs Mailchimp transactional order confirmations or paid Facebook retargeting syncs directly from those Non-Subscribed profiles.',
      'Skip staying on Mailchimp altogether if your list exceeds 50,000 active readers: even zero-bloat Mailchimp ($450–$800/mo) loses to beehiiv Scale ($240–$378/mo annual) by $2,520 to $5,064 every year.',
    ],
    relatedLinks: [
      { href: '/?subs=10000', label: 'Live 10k Subscriber Cost Calculator' },
      { href: '/platforms/mailchimp/', label: 'Full 2026 Mailchimp Pricing (500–250k)' },
      { href: '/compare/mailchimp-vs-mailerlite/', label: 'Mailchimp vs MailerLite ($1,944/yr Saved)' },
      { href: '/compare/mailchimp-vs-kit/', label: 'Mailchimp vs Kit 3-Year TCO' },
      { href: '/playbooks/migrating-from-mailchimp-without-hurting-deliverability/', label: 'Migrating Off Mailchimp Safely' },
    ],
    faqs: [
      { q: 'Does archiving contacts in Mailchimp violate GDPR or CAN-SPAM?', a: 'No. Archiving removes contacts from active billing while preserving their unsubscribed timestamp and blocking accidental re-subscription via CSV upload. Permanently deleting unsubscribed contacts is what creates compliance risk.' },
      { q: 'How fast does Mailchimp update my billable contact count after archiving?', a: 'Your active billable contact count drops within minutes inside Audience Settings, but your monthly charge stays at the higher tier until you manually downgrade your plan before your renewal date.' },
      { q: 'What is the average percentage of unsubscribed contacts in a 1-year-old Mailchimp account?', a: 'Across weekly newsletters and SMB marketing lists older than 12 months, unsubscribed plus non-subscribed records average 15% to 24% of total Audience rows (we use a conservative 18% benchmark across MailTierLab).' },
      { q: 'Does Mailchimp charge for Cleaned (hard-bounced) contacts?', a: 'Cleaned addresses that hard-bounced are excluded from Mailchimp’s billable contact count, whereas Unsubscribed and Non-Subscribed contacts remain 100% billable until archived.' },
    ],
  },
  {
    slug: 'substack-10-percent-fee-break-even',
    title: 'Substack 10% Fee Break-Even Math & Exit Playbook (2026)',
    description:
      'Exact 2026 Substack 10% fee break-even formulas vs beehiiv, Ghost, and Kit. See why $420/mo MRR flips the math and how to keep 98.5% of paid cards.',
    headline: 'Substack 10% Fee Break-Even: Exact MRR Thresholds & Zero-Churn Exit Math (2026)',
    kicker: 'Playbook 02 · Revenue-Share Economics · Q4 2026',
    readTimeMinutes: 8,
    targetSavingsLabel: '$1,692–$43,464/yr retained margin',
    primaryCtaHref: '/substack-calculator/',
    primaryCtaLabel: 'Open Substack 10% Break-Even Calculator →',
    affiliateCtaSlug: 'beehiiv',
    affiliateCtaLabel: 'Compare 0%-Cut beehiiv Scale ↗',
    firstThreeLinesProof:
      'Verified against 2026 flat-fee publishing tiers: Substack’s permanent 10% gross revenue cut crosses break-even against Ghost(Pro) Creator annual ($25/mo) at exactly $250/mo MRR (~32 paid readers at $8/mo) and against beehiiv Scale annual ($42/mo at <=2.5k subs) at exactly $420/mo MRR (~53 paid readers). At $10,000/mo gross paid MRR (25k total list, 5% paid), Substack drains $12,000/yr while beehiiv Scale costs $1,956/yr, delivering a $10,044/yr net margin recovery.',
    uniqueIntro:
      'Substack’s 10% revenue share feels painless when you earn $200/mo from 25 early supporters, because $20/mo is cheaper than paying $42/mo for beehiiv Scale or $65/mo for Ghost(Pro). That early discount creates a psychological anchor: writers keep postponing migration as paid subscriptions climb to $2,000/mo, $5,000/mo, and $20,000/mo, silently paying $2,400 to $24,000+ per year for an editor that offers zero welcome drips, zero custom API webhooks, and zero sponsor marketplace tools. This playbook proves the exact break-even thresholds, accounts for the true 13.6%+ combined Stripe + Substack take rate, and gives you the 6-step Stripe-preserving migration checklist.',
    table: {
      caption: '2026 Substack 10% Fee vs Flat 0%-Cut Platforms by Monthly Gross Paid MRR',
      headers: [
        'Total List (5% Paid)',
        'Paid Subs @ $8/mo',
        'Gross Paid MRR',
        'Substack 10% Tax / yr',
        'beehiiv Scale / yr',
        'Ghost(Pro) / yr',
        'Annual Savings vs Substack',
      ],
      rows: [
        ['1,000', '50', '$400/mo', '$480/yr', '$504/yr', '$300/yr', '-$24 (beehiiv) / +$180 (Ghost)'],
        ['2,500', '125', '$1,000/mo', '$1,200/yr', '$504/yr', '$480/yr', '+$696/yr (beehiiv)'],
        ['5,000', '250', '$2,000/mo', '$2,400/yr', '$708/yr', '$780/yr', '+$1,692/yr (beehiiv)'],
        ['10,000', '500', '$4,000/mo', '$4,800/yr', '$1,020/yr', '$1,188/yr', '+$3,780/yr (beehiiv)'],
        ['25,000', '1,250', '$10,000/mo', '$12,000/yr', '$1,956/yr', '$2,388/yr', '+$10,044/yr (beehiiv)'],
        ['50,000', '2,500', '$20,000/mo', '$24,000/yr', '$2,880/yr', '$3,588/yr', '+$21,120/yr (beehiiv)'],
        ['100,000', '5,000', '$40,000/mo', '$48,000/yr', '$4,536/yr', '$5,988/yr', '+$43,464/yr (beehiiv)'],
      ],
    },
    codeHeading: 'Exact Substack 10% Break-Even & Effective Take-Rate Formula (2026)',
    codeBlock: `// 1. Exact Gross MRR Break-Even Point:
BreakEven_MRR = Target_Platform_Monthly_Fee / 0.10

// 2. Real Substack Effective Take Rate on an $8/mo Monthly Subscription:
Substack_Platform_Fee = $8.00 × 10.0%        = $0.80
Stripe_Card_Fee       = $8.00 × 2.9% + $0.30 = $0.532
Stripe_Billing_Fee    = $8.00 × 0.7%         = $0.056
Total_Fees_Per_Reader = $1.388 / $8.00       = 17.35% gross revenue lost!

// Compare to $80/yr Annual Subscription on beehiiv or Ghost (0% cut):
Stripe_Annual_Fee     = $80.00 × 2.9% + $0.30 = $2.62 (3.28% total!)
Annual vs Monthly + Leaving Substack lifts net keeper margin from 82.65% to 96.72% (+14.1 pts)`,
    sections: [
      {
        heading: '1. The Hidden 17.35% Effective Fee on Monthly $8 Subscriptions',
        paragraphs: [
          'Most writers quote Substack’s fee as 10%, overlooking how fixed $0.30 Stripe per-charge fees and Stripe’s 0.7% recurring Billing fee stack on low-ticket monthly subscriptions. On an $8/mo paid tier, you lose $0.80 to Substack, $0.532 to Stripe card processing, and $0.056 to Stripe Billing, leaving just $6.61 out of $8.00 (a 17.35% total gross deduction). On a $5/mo subscription, combined fees climb past 19.6%.',
          'Moving to a 0%-platform-cut host like beehiiv or Ghost(Pro) cuts the 10% Substack toll to $0 instantly. Pairing that migration with a strong annual plan nudge ($80/yr instead of $8/mo) cuts Stripe’s fixed $0.30 charge from 12 transactions per year down to 1 transaction per year, lifting your net revenue retention from 82.65% up to 96.72%, a 14.1-percentage-point profit boost without acquiring a single new reader.',
        ],
      },
      {
        heading: '2. Quantifying the Substack Notes Discovery Offset (Honest Math)',
        paragraphs: [
          'Substack defenders rightly point out one real value exchange: the Substack app, Notes feed, and cross-publication Recommendations drive free organic subscribers that you would otherwise pay $1.50 to $3.50 each to acquire via Meta ads or beehiiv Boosts. To make a sharp, non-emotional exit decision, measure your exact Substack-attributed paid MRR inside Stats -> Subscribers -> Paid Sources over the last 90 days.',
          'Apply the 30% Rule: if Substack Network / Recommendations generated less than 30% of your brand-new paid subscriptions over the past 90 days AND your total Substack fee exceeds $200/mo ($2,400/yr), Substack is overcharging you for distribution. You can leave Substack, keep $3,780 to $43,464/yr in software savings, and reinvest just 25% of those savings into beehiiv Boosts or targeted sponsorships while still coming out far ahead.',
        ],
      },
      {
        heading: '3. Why Zero Welcome Automations Quietly Costs More Than the 10% Fee',
        paragraphs: [
          'The biggest unmeasured cost on Substack is not even the 10% fee; it is the absence of automated behavior-triggered upgrade sequences. Across paid publications on beehiiv, Kit, and MailerLite, adding a focused 5-email 14-day free-to-paid onboarding drip (delivering your 3 highest-converting archive pieces + a 20% first-year upgrade offer on Day 10) lifts free-to-paid conversion by 18% to 35%.',
          'On a 10,000-subscriber newsletter currently converting 4.5% of readers ($3,600/mo MRR), lifting conversion by just 20% to 5.4% adds +$720/mo (+$8,640/yr) in new recurring revenue. Substack sends a single static welcome email and leaves the remaining 9,550 free readers untouched until they manually hit a paywall.',
        ],
      },
      {
        heading: '4. Keeping 98.5%+ of Active Credit Cards During Stripe Migration',
        paragraphs: [
          'Writers often hesitate to leave Substack because they fear losing half their paying subscribers during checkout re-entry. That fear is outdated. Because Substack connects directly to YOUR Stripe account, every active Stripe customer ID and recurring payment method belongs to you, not Substack.',
          'Both beehiiv and Ghost(Pro) offer native Stripe subscription importers: you export your Substack subscriber CSV, connect the identical Stripe account to beehiiv or Ghost, import paid members mapped to their existing Stripe customer IDs, and cancel the legacy Substack Stripe plan hooks simultaneously so no reader is double-billed and no reader has to re-enter a credit card. Measured churn during clean Stripe-linked cutovers sits between 0.8% and 1.8%.',
        ],
      },
    ],
    checklistHeading: '6-Step Zero-Churn Substack Exit Checklist',
    checklist: [
      {
        step: 'Step 01',
        title: 'Measure 90-Day Substack Network Paid Attribution',
        detail: 'Open Substack Dashboard -> Stats -> Audience -> Paid Subscribers by Source. Verify whether Substack app/Recommendations drive <25% of new paid revenue before committing to exit.',
      },
      {
        step: 'Step 02',
        title: 'Lock In Your Target Host & Custom Domain DNS',
        detail: 'Pick beehiiv Scale (for automations + Ad Network + 0% fee) or Ghost(Pro) Creator (for deep SEO blog publishing + 0% fee). Set up your primary domain or subdomain and verify SPF, DKIM, and DMARC records.',
      },
      {
        step: 'Step 03',
        title: 'Import Archive Posts & Set Up 301 URL Redirects',
        detail: 'Import your Substack RSS/ZIP archive so every old essay renders on your new URL structure. If you used a custom domain on Substack, map matching /p/<slug> slugs so zero Google SEO backlinks break.',
      },
      {
        step: 'Step 04',
        title: 'Connect Your Identical Stripe Account & Import Paid Members',
        detail: 'Link the exact Stripe account connected to Substack inside beehiiv or Ghost. Run the native paid-subscription import tool so active cards transfer silently without forcing checkout re-entry.',
      },
      {
        step: 'Step 05',
        title: 'Disable Substack Paid Billing & Pause Duplicate Sends',
        detail: 'Coordinate cutover on a quiet Tuesday morning: verify imported Stripe subscriptions show active on the new host, then disconnect Substack paid billing so zero subscribers get double-charged.',
      },
      {
        step: 'Step 06',
        title: 'Leave a Permanent Forwarding Post on Your Old Substack URL',
        detail: 'Keep the free Substack profile live with a pinned post linking to your new domain so legacy Substack app readers and old bookmarks continue flowing to your owned site.',
      },
    ],
    whoShouldSkip: [
      'Skip leaving Substack if your publication is 100% free forever with zero paid plans and zero need for email automation sequences: Substack’s $0/mo free hosting beats paying $42–$378/mo.',
      'Skip leaving Substack if your gross paid MRR is still below $420/mo (~53 paid readers at $8/mo): Substack’s 10% cut costs less than beehiiv Scale until you pass $420/mo.',
      'Skip leaving Substack if your Substack Analytics prove that 40%+ of your new paid subscribers arrive organically from Substack Notes every single month (re-evaluate once gross fees pass $1,000/mo).',
    ],
    relatedLinks: [
      { href: '/substack-calculator/', label: 'Interactive Substack 10% Break-Even Calculator' },
      { href: '/compare/beehiiv-vs-substack/', label: 'beehiiv vs Substack (1k–100k Comparison)' },
      { href: '/compare/ghost-vs-substack/', label: 'Ghost vs Substack 0% vs 10% Math' },
      { href: '/compare/kit-vs-substack/', label: 'Kit vs Substack 0.6% vs 10% Fee Math' },
      { href: '/tiers/10000-subscribers/', label: '10,000 Subscribers 8-ESP Cost Table' },
    ],
    faqs: [
      { q: 'What is the exact break-even MRR between Substack and beehiiv Scale?', a: 'At <=2,500 total subscribers, beehiiv Scale annual costs $42/mo, so break-even is $420/mo gross paid MRR. At 10,000 total subscribers ($85/mo annual), break-even is $850/mo paid MRR. Above those numbers, beehiiv saves cash every month.' },
      { q: 'Does Substack keep my subscribers if I move to beehiiv or Ghost?', a: 'No. Substack allows full CSV export of free and paid subscriber emails at any time, and you control your Stripe account directly.' },
      { q: 'Will my readers get double-billed during a Stripe migration off Substack?', a: 'Not when you follow the native Stripe import workflow inside beehiiv or Ghost: both tools detect existing Stripe subscription IDs and transfer management rather than creating duplicate recurring invoices.' },
      { q: 'Is Ghost(Pro) or beehiiv better after leaving Substack?', a: 'Choose beehiiv if you want built-in Ad Network sponsorships, Boosts paid growth, and visual email automations at lower cost above 5k readers. Choose Ghost(Pro) if long-form Google SEO publishing and custom open-source site design are your primary growth engine.' },
    ],
  },
  {
    slug: 'migrating-from-mailchimp-without-hurting-deliverability',
    title: 'Migrate Off Mailchimp Without Hurting Opens (2026 Plan)',
    description:
      '14-day Mailchimp migration playbook for 2026: SPF/DKIM/DMARC setup, suppression list preservation, and staged domain warmup to hold 40%+ opens.',
    headline: 'Migrating From Mailchimp Without Hurting Deliverability: The 14-Day 2026 Warmup Playbook',
    kicker: 'Playbook 03 · Deliverability Engineering · Q4 2026',
    readTimeMinutes: 8,
    targetSavingsLabel: 'Preserve 98%+ inbox placement while cutting bills 54%–80%',
    primaryCtaHref: '/?subs=25000',
    primaryCtaLabel: 'Compare Your Target ESP Savings Live →',
    affiliateCtaSlug: 'mailerlite',
    affiliateCtaLabel: 'Start Clean Migration on MailerLite ↗',
    firstThreeLinesProof:
      'Switching off Mailchimp saves $1,392 to $2,052/yr at 10,000 subscribers and $3,180 to $6,180/yr at 25,000–50,000 subscribers, yet blasting 100% of your list on Day 1 from a new ESP frequently drops Gmail open rates from 42% down to 19% inside 48 hours. Executing this 14-day authentication and engagement-tiered warmup sequence keeps spam complaints under 0.08% (well below Google/Yahoo’s 0.30% ceiling) and protects full inbox placement.',
    uniqueIntro:
      'The number-one reason teams keep paying Mailchimp $215 to $1,190/mo long after they know it is overpriced is deliverability fear: nobody wants to migrate 25,000 subscribers to beehiiv, Kit, MailerLite, or Brevo and watch open rates collapse into the Gmail Spam folder. That fear is completely preventable. Mailbox providers (Gmail, Yahoo, Microsoft 365) do not punish ESP switches; they punish sudden unauthenticated volume spikes mailed to cold 180-day non-openers. By configuring strict SPF/DKIM/DMARC alignment, importing your Mailchimp Unsubscribed and Cleaned lists directly into the new ESP’s suppression ledger, and warming your domain across four engagement tiers over 14 days, open rates frequently finish 3% to 6% higher than they were on Mailchimp.',
    table: {
      caption: '14-Day Staged Engagement Warmup Schedule (Example: 25,000-Subscriber List)',
      headers: [
        'Warmup Window',
        'Target Segment',
        'Share of List',
        'Send Volume',
        'Target Open Rate',
        'Max Spam Complaint Gate',
      ],
      rows: [
        ['Days 1–3', 'Hyper-Engaged (Opened or Clicked in last 14–30 days)', '20%', '5,000', '>= 55%', '< 0.04%'],
        ['Days 4–6', 'Core Engaged (Opened in last 60 days)', '40%', '10,000', '>= 45%', '< 0.06%'],
        ['Days 7–10', 'Active Base (Opened in last 90 days + recent signups)', '70%', '17,500', '>= 38%', '< 0.08%'],
        ['Days 11–14', 'Full Clean List (Opened in last 180 days; exclude ghosts)', '100% clean', '22,000', '>= 34%', '< 0.10%'],
        ['Never Migrate', 'Unsubscribed + Cleaned Bounces + 365-Day Non-Openers', 'Suppress', '0 (Blocked)', 'N/A', '0.00%'],
      ],
    },
    codeHeading: 'Mandatory 2026 DNS Authentication & Google/Yahoo Bulk Sender Thresholds',
    codeBlock: `# Verify ALL 3 DNS records BEFORE sending Campaign #1 on your new ESP:
1. Custom Sending Subdomain (Recommended): mail.yourdomain.com
2. SPF TXT Record:  v=spf1 include:<new-esp-spf> ~all  (stay <= 10 DNS lookups!)
3. DKIM CNAME/TXT:  2048-bit DKIM keys published & Verified in new ESP dashboard
4. DMARC TXT Record (_dmarc.yourdomain.com):
   v=DMARC1; p=quarantine; pct=100; rua=mailto:dmarc@yourdomain.com

# Hard 2026 Gmail / Yahoo Bulk Sender Compliance Gates (>5,000 emails/day):
- Google Postmaster Tools spam rate:  MUST stay < 0.10% (hard penalty at >= 0.30%)
- One-Click Unsubscribe Header:       RFC 8058 List-Unsubscribe-Post required
- Hard Bounce Rate on First 3 Sends:  MUST stay < 0.50% (clean stale CSV first!)`,
    sections: [
      {
        heading: '1. Export Four Separate CSVs From Mailchimp (Never One Combined Dump)',
        paragraphs: [
          'The single deadliest migration mistake is exporting your entire Mailchimp Audience as one CSV and uploading it straight into your new ESP. Doing so mixes active readers with unsubscribed opt-outs, hard-bounced Cleaned addresses, and 2-year-dead ghosts, triggering an instant >2% bounce rate and 0.4% spam complaint spike on your very first broadcast.',
          'Before closing Mailchimp, build and export four strictly isolated CSV files: (1) Subscribed & Engaged 0–30 days, (2) Subscribed & Engaged 31–90 days, (3) Subscribed & Engaged 91–180 days, and (4) Suppression Master (all Unsubscribed + Cleaned + Spam-complained addresses). Upload File 4 exclusively into your new ESP’s Global Suppression / Do-Not-Email list FIRST, before importing a single active subscriber. That guarantees zero accidentally re-emailed opt-outs.',
        ],
      },
      {
        heading: '2. Leave 365-Day Non-Openers Behind (Instant 15%–25% Bill Cut)',
        paragraphs: [
          'Because Apple Mail Privacy Protection (MPP) pre-fetches tracking pixels, rely on a combined engagement filter inside Mailchimp: Last Click Date OR Last Open Date within 180 days, OR Signup Date within 90 days. Subscribers who have neither opened nor clicked in 12+ months generate near-zero revenue while dragging down Gmail domain reputation and inflating your new ESP’s pricing tier.',
          'Leaving 4,000 dead 365-day ghosts behind on a 25,000-subscriber migration immediately saves $40 to $150/mo on your new ESP tier while lifting your first-month open rate by 5 to 9 percentage points, signaling to Gmail’s spam filters that your new sending infrastructure is wanted.',
        ],
      },
      {
        heading: '3. Authenticate DKIM, DMARC, and Google Postmaster Tools Before Day 1',
        paragraphs: [
          'Never send your first migrated broadcast from a shared default sender domain or an unverified Gmail/Yahoo From address. Publish your new ESP’s 2048-bit DKIM records and custom return-path CNAME in Cloudflare or your DNS host, verify DMARC alignment (`p=none` minimum during week one, moving to `p=quarantine`), and register your sending domain inside Google Postmaster Tools (postmaster.google.com).',
          'Check Google Postmaster Tools 24 hours after every warmup send during Days 1–14. If Domain Reputation stays High and User-Reported Spam stays below 0.08%, advance cleanly to the next volume tier. If spam complaints tick above 0.15%, pause expansion for 48 hours and restrict sends to 30-day engaged clickers until metrics stabilize.',
        ],
      },
      {
        heading: '4. Redirect Signup Forms, API Webhooks & Automations in Parallel',
        paragraphs: [
          'Run Mailchimp and your new ESP in parallel for 10 to 14 days so zero inbound leads fall through the cracks. On Day 1, recreate your highest-value welcome automation and swap every website opt-in form, Stripe webhook, and Zapier trigger to push new leads into your new ESP. Keep Mailchimp running only to finish mid-flight welcome drips for subscribers who entered before Day 1.',
          'Once Day 14 warmup completes and your new ESP holds stable open rates across 100% of your clean active list, export one final Mailchimp unsubscribe delta CSV (covering Days 1–14), upload it to your new ESP suppression list, verify zero remaining active forms point to Mailchimp, and cancel your Mailchimp subscription 72 hours before renewal.',
        ],
      },
    ],
    checklistHeading: '8-Step Zero-Drop Mailchimp Migration Execution Checklist',
    checklist: [
      {
        step: 'Step 01',
        title: 'Inventory Active Forms, Zapier Triggers & Store Integrations',
        detail: 'List every website embed, popup tool, Shopify/Stripe webhook, and Calendly/Typeform sync currently pushing leads into Mailchimp so nothing breaks during cutover.',
      },
      {
        step: 'Step 02',
        title: 'Export 4 Segmented CSVs + Master Suppression CSV',
        detail: 'Separate 0–30d, 31–90d, 91–180d active openers, and export a complete Unsubscribed + Cleaned CSV. Leave 365-day non-openers archived in local cold storage.',
      },
      {
        step: 'Step 03',
        title: 'Publish SPF, 2048-Bit DKIM & DMARC DNS Records',
        detail: 'Verify all DNS records show green inside your new ESP (beehiiv, Kit, MailerLite, or Brevo) and confirm SPF lookup count remains <= 10.',
      },
      {
        step: 'Step 04',
        title: 'Register Sending Domain in Google Postmaster Tools',
        detail: 'Add your root domain and sending subdomain to Google Postmaster Tools so you can monitor daily Gmail spam complaint rate (<0.10%) and domain reputation.',
      },
      {
        step: 'Step 05',
        title: 'Import Suppression List FIRST, Then Active Segments',
        detail: 'Upload Mailchimp’s Unsubscribed + Cleaned addresses to your new ESP’s Global Suppression list before importing active subscribers.',
      },
      {
        step: 'Step 06',
        title: 'Rebuild Core Welcome Drip & Swap Live Opt-In Forms',
        detail: 'Point all live signup forms and checkout webhooks to the new ESP on Day 1 so new high-intent subscribers immediately reinforce positive domain engagement.',
      },
      {
        step: 'Step 07',
        title: 'Execute the 14-Day 20% -> 40% -> 70% -> 100% Warmup Ramp',
        detail: 'Send your strongest plain-text or high-reply issue to your 0–30d hyper-engaged cohort first, stepping up volume only while spam complaints stay <0.10% and hard bounces stay <0.50%.',
      },
      {
        step: 'Step 08',
        title: 'Sync Final 14-Day Unsubscribe Delta & Cancel Mailchimp',
        detail: 'Export any unsubscribes recorded inside Mailchimp during the 14-day overlap, import them as suppressed in the new ESP, and cancel Mailchimp 72 hours before renewal.',
      },
    ],
    whoShouldSkip: [
      'Skip executing a migration inside the 21 days leading up to Black Friday/Cyber Monday or your biggest annual product launch: keep sending on your warmed domain until the launch finishes, then migrate immediately afterward.',
      'Skip a 14-day gradual warmup only if your entire active list is under 1,500 subscribers: below 1,500 emails per send, modern shared ESP IP pools handle full-list clean sends on Day 1 once SPF/DKIM/DMARC are verified.',
      'Skip self-hosted Amazon SES migration unless you have an engineer who can configure SNS bounce/complaint webhooks and monitor dedicated IP warmup tables.',
    ],
    relatedLinks: [
      { href: '/compare/mailchimp-vs-mailerlite/', label: 'Mailchimp vs MailerLite ($1,944/yr Saved)' },
      { href: '/compare/mailchimp-vs-kit/', label: 'Mailchimp vs Kit 3-Year TCO' },
      { href: '/compare/brevo-vs-mailchimp/', label: 'Brevo vs Mailchimp Volume Math' },
      { href: '/platforms/mailerlite/', label: 'MailerLite 2026 Pricing Breakdown' },
      { href: '/playbooks/mailchimp-unsubscribed-contact-trap/', label: 'Mailchimp Unsubscribed Contact Trap' },
    ],
    faqs: [
      { q: 'Will my open rates drop permanently when I leave Mailchimp?', a: 'No. When you authenticate DKIM/DMARC, exclude 365-day ghosts, and warm over 14 days starting with 30-day openers, most newsletters see equal or 3%–6% higher inbox placement within three weeks.' },
      { q: 'Should I run an email verification tool like ZeroBounce before importing?', a: 'Yes for any segment that has not opened in 90–180 days or has not been emailed in 60+ days. Cleaning 10,000 risky addresses costs ~$50–$70 one-time and keeps Day-1 hard bounces under 0.3%.' },
      { q: 'Should I use a new sending subdomain when migrating off Mailchimp?', a: 'Using a clean subdomain like mail.yourdomain.com isolates marketing reputation from your root corporate workspace email (Google Workspace/Microsoft 365) while still inheriting root domain DMARC alignment.' },
      { q: 'How much overlap budget should I plan for a Mailchimp migration?', a: 'Budget 1 overlapping month on your new ESP ($15–$240) so you never rush DNS propagation, automation testing, or the 14-day warmup ramp.' },
    ],
  },
  {
    slug: 'klaviyo-active-profile-pricing-audit',
    title: 'Klaviyo Active Profile Pricing & Cleanup Guide (2026)',
    description:
      '2026 Klaviyo active profile pricing guide: beat mandatory auto-upgrades, avoid 10x send walls, and cut Shopify Klaviyo invoices 25%–40% via suppression.',
    headline: 'Klaviyo Active Profile Pricing (2026): Cut Shopify Invoices by 25%–40% Without Losing Order History',
    kicker: 'Playbook 04 · E-Commerce Cost Control · Q4 2026',
    readTimeMinutes: 8,
    targetSavingsLabel: '$1,440–$4,440/yr retained on Klaviyo',
    primaryCtaHref: '/?subs=25000',
    primaryCtaLabel: 'Compare Klaviyo vs 7 Other ESPs Live →',
    affiliateCtaSlug: 'klaviyo',
    affiliateCtaLabel: 'Inspect Official Klaviyo Tiers ↗',
    firstThreeLinesProof:
      'Verified across 2026 Klaviyo Email tiers ($150/mo at 10k, $400/mo at 25k, $720/mo at 50k, $1,420/mo at 100k): Klaviyo’s active-profile auto-upgrade enforcement bills every non-suppressed Shopify guest buyer and dormant lead synced into your account. Suppressing (never deleting) 25%–35% unengaged profiles before renewal routinely cuts a 50,000-profile store from $720/mo down to $600/mo or $500/mo (-$1,440 to -$2,640/yr) while keeping 100% of historical order LTV intact.',
    uniqueIntro:
      'Klaviyo changed the rules for e-commerce billing in 2025 and 2026 by shifting from flexible grace warnings to automatic profile-based tier upgrades. The moment your Shopify, WooCommerce, or Meta Lead Ad connector pushes your Active Profile count 1 record past your tier ceiling (even if those profiles never opted into marketing emails), Klaviyo automatically upgrades your monthly subscription to the next bracket. Worse, Klaviyo offers 0% standard annual prepay discount on self-serve SMB tiers and enforces a strict 10x monthly email send cap. This guide gives e-commerce operators the exact segment logic to cut Klaviyo spend by 25%–40% safely, plus the hard revenue threshold where staying on Klaviyo stops making financial sense.',
    table: {
      caption: '2026 Klaviyo Active Profile Suppression Savings (30% Typical Shopify Profile Bloat Removed)',
      headers: [
        'Raw Synced Profiles',
        'Bloated Klaviyo Bill',
        'Clean Active (-30%)',
        'Post-Suppression Tier',
        'Monthly Savings',
        'Annual Cash Saved',
      ],
      rows: [
        ['15,000', '$270/mo ($3,240/yr)', '10,500 -> 10,000', '$150/mo ($1,800/yr)', '$120/mo', '$1,440/yr'],
        ['25,000', '$400/mo ($4,800/yr)', '17,500 (20k tier)', '$375/mo (15k: $270)', '$25–$130/mo', '$300–$1,560/yr'],
        ['50,000', '$720/mo ($8,640/yr)', '35,000 (40k tier)', '$600/mo ($7,200/yr)', '$120/mo', '$1,440/yr'],
        ['75,000', '$1,050/mo ($12,600/yr)', '52,500 -> 50,000', '$720/mo ($8,640/yr)', '$330/mo', '$3,960/yr'],
        ['100,000', '$1,420/mo ($17,040/yr)', '70,000 (75k tier)', '$1,050/mo ($12,600/yr)', '$370/mo', '$4,440/yr'],
      ],
    },
    codeHeading: 'Klaviyo Monthly Auto-Suppression Segment Rules (Copy-Ready Logic)',
    codeBlock: `Segment Name: [BILLING HYGIENE] Safe to Bulk Suppress (Monthly Run)

Condition Group 1 (Unopted Non-Buyers & Dead Ghosts):
  - Person is NOT suppressed for email
  - AND Created at least 180 days ago
  - AND Opened Email ZERO times in the last 180 days
  - AND Clicked Email ZERO times in the last 180 days
  - AND Placed Order ZERO times in the last 365 days
  - AND Active on Site ZERO times in the last 180 days

Condition Group 2 (Hard/Repeated Soft Bounces & Never-Consent Guests):
  - OR Bounced Email >= 3 times overall
  - OR (Consent Status != Subscribed AND Placed Order ZERO times in last 180 days)

ACTION: Profiles -> Manage Segment -> Suppress Current Members (NEVER click Delete!)
THEN:   Billing -> Plans -> Manually step down to lower Active Profile tier before renewal!`,
    sections: [
      {
        heading: '1. Active Profiles vs Subscribed Contacts: Why Shopify Stores Overpay by 30%',
        paragraphs: [
          'Every time a shopper completes a guest checkout on Shopify or starts a checkout without ticking the Email me with news and offers box, Shopify pushes that customer record into Klaviyo as an Active Profile. Unless you explicitly suppress non-subscribed profiles, Klaviyo counts them toward your billable profile ceiling forever, even though you cannot legally send them promotional campaigns.',
          'Add 12 months of spin-to-win popup entries, bots, fake discount-code emails, and one-time Q4 holiday buyers who never opened a single email after December, and 30% to 45% of a typical Shopify store’s Klaviyo bill funds unmonetizable dead profiles. Running our monthly suppression segment recovers $1,440 to $4,440/yr immediately with zero revenue loss.',
        ],
      },
      {
        heading: '2. Suppress vs Delete: Why Deleting Profiles Destroys Klaviyo LTV Data',
        paragraphs: [
          'Klaviyo gives you two removal buttons: Suppress and Delete. Never click Delete to reduce your Klaviyo invoice. Permanently deleting a customer profile strips their historical orders, AOV, and attribution events out of your Klaviyo revenue reports and predictive analytics.',
          'Bulk Suppression achieves the exact same $0/mo billing reduction immediately while retaining 100% of that person’s past purchase history in your dashboard. Even better, if a suppressed former customer returns to your Shopify store six months later and opts into a back-in-stock form or places a new opted-in order, Klaviyo automatically unsuppresses them and resumes flows cleanly.',
        ],
      },
      {
        heading: '3. Managing Klaviyo’s 10x Monthly Email Send Ceiling During Q4 BFCM',
        paragraphs: [
          'Aggressive profile suppression introduces one subtle counter-trap: Klaviyo calculates your monthly email send cap strictly as 10x your Active Profile tier. If you suppress your account from 50,000 profiles ($720/mo, 500,000 monthly sends) down to 30,000 profiles ($500/mo, 300,000 monthly sends), you save $220/mo during January through October, but if your marketing team sends 14 BFCM blasts in November (420,000 emails), you will collide with the 300,000-email send wall.',
          'The optimal e-commerce strategy is seasonal tier flexing: keep your Klaviyo tier lean at 10x-matched engaged volume for 10 months of the year, and send BFCM campaigns strictly to 90-day engaged segments (not full cold lists) so you stay under 10 sends per active profile while driving higher inbox placement during Gmail’s strictest November filtering.',
        ],
      },
      {
        heading: '4. The 30x ROI Gate: When to Leave Klaviyo Entirely',
        paragraphs: [
          'Apply a strict financial test every quarter: divide your Klaviyo Flow-Attributed Monthly Revenue (excluding broad 5-day open-attribution fluff; measure Click-Attributed flow revenue!) by your monthly Klaviyo bill. A healthy Shopify store paying $400/mo at 25,000 profiles should see at least $12,000/mo in genuine Klaviyo-attributed revenue (30x ROI).',
          'If your business is a SaaS product, B2B newsletter, agency, or low-repeat physical product store where Klaviyo generates less than 10x its monthly fee in click-attributed sales, stop paying $400 to $1,420/mo. Migrating a 25,000-subscriber list to MailerLite ($134/mo annual), beehiiv ($163/mo annual), or Brevo ($80/mo annual for 4x/mo sends) cuts $2,844 to $3,840/yr off your P&L immediately.',
        ],
      },
    ],
    checklistHeading: '6-Step Monthly Klaviyo Billing Hygiene & Downgrade Playbook',
    checklist: [
      {
        step: 'Step 01',
        title: 'Run a 3-Email Sunset Re-Engagement Flow First',
        detail: 'Before suppressing 150-day non-openers, send an automated 2-email plain-text Still want updates? flow with a 15% winback code. Keep anyone who clicks; tag everyone else Sunset_Ready.',
      },
      {
        step: 'Step 02',
        title: 'Build the Safe-to-Suppress Hygiene Segment',
        detail: 'Copy the exact 180-day zero-open + 365-day zero-order + hard-bounce segment logic above and confirm VIP repeat buyers are explicitly excluded.',
      },
      {
        step: 'Step 03',
        title: 'Execute Bulk Suppression 72 Hours Before Billing Renewal',
        detail: 'Open the hygiene segment -> Manage Segment -> Suppress Current Members. Never click Delete so Shopify order analytics stay intact.',
      },
      {
        step: 'Step 04',
        title: 'Step Down Your Active Profile Tier Manually',
        detail: 'Check Account -> Billing -> Email Plan right after suppression completes and manually select the lower Active Profile bracket before your renewal timestamp.',
      },
      {
        step: 'Step 05',
        title: 'Trim SMS & MMS Credit Waste Separately',
        detail: 'Review SMS click-through rates and MMS (3x credit cost) usage. Switching unnecessary MMS images back to plain SMS cuts Klaviyo SMS bills by 40%–65% immediately.',
      },
      {
        step: 'Step 06',
        title: 'Verify Your 30x Click-Attributed ROI Gate Quarterly',
        detail: 'If click-attributed flow revenue falls below 10x your monthly Klaviyo spend, benchmark MailerLite, Brevo, and beehiiv on MailTierLab and plan a clean exit.',
      },
    ],
    whoShouldSkip: [
      'Skip aggressive profile suppression on brand-new stores under 2,500 active profiles ($60/mo): focus your energy on traffic acquisition and core abandoned-cart flows rather than saving $15/mo.',
      'Skip suppressing high-LTV seasonal buyers (annual holiday gift buyers or yearly replenishment customers) using a 180-day rule: extend the zero-order guard window to 400 days so you do not mute annual repeat buyers.',
      'Skip leaving Klaviyo if your store generates $50k+/mo on Shopify and Klaviyo click-attributed automated flows drive 20%–35% of gross revenue: saving $300/mo on a cheaper ESP while losing $4,000/mo in automated cart recovery is a losing trade.',
    ],
    relatedLinks: [
      { href: '/platforms/klaviyo/', label: 'Full 2026 Klaviyo Pricing (500–250k)' },
      { href: '/compare/mailchimp-vs-klaviyo/', label: 'Mailchimp vs Klaviyo 2026 DTC Comparison' },
      { href: '/tiers/25000-subscribers/', label: '25,000 Subscribers 8-ESP Comparison' },
      { href: '/tiers/50000-subscribers/', label: '50,000 Subscribers 8-ESP Comparison' },
      { href: '/?subs=50000', label: 'Run Live 50k ESP Cost Simulation' },
    ],
    faqs: [
      { q: 'Does Klaviyo automatically downgrade my bill after I suppress 10,000 profiles?', a: 'No. Klaviyo enforces automatic UPGRADES when active profiles spike, but you must manually select the lower billing tier inside Account -> Billing before your renewal date after running bulk suppression.' },
      { q: 'What happens if a suppressed customer places a new Shopify order later?', a: 'Their order data still syncs to Klaviyo cleanly. If they opt into marketing at checkout or via a signup form, Klaviyo automatically unsuppresses the profile and restores marketing eligibility.' },
      { q: 'Why does Klaviyo charge for people who never opted into email marketing?', a: 'Klaviyo prices on total Active Profiles stored in its customer data platform, regardless of email consent status, unless those profiles are explicitly moved to Suppressed status.' },
      { q: 'Can I turn off Klaviyo’s automatic plan upgrades in 2026?', a: 'Klaviyo’s self-serve billing policy enforces auto-upgrades when you exceed your tier ceiling or offers a restricted flexible-sending mode; scheduling monthly suppression 72 hours before renewal is the only reliable guardrail.' },
    ],
  },
];

export function getPlaybookBySlug(slug: string): PlaybookRecord | undefined {
  return PLAYBOOKS.find((p) => p.slug === slug);
}
