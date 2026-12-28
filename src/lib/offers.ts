/**
 * Single source of truth for the service ladder and pricing.
 *
 * Every page that shows a price reads from here so the numbers can never drift.
 * If a price changes, change it ONCE, here.
 *
 * ⚠️ THE LADDER CHANGED ON 2026-08-16. READ THIS BEFORE RE-ADDING ANYTHING.
 *
 * From 2026-07-14 to 2026-08-16 the second tier was an "Implementation Sprint",
 * sold as done-for-you: "I make the changes the audit identified." That tier is
 * GONE, and it is not coming back. Hami does not take execution work: not as a
 * pricing decision but as a business one. Execution carries unbounded scope, makes
 * revenue a function of his own hours, and is the thing that stops this practice
 * from serving ten clients a month instead of two.
 *
 * It is also unnecessary. Anyone who has a website already has someone who edits
 * it. The product is therefore not "I will change your site" but "here is a
 * change list your developer can ship without asking a single question."
 *
 * ⚠️ SO: NEVER let copy anywhere say done-for-you, "I implement", "I make the
 * changes", or "have me do it for you". That is a promise the practice will not
 * keep, and a client who pays $4,500 expecting execution is entitled to it.
 *
 * The `monitor` tier (added 2026-07-17) is the OPTIONAL ongoing step: monthly
 * monitoring + advisory on a fixed 6–12 month term, offered only AFTER the plan.
 * Positioning rule: it is never required to get started, and it is term-limited (not
 * open-ended). Copy must say "no retainer to get started / optional ongoing monitoring",
 * NOT the old absolute "no retainer, not a subscription," which now contradicts it.
 *
 * ⚠️ PRICING BECAME CALL-GATED ON 2026-09-08. READ THIS BEFORE PRINTING A PRICE.
 *
 * The self-serve $1,500 checkout (live since 2026-07-28) produced zero direct
 * signups. A CRO expert and a founder-advisor independently reviewed the funnel
 * and both said the same thing: showing the exact price upfront, before a
 * visitor has talked to anyone, was killing conversion. Hami's decision: every
 * price on the site is now disclosed on a call rather than published, and every
 * pricing CTA points to booking a call (or, failing that, the free checker)
 * instead of straight to Stripe checkout.
 *
 * The raw price fields above (`price`, `priceUSD`, `actionPlan.price`,
 * `priceWithCurrency`, etc.) are NOT deleted: they still back Stripe checkout
 * amounts and schema.org Offer nodes, which need a real number regardless of
 * what the page shows a visitor. What changed is which constants pages should
 * RENDER as visible copy. Use the new display constants below
 * (`AUDIT_PRICE_DISPLAY`, `ACTION_PLAN_PRICE_DISPLAY`) and the new CTA
 * constants (`BOOKING_URL`, `AUDIT_CTA_LABEL`) for anything a visitor reads.
 * Do not reintroduce a dollar figure into visible copy without a new,
 * equally explicit decision from Hami reversing this one.
 */

/*
 * ⚠️ NO PRICES ANYWHERE, decided by Hami 2026-11-10. READ THIS FIRST.
 *
 * No dollar figure for any HamiTahm service may appear in visible copy, meta
 * tags, llms.txt or schema.org (no Offer price, no priceRange). The raw `price`
 * fields below now hold display text, not numbers, so no page can print one by
 * accident. Stripe amounts live in Stripe, not here. Market ranges for OTHER
 * providers (agency retainers, tool subscriptions) are not our price and may
 * stay where they are clearly labelled as such.
 */
