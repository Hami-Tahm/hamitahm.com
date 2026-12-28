import type { Metadata } from "next";
import Link from "next/link";
import { RevealSection } from "@/components/Reveal";
import { HOMECALC_PROOF, HOMECALC_CLAIMS } from "@/lib/homecalc-proof";
import {
  SNAPSHOT,
  SNAPSHOT_INCOGNITO,
  ENGINE_CITATIONS,
} from "@/lib/ai-citation-proof";
import { OFFERS, AUDIT_PRICE_DISPLAY, ACTION_PLAN_PRICE_DISPLAY, BOOKING_URL, AUDIT_CTA_LABEL } from "@/lib/offers";
import { ShortlistReasons } from "@/components/ShortlistReasons";
import EngagementFacts from "@/components/EngagementFacts";
import PageFit from "@/components/PageFit";
import { cta } from "@/lib/cta";

const SLUG = "/ai-visibility/ai-visibility-consultant-toronto/";
const AUDIT_URL = OFFERS.audit.href;
const CHECKER_URL = OFFERS.checker.href;
const PORTRAIT_SRC = "/images/hami-tahm/hami-tahm-portrait.png";

const LINK = {
  color: "var(--accent)",
  textDecoration: "underline",
  textUnderlineOffset: 3,
} as const;

/**
 * What each layer genuinely reports. The blank-looking rows are deliberate and are
 * the reason this table exists: three of the six engines this practice covers hand
 * back nothing at all, so any figure for them is a sample, not a measurement.
 */
const MEASUREMENT_LAYERS = [
  {
    layer: "Google Search",
    reports:
      "Impressions, clicks, average position and queries, including for AI Overviews and AI Mode, which are folded into the standard Performance report.",
  },
  {
    layer: "Google generative AI",
    reports:
      "Impressions, clicks and average CTR in the separate Generative AI features report (clicks and CTR were added on December 1, 2026). No position and no individual queries; Google is gradually rolling out grouped queries with impression share.",
  },
  {
    layer: "Microsoft Copilot",
    reports:
      "Citation counts, cited pages, citation share and grounding queries via Bing Webmaster Tools, the only engine that reports citations back to publishers, and its figures are aggregated and sampled rather than a full log.",
  },
  {
    layer: "ChatGPT, Gemini, Claude, Perplexity",
    reports:
      "Nothing. There is no publisher console. Visibility here is established by running dated prompt samples under fixed conditions and repeating them: a sample, and labelled as one.",
  },
  {
    layer: "Your business",
    reports:
      "Checker submissions, calls, and audit purchases. This is the only layer that measures money, and it is the one no AI platform reports on.",
  },
] as const;

