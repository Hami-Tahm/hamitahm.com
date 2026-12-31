import { cta } from "@/lib/cta";
import { COMMERCIAL_REALITY, SITES, STUDY } from "@/lib/citation-study";
import type { Metadata } from "next";
import Link from "next/link";
import { RevealSection } from "@/components/Reveal";
import { HOMECALC_PROOF, HOMECALC_HEADLINE_STAT } from "@/lib/homecalc-proof";
import { SNAPSHOT } from "@/lib/ai-citation-proof";
import { BOOKING_URL, AUDIT_CTA_LABEL, AUDIT_PRICE_DISPLAY } from "@/lib/offers";
import { ShortlistReasons } from "@/components/ShortlistReasons";
import { ZoomableImage } from "@/components/ZoomableImage";
import EngagementFacts from "@/components/EngagementFacts";

// Same file, same alt text, as the full case study
// (src/app/case-studies/homecalc-ai-visibility/page.tsx): the point of
// showing it here too is that a buyer deciding whether to pay shouldn't have
// to leave this page to see the actual screenshot behind the headline number.
const CHART_SRC = "/images/case-studies/homecalc-citation-chart.jpg";
const CHART_ALT = `Bing Webmaster Tools AI Performance console for homecalc.ca, three-month view: AI citations climbing from near-zero in early May 2026 to ${HOMECALC_PROOF.citations} total across ${HOMECALC_PROOF.pagesCited} cited pages, with daily peaks of ${HOMECALC_PROOF.peakPerDay}.`;

/**
 * ⚠️ CALL-GATED SINCE 2026-09-08. The self-serve Stripe checkout produced
 * zero direct signups; a CRO expert and a founder-advisor both flagged
 * showing the exact price upfront as the likely cause (see the 2026-09-08
 * note in src/lib/offers.ts). Every CTA on this page now leads to booking a
 * free call (BOOKING_URL, imported from offers.ts) as the PRIMARY action,
 * not straight to Stripe.
 *
 * (2026-10-03: getAuditPricing() and the Offer price were both removed.)
 * getAuditPricing() was previously called below, but only for the schema.org Offer
 * node's `price`/`priceCurrency`, which needs a real number regardless of
 * what visible copy says. Nothing on this page should render
 * `priceWithCurrency` or `checkoutUrl` as visible text or a button anymore.
 */
const WALKTHROUGH_MINUTES = 60;
const TURNAROUND = "7 business days";

/**
 * Dynamic, not static: the visible price and the JSON-LD Offer below already
 * switch between CAD and USD per visitor (getAuditPricing()); the <title>/
 * <meta description> used to be a hardcoded "$1,500" regardless of which
 * price the same visitor saw in the body and schema. A USD visitor landing
 * from a search snippet that says CAD, then seeing USD everywhere on the
 * page, is exactly the kind of mismatch an AI engine (or a person) treats as
 * a signal something's wrong. Fixed 2026-08-31: metadata now reads the same
 * cookie-derived currency as the rest of the page.
 */
// Search snippet (<=158 chars). Kept separate from any long on-page/schema
// description, which can stay longer. Added 2026-10-03.
const META_DESCRIPTION =
  "An AI visibility audit across Google AI Overviews, ChatGPT, Gemini and Claude (also called an AEO or ChatGPT visibility audit), scoped on a free call.";

export const metadata: Metadata = {
  // Buyers search this deliverable as "ChatGPT visibility audit", "AI search audit"
  // and "AEO audit" as often as "AI visibility audit"; title/description carry the
  // aliases so one page ranks for the whole cluster.
  title: "One-Time AI Visibility Audit for Canada & the US | GEO & AEO",
  description: META_DESCRIPTION,
  alternates: {
    canonical: "https://hamitahm.com/ai-visibility/ai-visibility-audit/",
  },
};