export const OFFERS = {
  checker: {
    name: "Free AI Visibility Checker",
    price: "Free",
    href: "/ai-visibility/ai-visibility-checker/",
    role: "The no-cost entry point.",
  },
  /*
   * WHAT SITS WHERE (confirmed in Hami's brief, 2026-12-28). The audit INCLUDES the
   * findings and a prioritized action plan. The `actionPlan` tier below keeps its
   * public name and URL, but what it adds is the detailed page-by-page roadmap, and
   * it is optional. Never write that a buyer has to pay for the second step to get
   * priorities. The client's team implements in both cases.
   */
  audit: {
    name: "AI Visibility Audit",
    price: "Scoped on a free call",
    priceNote: "One-time, no retainer",
    /**
     * USD price for visitors outside Canada, added 2026-08-29 alongside
     * src/proxy.ts and src/lib/currency.ts. This is a REAL price backed
     * by its own Stripe Payment Link (checkoutUrlUSD below), not a display-only
     * conversion of the CAD figure.
     *
     * ⚠️ THIS IS NOT AN FX CONVERSION AND NEVER SHOULD BE. Hami's explicit
     * instruction: $1,500 USD flat, deliberately HIGHER than the $1,500
     * price in absolute terms: non-Canada visitors are charged more, not an
     * equivalent-value conversion of the CAD price. Do not "fix" this back
     * down to a converted figure (an earlier draft of this file briefly had
     * $1,100 USD as a converted amount; that was wrong and was corrected
     * same-day). If the upcharge amount ever changes, that's a deliberate
     * pricing decision to get explicitly, not a rate to recalculate.
     */
    priceUSD: "Scoped on a free call",
    priceNoteUSD: "One-time, no retainer",
    href: "/ai-visibility/ai-visibility-audit/",
    role: "Where AI engines cite you, where they don't, and a prioritized list of what to change first.",
    /**
     * What the audit covers, in the buyer's words. Kept here so the pages can't drift
     * from each other the way the platform count once did.
     *
     * ⚠️ THE PROMPT COUNT IS PUBLISHABLE, THE METHOD IS NOT. "30 prompts" is scope:
     * it tells a buyer what they are getting. How those 30 are chosen, and how many
     * times each is re-run to separate a real pattern from model variance, is the
     * mechanism and stays private. Same rule as citation-study.ts: publish the
     * outcome, never the mechanism.
     */
    scope: {
      promptCount: 30,
      promptCountWord: "thirty",
      contentGap: true,
    },
    /**
     * Live Stripe Payment Link: self-serve checkout (added 2026-07-28,
     * moved to its own Stripe sub-account 2026-08-28).
     *
     * As of 2026-08-28 this runs under a dedicated "Hami Tahm" Stripe account
     * (linked under the same Houmse Inc organization: same legal entity and
     * payout bank account, but its own product catalog, balance and card
     * statement descriptor). The statement descriptor is now "HAMI TAHM", not
     * "HOUMSE INC"; the Stripe confirmation message reflects this. The old
     * link under the Houmse Inc account (fZucN7fEFaYf3GAdrF00001) has been
     * deactivated; do not resurrect it.
     *
     * The checkout collects the buyer's website URL and their target queries as
     * required custom fields; without both, a paid order can't be started.
     */
    checkoutUrl: "https://buy.stripe.com/5kQ5kF78Y6ZJaj81TteQM00",
    /**
     * USD counterpart of checkoutUrl, added 2026-08-29. Same product, same
     * account, a second real Price object ($1,500 USD, a deliberate flat
     * upcharge for non-Canada visitors; see priceUSD above) with its own
     * Payment Link, same custom fields and confirmation message pattern. Do
     * NOT point this at checkoutUrl with a query param or rely on Stripe's
     * Adaptive Pricing conversion for the CAD link instead: that would let
     * Stripe charge a live-converted amount that can drift from the
     * `priceUSD` figure shown on the page, which is exactly the "number on
     * the page doesn't match what you were charged" problem this exists to
     * avoid. Read via src/lib/currency.ts, never directly, so a page can't
     * show the CAD link to a USD visitor by accident.
     */
    checkoutUrlUSD: "https://buy.stripe.com/7sYcN764U2Jt4YOfKjeQM02",
  },
  /*
   * Renamed from `implementation` on 2026-08-16, the key too, deliberately. A key
   * called `implementation` on a product that contains no implementation is exactly
   * the drift the rest of this file exists to prevent, and TypeScript catches every
   * missed reference at build time, so the rename is cheap.
   *
   * The URL stays /ai-visibility/implementation/ on purpose. It has inbound links and
   * crawl history, and changing it would trade a real asset for a tidier slug.
   */
  actionPlan: {
    name: "AI Visibility Action Plan",
    price: "Scoped to your business",
    /** Use this in prose. See PRICE DISPLAY RULE below. */
    priceWithCurrency: "Scoped to your business",
    priceNote: "Fixed scope: the audit fee is credited toward it",
    /**
     * Why $4,500 is a floor, not the number everyone pays: the final scope (and
     * therefore the final price) depends on the client's traffic volume, industry,
     * and site size, not a flat rate. Added 2026-08-30 so "From $4,500" stops
     * reading as a bait price. Use this alongside priceNote in prose that explains
     * the number rather than just displaying it (FAQs, not short card taglines).
     */
    priceScalesWith: "your traffic volume, industry, and site size",
    href: "/ai-visibility/implementation/",
    role: "An optional page-by-page roadmap that turns the audit's priorities into tasks for your team.",
    duration: "Up to 30 days",
  },
  /*
   * ⚠️ MONITORING IS DELIBERATELY UNPRICED, changed 2026-08-16. Do not "fix" this
   * by putting a number back without being asked.
   *
   * It used to publish "From $2,500/mo". That number was wrong for this ladder and
   * was quietly costing conversions: a buyer whose whole engagement is $1,500 plus
   * $4,500 reads $2,500/month as a different product for a different company, and
   * stops reading. It is also the one tier whose real cost genuinely varies with the
   * number of engines, prompts and competitors tracked, so a single "From" figure
   * was never going to be honest across cases.
   *
   * Every OTHER price on this site stays published; that is a deliberate position
   * and this is the single exception, not a softening of it. The audit and the
   * action plan are the things a stranger needs to price without talking to anyone.
   * Monitoring only ever gets discussed with someone who has already worked with us
   * and whose scope is therefore known.
   */
  monitor: {
    name: "AI Visibility Monitoring & Advisory",
    price: "Contact us",
    /** Kept for API symmetry with the other tiers; no currency to append. */
    priceWithCurrency: "Contact us",
    priceNote: "Optional: a fixed 6–12 month term, only after the action plan",
    href: "/contact/",
    role: "Optional and ongoing: I track your citations, watch competitors, and keep you visible as models retrain.",
    duration: "6–12 months",
    /** Use this in prose instead of `${duration} term`; see the rule below. */
    durationPhrase: "a fixed 6–12 month term",
  },
} as const;