function buildFaqItems() {
  return [
  {
    q: "How do I choose an AI visibility consultant in Toronto?",
    a: `Ask for the things that can be checked: a published methodology, dated measurements rather than undated screenshots, first-party console data, a fixed deliverable, and language that keeps citations, impressions, rankings and leads as separate numbers instead of blending them into one score. Anyone can claim a lift; far fewer will show you which console it came from and what it excludes. Applying that standard to me: the methodology, the pricing and the underlying dataset are all public, and the case study is a property I own (stated as such, because that is a weaker form of evidence than an independent client result). On the specific question of whether engines name me: they do, in two independent captures dated ${SNAPSHOT.displayDate} and ${SNAPSHOT_INCOGNITO.displayDate}, the second signed-out and incognito. AI answers vary by wording, location and date, so treat that as a repeated observation, not a ranking.`,
  },
  {
    q: "What does an AI visibility consultant in Toronto actually do?",
    a: "I audit how AI engines (Google AI Overviews, ChatGPT, Gemini, Claude, Bing Copilot, and Perplexity) currently describe, cite, and recommend your business, then give your team a prioritized plan to close the gaps: structured data, entity consistency, extractable content, and third-party signals, so that when a Toronto customer asks AI for a recommendation in your category, your name is in the answer.",
  },
  {
    q: "Do you meet clients in person in Toronto?",
    a: "Yes, by appointment. I work from an incubator office at 111 Peter Street in the Entertainment District and you're welcome to come in. That said, the delivery itself is remote-first (a written report plus a walkthrough call), so you never need to be in the room for the work to get done. On what being local actually buys you: the technical foundations of AI visibility are the same everywhere, but local recommendations depend on location context, consistent business information across directories, reviews and local third-party references, and knowing the Canadian market genuinely helps there.",
  },
  {
    q: "How is this different from a Toronto SEO agency?",
    a: "A Toronto SEO agency optimizes how you rank in Google's blue links, usually on a monthly retainer with an account manager between you and the work. I focus on how AI engines cite and recommend you, work with you directly, and sell a fixed-scope audit, not an open-ended retainer. You can rank well on Google and still be absent from the AI answer a buyer actually reads.",
  },
  {
    // Captures the "AEO agency Toronto" / "AI SEO agency Toronto" search intent
    // (the phrasing buyers actually use) while reinforcing the consultant-not-agency
    // wedge instead of contradicting it. Also disambiguates the category's five names.
    q: "Are you an AEO agency or an AI SEO agency in Toronto?",
    a: "This work goes by several names: AEO (answer engine optimization), GEO (generative engine optimization), AI SEO, LLMO, and AI visibility. They all describe the same goal: getting your business cited and recommended when buyers ask an AI engine. I do that work, but I'm not an agency. You work directly with me on a fixed-scope audit rather than a monthly retainer, with no account manager, no junior team, no handoffs.",
  },
  {
    q: "How much does an AI visibility consultant cost in Toronto?",
    a: `The audit is ${AUDIT_PRICE_DISPLAY}: one-time, no retainer. It includes a prioritized action plan. If your team wants a detailed page-by-page roadmap, that is the optional Action Plan: ${ACTION_PLAN_PRICE_DISPLAY} and the audit fee is credited toward it; the final number scales with your traffic volume, industry, and site size. Ongoing monitoring and advisory is optional afterward, on a fixed 6–12 month term. There's also a free AI visibility checker if you just want a first read.`,
  },
  {
    q: "Do you only work with Toronto businesses?",
    a: "No. I'm Toronto-based and know the local market (from King West and the Financial District to clinics and firms across the GTA), but I serve Canadian businesses nationwide, and accept US and UK clients when the fit is clear.",
  },
  {
    q: "How fast can a Toronto business see results?",
    a: `It varies by your starting point, but AI visibility can move quickly. HomeCalc.ca, a Toronto-based site, went from near-zero to ${HOMECALC_CLAIMS.appearancesInTimeframe}: ${HOMECALC_PROOF.combinedSourceLong}. The audit tells you which changes come first and what to expect.`,
  },
  ] as const;
}

function buildStructuredData(
  faqItems: ReturnType<typeof buildFaqItems>,
) {
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      // See the note in src/app/ai-visibility/page.tsx for why this is `Service`
      // and no longer carries a street address or geo coordinates. Short version:
      // a dedicated desk in an incubator is not a location customers can visit, and
      // `geo` on a LocalBusiness subtype claims exactly that.
      "@type": "Service",
      "@id": `https://hamitahm.com${SLUG}#service`,
      name: "Hami Tahm: AI Visibility Consultant in Toronto",
      url: `https://hamitahm.com${SLUG}`,
      image: `https://hamitahm.com${PORTRAIT_SRC}`,
      provider: { "@id": "https://hamitahm.com/#hami-tahm" },
      areaServed: [
        { "@type": "City", name: "Toronto" },
        { "@type": "City", name: "Mississauga" },
        { "@type": "City", name: "Vaughan" },
        { "@type": "City", name: "Markham" },
        { "@type": "AdministrativeArea", name: "Greater Toronto Area" },
        { "@type": "Country", name: "Canada" },
      ],
      serviceType: "AI Visibility Consulting",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AI Visibility Services",
        itemListElement: [
          {
            "@type": "Offer",
            // No price/priceCurrency (removed 2026-10-03): pricing is call-gated and not
            // shown on the page, and Google wants markup to match what visitors see.
            availability: "https://schema.org/InStock",
            itemOffered: {
              "@type": "Service",
              name: "AI Visibility Audit",
              url: `https://hamitahm.com${AUDIT_URL}`,
            },
          },
          {
            "@type": "Offer",
            // No price (removed 2026-10-03): pricing is call-gated, see offers.ts.
            availability: "https://schema.org/InStock",
            itemOffered: {
              "@type": "Service",
              name: "AI Visibility Action Plan",
              url: `https://hamitahm.com${OFFERS.actionPlan.href}`,
            },
          },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `https://hamitahm.com${SLUG}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://hamitahm.com/" },
        { "@type": "ListItem", position: 2, name: "AI Visibility", item: "https://hamitahm.com/ai-visibility/" },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Visibility Consultant in Toronto",
          item: `https://hamitahm.com${SLUG}`,
        },
      ],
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