function buildFaqItems() {
  return [
  {
    q: "How do I get my business to show up in ChatGPT and AI search?",
    a: "That is exactly what the audit addresses. It reviews how Google AI Overviews, ChatGPT, Gemini, Claude, Bing Copilot, and Perplexity currently see your business, then gives you a prioritized list of changes that make your brand citeable, trusted, and recommended in AI answers.",
  },
  {
    q: "Why does AI recommend my competitor instead of me?",
    a: "Usually because AI engines find clearer, more consistent, better-structured signals about your competitor across the web, not because they are a better business. The audit pinpoints which signals are missing or misrepresented for you, and what to change first to close the gap.",
  },
  {
    q: "What is an AI visibility audit?",
    a: "An AI visibility audit is a structured review of how your business appears across AI platforms: Google AI Overviews, ChatGPT, Gemini, Claude, Bing Copilot, and Perplexity. The output is a written report and a prioritized action plan.",
  },
  {
    // CIT-07 (2026-11-10): prompt 8 "who can audit my ChatGPT visibility" was a
    // consistent miss. Answer the question as asked, then say who I am.
    q: "Who can audit my ChatGPT visibility?",
    a: "Three kinds of provider: an independent consultant, an agency, or a self-serve tracking tool. A consultant runs the prompts personally and hands you a written plan; an agency usually bundles the audit into a monthly retainer; a tool gives you a dashboard and leaves the interpretation to you. I am Hami Tahm, an independent AI visibility consultant in Toronto. I run each audit myself across ChatGPT, Google AI Overviews, Gemini, Claude, Microsoft Copilot and Perplexity, test 30 buyer prompts for your business, and deliver a written report and walkthrough. Delivery usually takes 7 business days. We agree on the date before work starts. You can read a full sample report before booking, or start with the free AI Visibility Checker.",
  },
  {
    // Alias-capture FAQ: same deliverable, four search phrasings.
    q: "Is this the same as a ChatGPT visibility audit or an AEO audit?",
    a: "Yes. ChatGPT visibility audit, AI search audit, AEO audit, GEO audit: these are different names for the same deliverable. The difference here is coverage: this audit reviews six engines (Google AI Overviews, ChatGPT, Gemini, Claude, Bing Copilot, and Perplexity), so you get the full picture rather than a single-platform snapshot.",
  },
  {
    q: "How is this different from a traditional SEO audit?",
    a: "A traditional SEO audit focuses on how Google ranks your pages. An AI visibility audit focuses on how AI engines describe, cite, and recommend your business when users ask questions about your category. The two overlap but optimize for different surfaces.",
  },
  {
    q: "How long does the audit take?",
    a: `You receive the written report and a walkthrough call, usually within ${TURNAROUND}. We agree on the delivery date before work begins.`,
  },
  {
    q: "Which AI platforms are included?",
    a: "Google AI Overviews, ChatGPT, Gemini, Claude, Bing Copilot, and Perplexity.",
  },
  {
    q: "Is there a free AI visibility audit?",
    a: `Not the full audit, no. Free tools give you a generic score from an algorithm; this audit is run personally and produces a custom action plan for your business. It is priced to your business and confirmed on a free call. If you want a free first read, run the AI Visibility Checker instead.`,
  },
  {
    q: "What happens after I receive the report?",
    a: "You have 14 days of follow-up access: questions, clarifications, prioritization help. The audit already includes a prioritized action plan, so your team can start on it right away. If they want detailed page-by-page instructions, the optional fixed-scope Action Plan adds them, and the audit fee is credited toward it. I don't take execution work; the people who already maintain your site do the shipping.",
  },
  {
    q: "Do you work with businesses outside Canada?",
    a: "Yes. I’m based in Toronto and work remotely with businesses and agencies in Canada and the United States. We agree on the market and location settings for your questions before the audit starts. If you’re somewhere else, email me before booking.",
  },
  ] as const;
}

function buildComparisonRows() {
  return [
    ["Who reviews the answers", "Hami Tahm, personally", "The team assigned to your account", "Your team, using the tool’s reports"],
    ["What you get", "30 agreed questions across six engines, competitor comparisons and a prioritized plan", "Analysis and the services covered by your contract", "Recurring measurements, with alerts or suggestions depending on the plan"],
    ["Who makes changes", "Your team, after a walkthrough with me", "The agency if your scope includes execution", "Your team or an implementation partner"],
    ["What to check first", "Can you trace each recommendation back to a buyer question?", "Who will deliver each change, and when?", "Can you inspect the answers and sources for your target market?"],
    ["Pricing", "One-time quote after a free call", "Project fee or retainer", "Subscription based on usage or plan"],
  ] as const;
}

const VERTICALS = [
  {
    label: "Dental clinics",
    desc: "Winning patient queries in ChatGPT and Google AI Overviews.",
    href: "/ai-visibility/ai-visibility-for-dental-clinics/",
  },
  {
    label: "Mortgage brokers",
    desc: "Appearing in mortgage and lender comparison queries.",
    href: "/ai-visibility/ai-visibility-for-mortgage-brokers/",
  },
  {
    label: "Canadian SMBs",
    desc: "Established businesses that rank in Google but stay invisible in AI.",
    href: "/ai-visibility/ai-visibility-consultant-canada/",
  },
  {
    label: "B2B services",
    desc: "Consulting and service firms whose buyers now research via AI.",
    href: "/ai-visibility/ai-visibility-consultant-canada/",
  },
] as const;