/**
 * PRICE DISPLAY RULE: read before writing `{OFFERS.x.price} CAD`
 *
 * On the live hub page these rendered with the space missing:
 *
 *     From $4,500, fixed scope
 *     From $2,500/moCAD · optional
 *     on a fixed 6–12 monthsterm
 *
 * The JSX source looked correct: `{OFFERS.implementation.price} CAD` with a space.
 * The cause is that an expression and the text beside it are two ADJACENT TEXT NODES,
 * and the separating space survives or dies depending on how the boundary between
 * them is serialised and re-read downstream. A price is the last thing on the site
 * that should depend on that.
 *
 * So: never concatenate a unit onto a price across a JSX expression boundary.
 * Render ONE node, `{OFFERS.implementation.priceWithCurrency}`, and keep the unit
 * inside the constant, where it also stays consistent site-wide.
 *
 * Same reasoning for `durationPhrase`. `{OFFERS.monitor.duration} term` is the same
 * shape of bug.
 */

/**
 * Forward-looking price notice shown on the pricing page.
 *
 * SHAPE IS DELIBERATE: two things it is NOT, and why:
 *
 * 1. NOT "after the first N clients." A client-count trigger publicly advertises how
 *    few clients there are. A date says the same thing about urgency without
 *    disclosing the size of the practice.
 *
 * 2. NOT a struck-through or "official" price. Canada's Competition Act
 *    (ordinary-selling-price rules) prohibits advertising a regular price the business
 *    has not genuinely sold at, in order to make the current price look discounted;
 *    the tests are a volume test (>50% of sales at that price) and a time test (offered
 *    in good faith for a substantial period). Since these rates have not been sold at a
 *    higher price, ANY "was $X, now $Y" framing would fail both. A statement about a
 *    future increase is not an ordinary-selling-price claim at all, so it is clean.
 *
 * ⚠️ THE INCREASE MUST ACTUALLY HAPPEN.
 * An increase notice that quietly slips becomes exactly the false-urgency claim this
 * wording was built to avoid. When October 2026 arrives there are only two valid
 * moves: raise the prices in OFFERS above, or set `active: false` and remove the
 * notice. Do not leave it standing past the date.
 *
 * ⚠️ TURNED OFF 2026-09-08, alongside the call-gated pricing decision above.
 * This notice depends on a published price ("run at the prices shown here")
 * that no longer appears on the page, so it no longer makes sense to show.
 * More importantly: Hami decided to drop this FOMO/urgency framing outright.
 * Zero direct signups from the published $1,500 checkout is not a sign of
 * unmet urgency, it is the opposite: nobody was converting even with a
 * deadline attached. Manufacturing urgency ("rates increase soon") also
 * contradicts the trust-building goal behind book-a-call-first positioning;
 * a visitor who is being asked to trust a consultant enough to get on a call
 * should not simultaneously be pressured by a countdown. `text` is kept
 * (not deleted) in case a genuine, real future increase needs this shape
 * again, but `active` must stay `false` unless Hami explicitly reverses
 * this.
 */