// Search snippet (<=158 chars). Kept separate from any long on-page/schema
// description, which can stay longer. Added 2026-10-03.
const META_DESCRIPTION =
  "Toronto AI visibility consultant helping businesses get cited in Google AI Overviews, ChatGPT, Gemini, Copilot and Perplexity. A consultant, not an agency.";

export const metadata: Metadata = {
  title: {
    // Buyers search this category under five different names. The title carries the
    // two highest-intent ones (AI visibility + AI SEO) plus AEO/GEO, so one page
    // covers the synonym cluster instead of spawning thin per-synonym pages.
    absolute: "AI Visibility Consultant Toronto | AI SEO, AEO & GEO",
  },
  description: META_DESCRIPTION,
  alternates: { canonical: `https://hamitahm.com${SLUG}` },
};

export default async function AIVisibilityConsultantToronto() {
  const FAQ_ITEMS = buildFaqItems();
  // Offers carry no price since 2026-10-03, so no per-visitor pricing lookup.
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
            <span>Consultant in Toronto</span>
          </nav>
        </RevealSection>
      </div>

      {/* ── Hero ── */}
      <header style={{ padding: "34px 0 50px" }}>
        <div className="wrap">
          <RevealSection>
            <div
              style={{
                fontFamily: "var(--mono)",
                fontSize: "12.5px",
                letterSpacing: ".18em",
                color: "var(--accent)",
                textTransform: "uppercase",
                marginBottom: 24,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span
                style={{
                  width: 34,
                  height: 1,
                  background: "var(--accent)",
                  display: "inline-block",
                }}
              />
              AI Visibility Consultant &middot; Toronto
            </div>
          </RevealSection>

          <RevealSection delay={0.06}>
            <h1
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(38px, 5.6vw, 62px)",
                lineHeight: 1.04,
                letterSpacing: "-.03em",
                maxWidth: "16ch",
              }}
            >
              AI visibility consultant in{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
                Toronto.
              </em>
            </h1>
          </RevealSection>

          <RevealSection delay={0.12}>
            <p
              style={{
                marginTop: 28,
                fontSize: "clamp(17px, 2vw, 20px)",
                color: "var(--muted)",
                maxWidth: "56ch",
                lineHeight: 1.65,
              }}
            >
              I help Toronto clinics, professional-services firms and SaaS
              companies find out why they&rsquo;re missing from Google AI Overviews,
              ChatGPT, Gemini, Claude, Copilot and Perplexity, then hand them a
              prioritized plan to fix it. Every audit is delivered by me personally,
              not by an agency team.
            </p>
            <p
              style={{
                marginTop: 16,
                fontSize: "clamp(15px, 1.7vw, 17px)",
                color: "var(--faint)",
                maxWidth: "56ch",
                lineHeight: 1.6,
              }}
            >
              The work combines technical SEO, answer optimization (AEO) and
              generative-search visibility (GEO). You&rsquo;ll also see it called AI
              SEO, ChatGPT SEO or LLMO: same discipline, different labels.
            </p>
          </RevealSection>

          {/*
            CTA ORDER (2026-08-11). The paid audit used to be the primary button on
            a page that mostly receives cold traffic. Free check first, audit second.

            The fit call is deliberately third, small, and labelled optional. The site
            says elsewhere that the audit is "not gated behind a sales call"; if a
            call ever reads as a required step, that claim becomes false and has to
            come off every page that makes it.
          */}
          <RevealSection delay={0.18}>
            <div
              style={{
                marginTop: 38,
                display: "flex",
                gap: 14,
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <Link {...cta("toronto", "checker", "hero")} href={CHECKER_URL} className="btn btn-primary">
                Get a free Toronto AI visibility check{" "}
                <span className="arr">&rarr;</span>
              </Link>
              <Link {...cta("toronto", "audit", "hero-secondary")} href={AUDIT_URL} className="btn btn-ghost">
                See the AI visibility audit
              </Link>
            </div>
            <p
              style={{
                marginTop: 16,
                fontFamily: "var(--mono)",
                fontSize: "12.5px",
                color: "var(--faint)",
                lineHeight: 1.6,
              }}
            >
              Prefer to talk first?{" "}
              <Link {...cta("toronto", "contact", "hero-call")} href={BOOKING_URL} style={{ color: "var(--accent)" }}>
                Book a free 20-minute call
              </Link>
              , optional, and never required to buy anything.
            </p>
          </RevealSection>
          <RevealSection delay={0.2}>
            <EngagementFacts ctaPage="toronto" />
          </RevealSection>
          <RevealSection delay={0.22}>
            <PageFit current="toronto" />
          </RevealSection>
        </div>
      </header>

      {/* ── Proof: AI engines already name Hami for Toronto ── */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap">
          <RevealSection>
            <SectionLabel number="01" text="Proof, from the AI engines themselves" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(26px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
                maxWidth: "20ch",
              }}
            >
              Ask AI who does this in Toronto. It already says my name.
            </h2>
            <p
              style={{
                marginTop: 20,
                fontSize: "clamp(17px, 2vw, 19px)",
                color: "var(--muted)",
                maxWidth: "60ch",
                lineHeight: 1.65,
              }}
            >
              The clearest test of an AI visibility consultant is the category
              itself. Prompted with{" "}
              <span style={{ fontStyle: "italic", color: "var(--ink)" }}>
                &ldquo;{SNAPSHOT.prompt}&rdquo;
              </span>
              , {SNAPSHOT.engineCount}{" "}major engines returned Hami Tahm by
              name, as of {SNAPSHOT.displayDate}.
            </p>
          </RevealSection>

          <RevealSection delay={0.1}>
            <div
              style={{
                marginTop: 32,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: 16,
              }}
            >
              {ENGINE_CITATIONS.map(({ engine, quote }) => (
                <div
                  key={engine}
                  style={{
                    border: "1px solid var(--line)",
                    borderRadius: 10,
                    padding: "20px 22px",
                    background: "var(--panel)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: 11,
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                      marginBottom: 12,
                    }}
                  >
                    {engine}
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 14.5,
                      color: "var(--muted)",
                      lineHeight: 1.6,
                    }}
                  >
                    &ldquo;{quote}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection delay={0.14}>
            <Link
              href={SNAPSHOT.caseStudyPath}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                marginTop: 24,
                fontFamily: "var(--sans)",
                fontSize: 14,
                fontWeight: 600,
                color: "var(--accent)",
              }}
            >
              See the full snapshot, with screenshots <span>&rarr;</span>
            </Link>
          </RevealSection>
        </div>
      </section>

      {/* ── Why AI visibility matters for a Toronto business ── */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <RevealSection>
            <SectionLabel number="02" text="Why it matters for a Toronto business" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(26px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
              }}
            >
              Toronto buyers now research you in both places.
            </h2>
            <p
              style={{
                marginTop: 22,
                fontSize: "clamp(17px, 2vw, 19px)",
                color: "var(--muted)",
                lineHeight: 1.65,
              }}
            >
              &ldquo;Best dental clinic near me,&rdquo; &ldquo;a good mortgage broker
              in Toronto,&rdquo; &ldquo;an accountant for my startup downtown&rdquo;:
              questions like these are increasingly asked of ChatGPT,
              Perplexity, Gemini and Google&rsquo;s AI Overviews as well as of classic
              search. I don&rsquo;t have a figure for how the split is moving in
              Toronto specifically, and I&rsquo;m not going to invent one. What is
              observable is the shape of the answer: it names a few businesses and
              links to little else.{" "}
              <b style={{ color: "var(--ink)", fontWeight: 500 }}>
                If a competitor is named and you aren&rsquo;t, the customer never
                learns you exist.
              </b>
            </p>
            <p
              style={{
                marginTop: 18,
                fontSize: "clamp(17px, 2vw, 19px)",
                color: "var(--muted)",
                lineHeight: 1.65,
              }}
            >
              Ranking on Google&rsquo;s blue links no longer guarantees you&rsquo;re
              in that answer. Getting there is a different discipline (entity
              clarity, structured data, extractable content, and consistent signals
              across the web), and it&rsquo;s the whole of what I do.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* ── The ladder / services ── */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap">
          <RevealSection>
            <SectionLabel number="03" text="How to work with me" />
          </RevealSection>

          <RevealSection delay={0.04}>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(26px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
                marginBottom: 26,
              }}
            >
              How the audit works
            </h2>
          </RevealSection>

          <RevealSection delay={0.06}>
            <div className="inc-grid">
              <Link {...cta("toronto", "checker", "ladder")} href={CHECKER_URL} className="inc">
                <div
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 11,
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "var(--faint)",
                    marginBottom: 10,
                  }}
                >
                  Free &middot; Step 0
                </div>
                <h3 style={{ fontFamily: "var(--sans)", fontSize: 16, fontWeight: 600 }}>
                  {OFFERS.checker.name}
                </h3>
                <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 10, lineHeight: 1.55 }}>
                  A no-cost first read on whether AI engines can see your business.
                </p>
                <span style={{ display: "inline-block", marginTop: 14, fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent)" }}>
                  Run the checker &rarr;
                </span>
              </Link>

              <Link {...cta("toronto", "audit", "ladder")} href={AUDIT_URL} className="inc">
                <div
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 11,
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    marginBottom: 10,
                  }}
                >
                  {AUDIT_PRICE_DISPLAY}{" "}&middot; Step 1
                </div>
                <h3 style={{ fontFamily: "var(--sans)", fontSize: 16, fontWeight: 600 }}>
                  {OFFERS.audit.name}
                </h3>
                <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 10, lineHeight: 1.55 }}>
                  {OFFERS.audit.role}{" "}One-time, scoped on a free call, usually delivered in 7 business days.
                </p>
                <span style={{ display: "inline-block", marginTop: 14, fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent)" }}>
                  Book the audit &rarr;
                </span>
              </Link>

              <Link href={OFFERS.actionPlan.href} className="inc">
                <div
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 11,
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    marginBottom: 10,
                  }}
                >
                  {ACTION_PLAN_PRICE_DISPLAY}{" "}&middot; Step 2
                </div>
                <h3 style={{ fontFamily: "var(--sans)", fontSize: 16, fontWeight: 600 }}>
                  {OFFERS.actionPlan.name}
                </h3>
                <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 10, lineHeight: 1.55 }}>
                  {OFFERS.actionPlan.role}{" "}The audit fee is credited toward it.
                </p>
                <span style={{ display: "inline-block", marginTop: 14, fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent)" }}>
                  See the Action Plan &rarr;
                </span>
              </Link>

              <Link {...cta("toronto", "contact", "ladder-monitor")} href={OFFERS.monitor.href} className="inc">
                <div
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 11,
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "var(--faint)",
                    marginBottom: 10,
                  }}
                >
                  {OFFERS.monitor.price}{" "}&middot; Optional
                </div>
                <h3 style={{ fontFamily: "var(--sans)", fontSize: 16, fontWeight: 600 }}>
                  {OFFERS.monitor.name}
                </h3>
                <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 10, lineHeight: 1.55 }}>
                  {OFFERS.monitor.role}{" "}On {OFFERS.monitor.durationPhrase}, only
                  after the action plan, never required to start.
                </p>
                <span style={{ display: "inline-block", marginTop: 14, fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent)" }}>
                  Talk about monitoring &rarr;
                </span>
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── Who I work with in Toronto ── */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap">
          <RevealSection>
            <SectionLabel number="04" text="Toronto businesses I work with" />
          </RevealSection>

          <RevealSection delay={0.04}>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(26px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
                marginBottom: 26,
              }}
            >
              Industries I work with in Toronto
            </h2>
          </RevealSection>

          <RevealSection delay={0.06}>
            <div className="inc-grid">
              <Link href="/ai-visibility/ai-visibility-for-dental-clinics/" className="inc">
                <h3 style={{ fontFamily: "var(--sans)", fontSize: 16, fontWeight: 600 }}>
                  Dental &amp; health clinics
                </h3>
                <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 10, lineHeight: 1.55 }}>
                  When a patient asks AI for a dentist near them, your clinic should be
                  in the answer.
                </p>
              </Link>
              <Link href="/ai-visibility/ai-visibility-for-mortgage-brokers/" className="inc">
                <h3 style={{ fontFamily: "var(--sans)", fontSize: 16, fontWeight: 600 }}>
                  Mortgage brokers
                </h3>
                <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 10, lineHeight: 1.55 }}>
                  Toronto homebuyers now ask AI mortgage questions before they call
                  anyone.
                </p>
              </Link>
              <div className="inc">
                <h3 style={{ fontFamily: "var(--sans)", fontSize: 16, fontWeight: 600 }}>
                  Professional services
                </h3>
                <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 10, lineHeight: 1.55 }}>
                  Law, accounting, and consulting firms whose buyers vet expertise
                  through AI first.
                </p>
              </div>
              <div className="inc">
                <h3 style={{ fontFamily: "var(--sans)", fontSize: 16, fontWeight: 600 }}>
                  SaaS &amp; startups
                </h3>
                <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 10, lineHeight: 1.55 }}>
                  Toronto tech companies whose category is increasingly compared inside
                  AI answers.
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── HomeCalc proof ── */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <RevealSection>
            <div
              style={{
                border: "1px solid var(--line)",
                borderLeft: "2px solid var(--accent)",
                background: "var(--accent-soft)",
                borderRadius: 4,
                padding: "24px 26px",
              }}
            >
              <p style={{ color: "var(--ink)", lineHeight: 1.7, margin: 0, fontSize: "clamp(16px, 1.9vw, 18px)" }}>
                I proved the method on my own products before offering it. HomeCalc.ca,
                a Toronto-based calculator site {HOMECALC_PROOF.domainAge}, went from
                near-zero to {HOMECALC_CLAIMS.appearancesInTimeframe}:{" "}
                {HOMECALC_PROOF.combinedSourceLong}.{" "}
                <Link href={HOMECALC_PROOF.caseStudyPath} style={{ color: "var(--accent)", fontWeight: 500 }}>
                  Read the case study &rarr;
                </Link>
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── Local panel ── */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap">
          <RevealSection>
            <div className="local-panel">
              <h2
                style={{
                  fontFamily: "var(--serif)",
                  fontWeight: 500,
                  fontSize: "clamp(24px, 3.2vw, 34px)",
                  lineHeight: 1.14,
                  letterSpacing: "-.015em",
                  maxWidth: "24ch",
                  position: "relative",
                }}
              >
                Based in Toronto&rsquo;s Entertainment District. Serving the GTA and all of Canada.
              </h2>
              <p
                style={{
                  marginTop: 20,
                  fontSize: 16,
                  color: "var(--muted)",
                  maxWidth: "56ch",
                  lineHeight: 1.65,
                  position: "relative",
                }}
              >
                My office is at 111 Peter Street in the Entertainment District
                (visits by appointment) and the work itself is remote-first. I
                serve businesses across Toronto, Mississauga, Vaughan, Markham and the
                wider GTA, and Canada-wide. Over a decade in the Canadian search market
                means I understand local intent, bilingual search nuance, and the YMYL
                scrutiny that governs finance, health and real-estate queries here.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>


      {/*
        MEASUREMENT SECTION (2026-08-11).

        Added because the page asked buyers to trust numbers without ever showing
        where numbers come from, or admitting how little most engines report. The
        honest version of this table is a better trust signal than another FAQ,
        because the empty cells are the interesting part.
      */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap">
          <RevealSection>
            <SectionLabel number="05" text="How this gets measured" />
          </RevealSection>

          <RevealSection delay={0.04}>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(26px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
                marginBottom: 20,
              }}
            >
              What can actually be measured, and what can&rsquo;t.
            </h2>
            <p
              style={{
                fontSize: "clamp(16px, 1.9vw, 18px)",
                color: "var(--muted)",
                maxWidth: "62ch",
                lineHeight: 1.65,
                marginBottom: 28,
              }}
            >
              Every layer reports something different, and two of them report almost
              nothing. Anyone offering you a single &ldquo;AI visibility score&rdquo;
              across all of these is blending numbers that don&rsquo;t share a
              definition.
            </p>
          </RevealSection>

          <RevealSection delay={0.08}>
            <div
              style={{
                background: "var(--panel)",
                border: "1px solid var(--line-strong)",
                borderRadius: 10,
                padding: "22px 20px",
                fontFamily: "var(--sans)",
                overflowX: "auto",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1.6fr",
                  gap: 16,
                  minWidth: 520,
                  fontFamily: "var(--mono)",
                  fontSize: 10,
                  letterSpacing: ".08em",
                  textTransform: "uppercase",
                  color: "var(--faint)",
                  paddingBottom: 12,
                  borderBottom: "1px solid var(--line)",
                }}
              >
                <span>Layer</span>
                <span>What it actually reports back to you</span>
              </div>
              {MEASUREMENT_LAYERS.map((row) => (
                <div
                  key={row.layer}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1.6fr",
                    gap: 16,
                    minWidth: 520,
                    padding: "13px 0",
                    borderBottom: "1px solid var(--line)",
                    fontSize: 14,
                    lineHeight: 1.55,
                  }}
                >
                  <span style={{ fontWeight: 600, color: "var(--ink)" }}>
                    {row.layer}
                  </span>
                  <span style={{ color: "var(--muted)" }}>{row.reports}</span>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection delay={0.12}>
            <p
              style={{
                marginTop: 24,
                fontSize: 15,
                color: "var(--muted)",
                lineHeight: 1.7,
                maxWidth: "62ch",
              }}
            >
              All of it is published rather than described:{" "}
              <Link {...cta("toronto", "methodology", "measurement")} href="/methodology/" style={LINK}>
                the methodology
              </Link>
              ,{" "}
              <Link href="/research/" style={LINK}>
                the raw dataset
              </Link>{" "}
              under a DOI,{" "}
              <Link href="/case-studies/homecalc-ai-visibility/" style={LINK}>
                the HomeCalc case study
              </Link>{" "}
              with the console screenshots, and{" "}
              <Link href="/case-studies/cited-by-ai-engines/" style={LINK}>
                the dated engine snapshots
              </Link>
              . You can check the claims on this page before you pay for anything.
            </p>
          </RevealSection>
        </div>
      </section>

      <ShortlistReasons />

      {/* ── FAQ ── */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <RevealSection>
            <SectionLabel number="06" text="Questions" />
          </RevealSection>

          <RevealSection delay={0.04}>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(26px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
                marginBottom: 26,
              }}
            >
              Frequently asked questions
            </h2>
          </RevealSection>

          <RevealSection delay={0.06}>
            <div>
              {FAQ_ITEMS.map(({ q, a }) => (
                <div className="faq-item" key={q}>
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

      {/* ── Related ── */}
      <section style={{ padding: "0 0 40px" }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <RevealSection>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 16,
                fontFamily: "var(--mono)",
                fontSize: 13,
              }}
            >
              <Link href="/ai-visibility/ai-visibility-consultant-canada/" style={{ color: "var(--accent)" }}>
                AI visibility consultant, Canada-wide &rarr;
              </Link>
              <Link href="/seo-expert-toronto/" style={{ color: "var(--accent)" }}>
                SEO expert in Toronto &rarr;
              </Link>
              <Link href="/hami-tahm/" style={{ color: "var(--accent)" }}>
                About Hami Tahm &rarr;
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section style={{ padding: "20px 0 80px" }}>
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
                Get your Toronto business into the AI answer.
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
                Six platforms reviewed, a written report, a prioritized action plan,
                and a walkthrough call. Scoped to your business, no retainer.
              </p>
              <Link {...cta("toronto", "audit", "final")}
                href={AUDIT_URL}
                className="btn btn-primary"
                style={{ marginTop: 30, position: "relative" }}
              >
                Book Your AI Visibility Audit <span className="arr">&rarr;</span>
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
                <a {...cta("toronto", "contact", "final-email")} href="mailto:hami@hamitahm.com" style={{ color: "var(--ink)" }}>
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

/* ── helper ── */
function SectionLabel({ number, text }: { number: string; text: string }) {
  return (
    <div
      style={{
        fontFamily: "var(--mono)",
        fontSize: 12,
        letterSpacing: ".14em",
        color: "var(--faint)",
        textTransform: "uppercase",
        marginBottom: 34,
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      {number}: {text}
      <span style={{ flex: 1, height: 1, background: "var(--line)" }} />
    </div>
  );
}