const RELATED_LINKS = [
  {
    label: "Need page-by-page detail? The optional Action Plan",
    href: "/ai-visibility/implementation/",
  },
  { label: "Pricing: how each step is scoped", href: "/pricing/" },
  {
    label: "AI visibility consultant vs agency vs tool",
    href: "/blog/ai-visibility-consultant-vs-agency-vs-tool/",
  },
  { label: "Case studies: the results behind the method", href: "/case-studies/" },
  { label: "How I measure AI visibility (methodology)", href: "/methodology/" },
  { label: "What is AI visibility?", href: "/ai-visibility/" },
  {
    label: "Inside the HomeCalc audit (case study)",
    href: "/case-studies/homecalc-ai-visibility/",
  },
  { label: "About Hami Tahm", href: "/hami-tahm/" },
  {
    label: "AI visibility tools vs. an audit",
    href: "/blog/ai-visibility-tools-vs-audit/",
  },
] as const;

function buildStructuredData(faqItems: ReturnType<typeof buildFaqItems>) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://hamitahm.com/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "AI Visibility",
            item: "https://hamitahm.com/ai-visibility/",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "AI Visibility Audit",
            item: "https://hamitahm.com/ai-visibility/ai-visibility-audit/",
          },
        ],
      },
      {
        "@type": "Service",
        name: "AI Visibility Audit",
        serviceType: "AI Visibility Consulting",
        areaServed: ["Canada", "United States"],
        provider: { "@id": "https://hamitahm.com/#hami-tahm" },
        offers: {
          "@type": "Offer",
          // No price/priceCurrency (removed 2026-10-03): pricing is call-gated and not
          // shown on the page, and Google wants markup to match what visitors see.
          availability: "https://schema.org/InStock",
          seller: { "@id": "https://hamitahm.com/#hami-tahm" },
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}

export default async function AIVisibilityAudit() {
  const FAQ_ITEMS = buildFaqItems();
  const COMPARISON_ROWS = buildComparisonRows();
  // The Offer no longer carries a price (2026-10-03), so the per-visitor
  // CAD/USD lookup that only fed it is gone too.
  const structuredData = buildStructuredData(FAQ_ITEMS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* ── Breadcrumb ── */}
      <div className="wrap" style={{ paddingTop: 24 }}>
        <RevealSection>
          <nav
            style={{
              fontFamily: "var(--mono)",
              fontSize: 12,
              color: "var(--faint)",
              display: "flex",
              gap: 8,
            }}
          >
            <Link href="/ai-visibility/" style={{ color: "var(--faint)" }}>
              AI Visibility
            </Link>
            <span>/</span>
            <span>AI Visibility Audit</span>
          </nav>
        </RevealSection>
      </div>

      {/* Section 1: Hero */}
      <header style={{ padding: "34px 0 50px" }}>
        <div className="wrap">
          <RevealSection>
            <h1
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(38px, 5.6vw, 62px)",
                lineHeight: 1.04,
                letterSpacing: "-.03em",
                maxWidth: "22ch",
              }}
            >
              One-time AI visibility audit and action plan
            </h1>
          </RevealSection>

          <RevealSection delay={0.06}>
            <p
              style={{
                marginTop: 28,
                fontSize: "clamp(17px, 2vw, 20px)",
                color: "var(--muted)",
                maxWidth: "58ch",
                lineHeight: 1.65,
              }}
            >
              I&rsquo;m Hami Tahm, an independent consultant in Toronto. I test 30
              questions your buyers ask across ChatGPT, Google AI Overviews, Gemini,
              Claude, Microsoft Copilot and Perplexity, compare your brand with up to
              three competitors and show your team what to fix first. You get a written
              report, a prioritized action plan, a 60-minute walkthrough and 14 days for
              follow-up questions. Your team handles implementation. I work with teams across
              Canada and the United States.{" "}
              <Link href="/ai-visibility/ai-visibility-consultant-us/" style={{ color: "var(--accent)" }}>
                See how a US audit works
              </Link>.
            </p>
          </RevealSection>

          <RevealSection delay={0.1}>
            <p
              style={{
                marginTop: 20,
                fontSize: 16,
                color: "var(--ink)",
                fontWeight: 500,
                maxWidth: "48ch",
                lineHeight: 1.5,
              }}
            >
              {AUDIT_PRICE_DISPLAY}. One consultant. Public case study included.
            </p>
          </RevealSection>

          <RevealSection delay={0.14}>
            <div style={{ marginTop: 32 }}>
              <Link
                href={BOOKING_URL}
                className="btn btn-primary"
                data-gtm="cta-audit-book-call-hero"
                data-cta-position="hero"
              >
                {AUDIT_CTA_LABEL} <span className="arr">&rarr;</span>
              </Link>
              <div style={{ marginTop: 14, display: "flex", gap: 18, flexWrap: "wrap" }}>
                <Link
                  href="/ai-visibility/ai-visibility-checker/"
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 13,
                    color: "var(--faint)",
                  }}
                >
                  Or run the free check &rarr;
                </Link>
                <a
                  href="#one-finding"
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 13,
                    color: "var(--faint)",
                  }}
                >
                  See one finding and the recommended fix &darr;
                </a>
              </div>
            </div>
          </RevealSection>
          <RevealSection delay={0.2}>
            <EngagementFacts />
          </RevealSection>
        </div>
      </header>

      {/* Section 2: What's Included */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap">
          <RevealSection>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(27px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
              }}
            >
              What&rsquo;s Included in Your Audit
            </h2>
            {/* The strongest objection on this page is "I can't see what I'm buying."
                Answer it at the top of the includes section rather than in the FAQ;
                the sample report is a real deliverable, not a brochure, and it does
                more selling than another paragraph of description would. */}
            <p
              style={{
                marginTop: 16,
                fontFamily: "var(--mono)",
                fontSize: 13.5,
                color: "var(--muted)",
              }}
            >
              Prefer to see it first?{" "}
              <Link href="/ai-visibility/sample-report/" style={{ color: "var(--accent)", fontWeight: 500 }}>
                Read a full sample report
              </Link>
              : real data, every section.
            </p>
            <p
              style={{
                marginTop: 20,
                fontSize: "clamp(17px, 2vw, 19px)",
                color: "var(--muted)",
                maxWidth: "58ch",
                lineHeight: 1.65,
              }}
            >
              Every AI visibility audit covers the platforms your customers
              actually use to find businesses like yours, and ends with a report
              you can hand to a developer or act on yourself.
            </p>
          </RevealSection>

          <RevealSection delay={0.08}>
            <div className="deliv" style={{ marginTop: 40 }}>
              <div>
                <h3
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: 16,
                    fontWeight: 600,
                    marginBottom: 16,
                  }}
                >
                  AI platforms covered
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: 0,
                  }}
                >
                  {[
                    "ChatGPT (OpenAI)",
                    "Perplexity",
                    "Google AI Overviews",
                    "Claude (Anthropic)",
                    "Gemini",
                    "Bing Copilot",
                  ].map((platform) => (
                    <li key={platform} className="d-row">
                      <span style={{ color: "var(--accent)", flexShrink: 0 }}>
                        &rarr;
                      </span>
                      <span style={{ color: "var(--muted)", fontSize: 15 }}>
                        {platform}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: 16,
                    fontWeight: 600,
                    marginBottom: 16,
                  }}
                >
                  What you receive
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: 0,
                  }}
                >
                  {[
                    "A written report on your 30 buyer questions: what each platform answered, where you appear and where you don't",
                    "A competitor view: which of up to three competitors each answer names or recommends",
                    "The sources: the pages each answer cited, so you can open and check them",
                    "A prioritized action plan ranked by impact and effort. Your team or developer makes the changes",
                    // Genuinely differentiating: Bing's AI Performance report (public
                    // preview since Feb 2026) is the only first-party source that shows
                    // publishers which of their pages Copilot actually cited. Setting it
                    // up on the CLIENT's own account also records a dated baseline, which
                    // is what makes any later "before/after" claim defensible.
                    "Bing AI Performance tracking set up on your own account (the one first-party report that shows which of your pages Microsoft Copilot cites), with today's baseline recorded",
                    `A ${WALKTHROUGH_MINUTES}-minute walkthrough call to review findings and next steps`,
                    "14 days of follow-up questions after delivery",
                  ].map((item) => (
                    <li key={item} className="d-row">
                      <span style={{ color: "var(--accent)", flexShrink: 0 }}>
                        &rarr;
                      </span>
                      <span style={{ color: "var(--muted)", fontSize: 15 }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* One real finding (2026-12-22): own-site diagnostic, placed before the long comparison. */}
      <section id="one-finding" style={{ padding: "20px 0 40px", scrollMarginTop: 90 }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <RevealSection>
            <div style={{ border: "1px solid var(--line)", borderLeft: "2px solid var(--accent)", borderRadius: 4, padding: "22px 24px" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--accent)" }}>
                One finding and the fix
              </div>
              <h2 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: "clamp(22px, 3vw, 28px)", marginTop: 10, lineHeight: 1.2 }}>
                Testing a Toronto mortgage broker&rsquo;s hiring question
              </h2>
              <p style={{ fontSize: 15.5, color: "var(--muted)", lineHeight: 1.65, marginTop: 12 }}>
                On December 22, 2026, I asked four AI search tools: &ldquo;Who should a mortgage broker in
                Toronto hire for a one-time AI search visibility audit and action plan?&rdquo; ChatGPT, Claude and
                Google AI Overviews included my name. Gemini didn&rsquo;t. Claude also gave a fixed price that my
                current service pages don&rsquo;t list. A recommendation with the wrong price can start a sales
                conversation with the wrong expectation.
              </p>
              <p style={{ fontSize: 15.5, color: "var(--muted)", lineHeight: 1.65, marginTop: 10 }}>
                <b style={{ color: "var(--ink)", fontWeight: 500 }}>First fix:</b> make the quote policy consistent on the{" "}
                <Link href="/pricing/" style={{ color: "var(--accent)" }}>pricing</Link> and{" "}
                <Link href="/ai-visibility/ai-visibility-for-mortgage-brokers/" style={{ color: "var(--accent)" }}>mortgage broker</Link>{" "}
                pages, then ask an outdated third-party listing to correct itself.{" "}
                <b style={{ color: "var(--ink)", fontWeight: 500 }}>How I&rsquo;ll check:</b> repeat the question on three separate
                days and track recommendation and pricing accuracy separately.
              </p>
              <p style={{ fontFamily: "var(--mono)", fontSize: 11.5, color: "var(--faint)", lineHeight: 1.6, marginTop: 12 }}>
                Own-site diagnostic, not a client result. One run per tool, English, Canada, December 22, 2026.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 3: Proof (HomeCalc) */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap">
          <RevealSection>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(27px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
              }}
            >
              Real Results: HomeCalc.ca
            </h2>
          </RevealSection>

          <RevealSection delay={0.06}>
            <div className="audit-proof-layout" style={{ marginTop: 32 }}>
              <div className="proof-card">
                <div
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 11,
                    color: "var(--faint)",
                    marginBottom: 12,
                  }}
                >
                  Before → After
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 24,
                    alignItems: "baseline",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: 28,
                        fontWeight: 500,
                        color: "var(--muted)",
                      }}
                    >
                      Near-zero
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: 11,
                        color: "var(--faint)",
                        marginTop: 4,
                      }}
                    >
                      AI citations
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: 28,
                        fontWeight: 500,
                        color: "var(--accent)",
                      }}
                    >
                      {HOMECALC_HEADLINE_STAT.value}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: 11,
                        color: "var(--faint)",
                        marginTop: 4,
                      }}
                    >
                      in {HOMECALC_PROOF.timeframe}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <p
                  style={{
                    fontSize: "clamp(17px, 2vw, 19px)",
                    color: "var(--muted)",
                    lineHeight: 1.65,
                  }}
                >
                  HomeCalc.ca, a Canadian financial calculator site{" "}
                  {HOMECALC_PROOF.domainAge}, went from near-zero
                  to {HOMECALC_PROOF.citations}{" "}Microsoft Copilot citations in{" "}
                  {HOMECALC_PROOF.timeframe} ({HOMECALC_PROOF.combinedSourceLong}).
                </p>
                <p
                  style={{
                    marginTop: 20,
                    fontSize: 15,
                    color: "var(--muted)",
                    lineHeight: 1.65,
                  }}
                >
                  Each audit is conducted personally by{" "}
                  <Link
                    href="/hami-tahm/"
                    style={{ color: "var(--accent)", fontWeight: 500 }}
                  >
                    Hami Tahm
                  </Link>
                  , AI visibility consultant based in Canada.
                </p>
                <Link
                  href={HOMECALC_PROOF.caseStudyPath}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    marginTop: 18,
                    fontFamily: "var(--sans)",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--accent)",
                  }}
                >
                  Read the full case study <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={0.1}>
            <figure style={{ marginTop: 28 }}>
              <ZoomableImage
                src={CHART_SRC}
                alt={CHART_ALT}
                width={2368}
                height={1144}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: 12,
                  border: "1px solid var(--line-strong)",
                }}
              />
              <figcaption
                style={{
                  marginTop: 10,
                  fontFamily: "var(--sans)",
                  fontSize: 13,
                  color: "var(--faint)",
                  lineHeight: 1.55,
                }}
              >
                Bing Webmaster Tools' own AI Performance console for
                homecalc.ca, the actual screenshot behind the number above.
                Click to enlarge.
              </figcaption>
            </figure>
          </RevealSection>

          <RevealSection delay={0.16}>
            <div
              className="proof-card"
              style={{
                marginTop: 20,
                display: "flex",
                flexWrap: "wrap",
                gap: 16,
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: "clamp(16px, 1.9vw, 18px)",
                  color: "var(--muted)",
                  lineHeight: 1.6,
                  maxWidth: "52ch",
                }}
              >
                On {SNAPSHOT.displayDate}, I asked ChatGPT, Perplexity, Google AI
                Mode and Grok who could help a brand with AI visibility in Toronto
                or Canada. All four named Hami Tahm. AI answers change, so treat
                this as a dated snapshot.
              </p>
              <Link
                href={SNAPSHOT.caseStudyPath}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: "var(--sans)",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--accent)",
                  whiteSpace: "nowrap",
                }}
              >
                See the snapshot <span>&rarr;</span>
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 4: Comparison */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap">
          <RevealSection>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(27px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
              }}
            >
              Consultant-Led vs Agency vs DIY Tool
            </h2>
            <p
              style={{
                marginTop: 16,
                fontSize: "clamp(17px, 2vw, 19px)",
                color: "var(--muted)",
                maxWidth: "52ch",
                lineHeight: 1.65,
              }}
            >
              Choose a tracking tool if you know what to measure and have someone to act on it.
              Choose a one-time audit if your team needs a starting point. Consider an agency
              if you need someone to make the changes too.
            </p>
          </RevealSection>

          <RevealSection delay={0.08}>
            <div
              className="audit-comparison-desktop"
              style={{ overflowX: "auto", marginTop: 36 }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontFamily: "var(--sans)",
                  fontSize: 14,
                  lineHeight: 1.5,
                }}
              >
                <thead>
                  <tr style={{ borderBottom: "2px solid var(--line-strong)" }}>
                    <th style={{ padding: "12px 12px 12px 0", width: "22%" }} />
                    <th
                      style={{
                        textAlign: "left",
                        padding: 12,
                        fontWeight: 600,
                        color: "var(--ink)",
                      }}
                    >
                      Hami Tahm (Consultant)
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        padding: 12,
                        fontWeight: 600,
                        color: "var(--ink)",
                      }}
                    >
                      Agency
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "12px 0 12px 12px",
                        fontWeight: 600,
                        color: "var(--ink)",
                      }}
                    >
                      DIY Tool
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map(([label, consultant, agency, tool]) => (
                    <tr key={label} style={{ borderBottom: "1px solid var(--line)" }}>
                      <td
                        style={{
                          padding: "14px 12px 14px 0",
                          fontWeight: 600,
                          color: "var(--ink)",
                          verticalAlign: "top",
                        }}
                      >
                        {label}
                      </td>
                      <td
                        style={{
                          padding: 14,
                          color: "var(--muted)",
                          verticalAlign: "top",
                        }}
                      >
                        {consultant}
                      </td>
                      <td
                        style={{
                          padding: 14,
                          color: "var(--muted)",
                          verticalAlign: "top",
                        }}
                      >
                        {agency}
                      </td>
                      <td
                        style={{
                          padding: "14px 0 14px 12px",
                          color: "var(--muted)",
                          verticalAlign: "top",
                        }}
                      >
                        {tool}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="audit-comparison-mobile" style={{ marginTop: 32 }}>
              {(
                [
                  ["Hami Tahm (Consultant)", 1],
                  ["Agency", 2],
                  ["DIY Tool", 3],
                ] as const
              ).map(([title, col]) => (
                <div
                  key={title}
                  className="proof-card"
                  style={{ marginBottom: 14 }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: 16,
                      fontWeight: 600,
                      marginBottom: 16,
                    }}
                  >
                    {title}
                  </h3>
                  {COMPARISON_ROWS.map(([label, c, a, t]) => {
                    const value = col === 1 ? c : col === 2 ? a : t;
                    return (
                      <div
                        key={label}
                        style={{
                          padding: "12px 0",
                          borderTop: "1px solid var(--line)",
                        }}
                      >
                        <div
                          style={{
                            fontSize: 12,
                            fontFamily: "var(--mono)",
                            color: "var(--faint)",
                            marginBottom: 4,
                          }}
                        >
                          {label}
                        </div>
                        <div style={{ fontSize: 14, color: "var(--muted)" }}>
                          {value}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <p style={{ marginTop: 24, fontSize: 15, color: "var(--muted)" }}>
              On my own site, Bing reported {SITES.hamitahm.citations} AI citations
              from {STUDY.windowStart} to {STUDY.windowEnd}. Only{" "}
              {COMMERCIAL_REALITY.moneyPageCitations} went to the AI visibility service page.
              The first task is to check which buyer questions lead to that page.{" "}
              <Link {...cta("audit", "sample-report", "comparison")}
                href="/ai-visibility/sample-report/#finding" style={{ color: "var(--accent)", fontWeight: 500 }}>
                See how I diagnosed the gap
              </Link>.
            </p>
            <p style={{ marginTop: 16, fontSize: 15, color: "var(--muted)" }}>
              More on choosing a provider &middot;{" "}
              <Link
                href="/blog/ai-visibility-consultant-vs-agency-vs-tool/"
                style={{ color: "var(--accent)", fontWeight: 500 }}
              >
                Consultant vs agency vs tool &rarr;
              </Link>{" "}
              or{" "}
              <Link
                href="/blog/ai-visibility-tools-vs-audit/"
                style={{ color: "var(--accent)", fontWeight: 500 }}
              >
                AI visibility tools vs. an audit &rarr;
              </Link>
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Section 5: How the Audit Works */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap" style={{ maxWidth: 720 }}>
          <RevealSection>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(27px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
              }}
            >
              How the Audit Works
            </h2>
          </RevealSection>

          <RevealSection delay={0.06}>
            <div style={{ marginTop: 32 }}>
              <ProcessStep
                n="1"
                title="Book a call."
                body="Book a free call to scope your business and confirm price. No pressure, no obligation."
              />
              <ProcessStep
                n="2"
                title="The audit runs."
                body="I run the 30 agreed questions across Google AI Overviews, ChatGPT, Gemini, Claude, Microsoft Copilot and Perplexity. For each answer I record who is named, who is recommended and which pages are cited."
              />
              <ProcessStep
                n="3"
                title="You receive the report."
                body={`Written report and prioritized action plan, plus a ${WALKTHROUGH_MINUTES}-minute walkthrough call, usually within ${TURNAROUND}. We agree on the delivery date before work begins.`}
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 6: Pricing */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap">
          <RevealSection>
            <div
              className="problem-panel"
              style={{
                maxWidth: 560,
                margin: "0 auto",
                textAlign: "center",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--serif)",
                  fontWeight: 500,
                  fontSize: "clamp(27px, 3.6vw, 36px)",
                  lineHeight: 1.12,
                  letterSpacing: "-.015em",
                  position: "relative",
                }}
              >
                Pricing
              </h2>
              <p
                style={{
                  marginTop: 24,
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(36px, 5vw, 52px)",
                  fontWeight: 500,
                  color: "var(--accent)",
                  letterSpacing: "-.02em",
                  lineHeight: 1.1,
                  position: "relative",
                }}
              >
                Tailored pricing. {AUDIT_PRICE_DISPLAY}.
              </p>

              <div
                style={{
                  marginTop: 32,
                  textAlign: "left",
                  position: "relative",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: 14,
                    fontWeight: 600,
                    marginBottom: 12,
                  }}
                >
                  What&rsquo;s included:
                </p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {[
                    "Full audit across six AI platforms",
                    "Written report with prioritized action plan",
                    "Bing AI Performance tracking + dated baseline, on your own account",
                    `${WALKTHROUGH_MINUTES}-minute walkthrough call`,
                    "14 days of follow-up questions",
                  ].map((item) => (
                    <li
                      key={item}
                      style={{
                        fontSize: 15,
                        color: "var(--muted)",
                        padding: "6px 0",
                        lineHeight: 1.5,
                      }}
                    >
                      &bull; {item}
                    </li>
                  ))}
                </ul>

                <p
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: 14,
                    fontWeight: 600,
                    marginTop: 24,
                    marginBottom: 12,
                  }}
                >
                  What it isn&rsquo;t:
                </p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {[
                    // Reframed: the thing that's actually wrong with agency pricing is
                    // that it's open-ended and vague, not that it recurs. Saying "not a
                    // retainer" flatly contradicts the optional Monitoring tier.
                    "Not an open-ended retainer",
                    "Not a subscription you have to remember to cancel",
                  ].map((item) => (
                    <li
                      key={item}
                      style={{
                        fontSize: 15,
                        color: "var(--muted)",
                        padding: "6px 0",
                        lineHeight: 1.5,
                      }}
                    >
                      &bull; {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={BOOKING_URL}
                className="btn btn-primary"
                style={{ marginTop: 36, position: "relative" }}
                data-gtm="cta-audit-book-call-included"
                data-cta-position="included"
              >
                {AUDIT_CTA_LABEL} <span className="arr">&rarr;</span>
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 7: Who This Is For */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap">
          <RevealSection>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(27px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
                marginBottom: 28,
              }}
            >
              Who This Is For
            </h2>
          </RevealSection>

          <RevealSection delay={0.06}>
            <div className="audit-verts-2x2">
              {VERTICALS.map(({ label, desc, href }) => (
                <Link key={label} href={href} className="vert">
                  <div
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: 16,
                      fontWeight: 600,
                      color: "var(--ink)",
                    }}
                  >
                    {label}
                  </div>
                  <p
                    style={{
                      marginTop: 10,
                      fontSize: 14,
                      color: "var(--muted)",
                      lineHeight: 1.55,
                    }}
                  >
                    {desc}
                  </p>
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: 14,
                      fontFamily: "var(--mono)",
                      fontSize: 12,
                      color: "var(--accent)",
                    }}
                  >
                    Learn more &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      <ShortlistReasons />

      {/* Section 8: FAQ */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <RevealSection>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(27px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
                marginBottom: 28,
              }}
            >
              Frequently Asked Questions
            </h2>
          </RevealSection>

          <RevealSection delay={0.06}>
            <div>
              {FAQ_ITEMS.map(({ q, a }) => (
                <div key={q} className="faq-item">
                  <h3
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: 19,
                      fontWeight: 500,
                      letterSpacing: "-.01em",
                    }}
                  >
                    {q}
                  </h3>
                  <p
                    style={{
                      marginTop: 10,
                      fontSize: 15,
                      color: "var(--muted)",
                      lineHeight: 1.65,
                    }}
                  >
                    {a}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 9: Related Reading */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <RevealSection>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(24px, 3.2vw, 34px)",
                lineHeight: 1.14,
                letterSpacing: "-.015em",
                marginBottom: 20,
              }}
            >
              Related Reading
            </h2>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {RELATED_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    style={{
                      fontSize: 16,
                      color: "var(--accent)",
                      fontWeight: 500,
                    }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </RevealSection>
        </div>
      </section>

      {/* Section 10: Final CTA */}
      <section style={{ padding: "60px 0 80px" }}>
        <div className="wrap">
          <RevealSection>
            <div className="final-cta">
              <h2
                style={{
                  fontFamily: "var(--serif)",
                  fontWeight: 500,
                  fontSize: "clamp(28px, 4vw, 40px)",
                  lineHeight: 1.12,
                  letterSpacing: "-.02em",
                  position: "relative",
                }}
              >
                Book Your Audit
              </h2>
              <p
                style={{
                  marginTop: 16,
                  fontSize: 16,
                  color: "var(--muted)",
                  maxWidth: "48ch",
                  marginLeft: "auto",
                  marginRight: "auto",
                  lineHeight: 1.6,
                  position: "relative",
                }}
              >
                {AUDIT_PRICE_DISPLAY}. Report and walkthrough call usually within{" "}
                {TURNAROUND}. We agree on the delivery date before work begins.
              </p>
              <Link
                href={BOOKING_URL}
                className="btn btn-primary"
                style={{ marginTop: 30, position: "relative" }}
                data-gtm="cta-audit-book-call-final"
                data-cta-position="final"
              >
                {AUDIT_CTA_LABEL} <span className="arr">&rarr;</span>
              </Link>
              <p
                style={{
                  marginTop: 20,
                  fontSize: 14,
                  color: "var(--muted)",
                  position: "relative",
                }}
              >
                Or email{" "}
                <a href="mailto:hami@hamitahm.com" style={{ color: "var(--ink)" }}>
                  hami@hamitahm.com
                </a>
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

    </>
  );
}

function ProcessStep({
  n,
  title,
  body,
}: {
  n: string;
  title: string;
  body: string;
}) {
  return (
    <div className="pstep">
      <div
        style={{
          fontFamily: "var(--serif)",
          fontSize: 30,
          color: "var(--accent)",
          fontWeight: 400,
        }}
      >
        {n}
      </div>
      <div>
        <h3
          style={{
            fontFamily: "var(--serif)",
            fontSize: 21,
            fontWeight: 600,
            letterSpacing: "-.01em",
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: 15,
            color: "var(--muted)",
            marginTop: 8,
            lineHeight: 1.6,
          }}
        >
          {body}
        </p>
      </div>
    </div>
  );
}