export const PRICING_NOTICE = {
  active: false,
  text: "Rates increase in October 2026. Engagements booked before then run at the prices shown here.",
} as const;

/**
 * The platforms every audit covers. Single source of truth.
 *
 * ⚠️ WHY THIS EXISTS. Roughly a dozen pages said "six AI platforms" while only a
 * couple actually named all six, and /blog/what-is-ai-visibility/ listed five in the
 * body while its own CTA promised six, a reader could count the gap. The count and
 * the names must come from the same place or they drift again.
 *
 * If the audit scope changes, change it HERE and nowhere else. Use
 * `AUDIT_PLATFORM_COUNT_WORD` for prose rather than typing "six".
 */
export const AUDIT_PLATFORMS = [
  "Google AI Overviews",
  "ChatGPT",
  "Gemini",
  "Claude",
  "Microsoft Copilot",
  "Perplexity",
] as const;

export const AUDIT_PLATFORM_COUNT = AUDIT_PLATFORMS.length;
export const AUDIT_PLATFORM_COUNT_WORD = "six";

/**
 * Visitor-facing display copy for prices, added 2026-09-08 alongside the
 * call-gated pricing decision above. These are what pages should RENDER;
 * the raw `price` / `priceUSD` / `priceWithCurrency` fields on OFFERS stay
 * in place for Stripe and schema.org use only.
 */
export const AUDIT_PRICE_DISPLAY = "Scoped to your business, confirmed on a free call";
export const ACTION_PLAN_PRICE_DISPLAY = "Scoped to your business";

/**
 * Single source of truth for the booking destination and its CTA label,
 * added 2026-09-08. Previously duplicated locally in
 * src/app/ai-visibility/ai-visibility-audit/page.tsx; that local copy should
 * be replaced with this import rather than kept as a second definition.
 */
/*
 * 2026-11-15: "Book a call" CTAs go straight to the Cal.com booking page (20-minute
 * AI Visibility Strategy Call, Google Meet, synced to Hami's calendars) instead of the
 * /contact/ form. Fewer steps between "I want to talk" and a booked slot. The contact
 * form stays at CONTACT_PAGE_URL for written enquiries. Do not append
 * ?overlayCalendar=true: it asks visitors to connect their own calendar.
 */
export const BOOKING_URL = "https://cal.com/hamitahm/ai-visibility-call";
export const CONTACT_PAGE_URL = "/contact/";
export const AUDIT_CTA_LABEL = "Book a free call";
