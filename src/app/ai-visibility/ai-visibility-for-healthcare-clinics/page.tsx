import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { RevealSection } from "@/components/Reveal";
import { HOMECALC_PROOF, HOMECALC_CLAIMS, HOMECALC_HEADLINE_STAT } from "@/lib/homecalc-proof";
import { AUDIT_PRICE_DISPLAY, BOOKING_URL } from "@/lib/offers";

const AUDIT_URL = "/ai-visibility/ai-visibility-audit/";
const CASE_STUDY_URL = HOMECALC_PROOF.caseStudyPath;
const WALKTHROUGH_MINUTES = 60;
const TURNAROUND = "7 business days";
const PRICE_DISPLAY = AUDIT_PRICE_DISPLAY;
const DENTAL_URL = "/ai-visibility/ai-visibility-for-dental-clinics/";

/*
 * ── WHY THIS PAGE EXISTS ALONGSIDE THE DENTAL PAGE, NOT INSTEAD OF IT ──
 *
 * Citation tracking (Aug 2026) shows "Which AI visibility consultants work
 * with healthcare clinics in Canada?" gets asked heavily (175 tracked
 * responses in a 5-day window) with hamitahm.com cited in only ~21 of them,
 * averaging position ~7 and present on just 2 of 4 engines. That prompt is
 * broader than dentistry: it groups physiotherapy, medical clinics, cosmetic
 * and med-spa practices, and multi-location health brands under one query.
 *
 * The dental page stays exactly as it is and is NOT folded into this one:
 * dentistry has its own search volume, its own orthodontic cluster, and its
 * own case-study placeholder. This page exists for the healthcare buyers the
 * dental page was never written for. Cross-link both ways; do not merge.
 */
// Search snippet (<=158 chars). Kept separate from any long on-page/schema
// description, which can stay longer. Added 2026-10-03.
const META_DESCRIPTION =
  "Make sure your clinic shows up when patients ask ChatGPT, Google AI Overviews, Gemini or Claude for a healthcare provider. Audit scoped on a free call.";

export const metadata: Metadata = {
  title: "AI Visibility for Healthcare Clinics",
  description: META_DESCRIPTION,
  alternates: {
    canonical: "https://hamitahm.com/ai-visibility/ai-visibility-for-healthcare-clinics/",
  },
};

const CLINIC_CHECKS = [
  "Whether your clinic is mentioned when patients ask AI for a provider in your city or specialty",
  "Which services AI engines associate with your practice, and whether that list is complete and current",
  "Accuracy of your locations, hours, phone number, and accepted insurance or coverage in AI-generated answers",
  "How patient reviews and outcomes are summarized and represented across platforms",
  "Whether competitors are being recommended in queries your clinic should own",
  "Which sources AI engines pull from when describing your clinic, and which ones are missing, outdated, or contradicting each other",
] as const;

const PLATFORMS = [
  "ChatGPT (OpenAI)",
  "Perplexity",
  "Google AI Overviews",
  "Claude (Anthropic)",
  "Gemini",
  "Bing Copilot",
] as const;

const DELIVERABLES = [
  "A written report covering each platform: what AI says about your clinic, what it gets wrong, and where you're invisible",
  "A prioritized action plan ranked by impact and effort",
  `A ${WALKTHROUGH_MINUTES}-minute walkthrough call to review findings and next steps`,
  "14 days of follow-up questions after delivery",
] as const;

const PROOF_STATS = [
  { value: HOMECALC_HEADLINE_STAT.value, label: HOMECALC_HEADLINE_STAT.label },
  { value: HOMECALC_PROOF.timeframe, label: "Time to lift" },
  { value: "< 3 months", label: "Domain age" },
  { value: "YMYL", label: "Category" },
] as const;

const COMPARISON_ROWS = [
  [
    "What it checks",
    "How AI platforms describe your clinic in patient queries",
    "How your site ranks on Google search results",
    "Your profile in Google's local map pack",
  ],
  [
    "Platforms covered",
    "Google AI Overviews, ChatGPT, Gemini, Claude, Bing Copilot, Perplexity",
    "Google search",
    "Google Maps + local pack",
  ],
  [
    "Who controls the result",
    "Multiple data sources AI engines pull from",
    "Your website and backlinks",
    "You, directly",
  ],
  [
    "Patient outcome",
    "Whether your clinic appears in AI-generated answers",
    "Whether your clinic ranks in classic search results",
    "Whether your clinic appears in the map pack",
  ],
  [
    "Relationship to SEO & GMB",
    "Additional layer, audit runs alongside your existing SEO and GMB work",
    "Keep investing, strong SEO feeds AI citation signals",
    "Keep optimizing, GMB data feeds AI local answers",
  ],
  [
    "Pricing model",
    `${PRICE_DISPLAY}`,
    "Monthly retainer",
    "Free (Google product)",
  ],
] as const;

const PERSONAS = [
  {
    label: "Physiotherapy and rehab clinics",
    desc: "Practices competing on specific injury and recovery queries, where AI answers increasingly name a short list of providers before a patient ever calls.",
  },
  {
    label: "Medical and family clinics",
    desc: "Walk-in and family practices where AI-generated answers about symptoms, services, or wait times can point patients toward a competitor by default.",
  },
  {
    label: "Cosmetic and medical spa clinics",
    desc: "Higher-ticket, appearance- and outcome-driven queries where being the named answer in an AI comparison directly affects bookings.",
  },
  {
    label: "Multi-location healthcare brands",
    desc: "2+ locations where AI responses vary by site, hours, or services, and inconsistency across locations erodes trust before a patient ever calls.",
  },
] as const;

const FAQ_ITEMS: {
  q: string;
  a: ReactNode;
  auditLink?: boolean;
}[] = [
  {
    q: "How do I get my clinic recommended by ChatGPT?",
    a: "Make your clinic the clearest, most consistent answer to the questions patients ask AI: \"best physiotherapist for a knee injury in [city],\" \"walk-in clinic near me open now.\" That means aligned website content, Google Business Profile, directory listings, and structured data. The audit shows exactly which of these are keeping your clinic out of AI answers.",
  },
  {
    q: "Do AI tools actually recommend clinics to patients?",
    a: "Yes. Google AI Overviews, ChatGPT, Gemini, and Bing Copilot all answer questions like \"best physiotherapy clinic for a sports injury in [city]\" or \"which walk-in clinic should I go to\" with named provider recommendations. Patients who ask these questions often contact the named clinic directly, without ever opening a search results page.",
  },
  {
    q: "Is this the same as the dental clinics audit?",
    a: (
      <>
        No, this page covers the broader healthcare category: physiotherapy,
        family medicine, walk-in, cosmetic and med-spa, and multi-location
        health brands. Dentistry and orthodontics have their own dedicated
        page with a specialty-specific breakdown. See{" "}
        <Link href={DENTAL_URL} style={{ color: "var(--accent)" }}>
          AI visibility for dental clinics
        </Link>{" "}
        if that's your practice. The audit itself, and what you receive, is
        the same either way.
      </>
    ),
  },
  {
    q: "Is this the same as clinic SEO?",
    a: "No. Clinic SEO improves how your website ranks in Google's classic search results. AI visibility is an additional layer on top: it covers how AI platforms describe and recommend your clinic. Keep your SEO and GMB investments; the audit shows what's missing from the AI surface specifically. You can rank #1 on Google and still be missing from the answer ChatGPT gives a patient.",
  },
  {
    q: "My clinic has great Google reviews. Why am I not showing up in AI?",
    a: "Reviews are one signal AI engines use, but they're not enough on their own. AI platforms pull from your website content, Google Business Profile, directory listings, third-party mentions, and structured data. If any of those sources are inconsistent, outdated, or missing critical information, AI engines often skip your clinic, even with strong reviews.",
  },
  {
    q: "How quickly can I see results?",
    a: `On HomeCalc.ca (a site I own), Copilot citations rose in the weeks after the audit's changes were implemented, with the ${HOMECALC_CLAIMS.fullLiftVisible}. That is one property with no control group, not a promise of timing. Timelines vary by clinic, but the audit identifies which changes produce results fastest.`,
  },
  {
    q: "How much does the audit cost?",
    a: `${PRICE_DISPLAY}. One-time, no retainer. See the AI visibility audit page for what's included.`,
    auditLink: true,
  },
  {
    q: "What do I receive at the end?",
    a: `A written report covering each AI platform, a prioritized action plan, a ${WALKTHROUGH_MINUTES}-minute walkthrough call, and 14 days of follow-up questions.`,
  },
  {
    q: "Do you work with clinics outside major cities?",
    a: "Yes. Clinics in smaller markets often see the largest AI visibility wins, because AI engines tend to default to providers in nearby larger cities, leaving local clinics missing from answers their own patients are asking.",
  },
];

const RELATED_LINKS = [
  { label: "The full AI visibility audit", href: AUDIT_URL },
  {
    label: HOMECALC_CLAIMS.caseStudyCardLabel,
    href: CASE_STUDY_URL,
  },
  { label: "What is AI visibility?", href: "/ai-visibility/" },
  {
    label: "AI visibility for dental clinics",
    href: DENTAL_URL,
  },
  {
    label: "AI visibility for mortgage brokers",
    href: "/ai-visibility/ai-visibility-for-mortgage-brokers/",
  },
] as const;

const structuredData = {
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
          name: "AI Visibility for Healthcare Clinics",
          item: "https://hamitahm.com/ai-visibility/ai-visibility-for-healthcare-clinics/",
        },
      ],
    },
    {
      "@type": "Service",
      name: "AI Visibility Audit for Healthcare Clinics",
      serviceType: "AI Visibility Consulting for Healthcare Clinics",
      areaServed: "Canada",
      provider: { "@id": "https://hamitahm.com/#hami-tahm" },
      url: "https://hamitahm.com/ai-visibility/ai-visibility-for-healthcare-clinics/",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map(({ q, a, auditLink }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: {
          "@type": "Answer",
          text: auditLink
            ? `${PRICE_DISPLAY}. One-time, no retainer. See the AI visibility audit page for what's included.`
            : typeof a === "string"
              ? a
              : "See the dental clinics page for the specialty-specific version of this audit; coverage and deliverables are identical.",
        },
      })),
    },
  ],
};

export default function AIVisibilityHealthcareClinics() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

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
            <span>Healthcare Clinics</span>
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
              AI Visibility for Healthcare Clinics
            </h1>
          </RevealSection>

          <RevealSection delay={0.06}>
            <p
              style={{
                marginTop: 28,
                fontSize: "clamp(17px, 2vw, 20px)",
                color: "var(--muted)",
                maxWidth: "62ch",
                lineHeight: 1.65,
              }}
            >
              AI visibility for healthcare clinics is the practice of ensuring
              your practice appears, accurately and consistently, when
              patients ask AI tools like Google AI Overviews, ChatGPT, Gemini,
              or Claude for a provider. Hami Tahm audits physiotherapy,
              medical, cosmetic, and multi-location clinics across these
              platforms to identify where you're missing, misrepresented, or
              invisible in AI-generated answers, and delivers a prioritized
              action plan to fix it.
            </p>
          </RevealSection>

          <RevealSection delay={0.1}>
            <p
              style={{
                marginTop: 24,
                fontFamily: "var(--serif)",
                fontSize: "clamp(20px, 2.4vw, 24px)",
                fontWeight: 500,
                color: "var(--ink)",
                maxWidth: "42ch",
                lineHeight: 1.4,
              }}
            >
              Your patient asked ChatGPT for a clinic. Were you in the answer?
            </p>
          </RevealSection>

          <RevealSection delay={0.14}>
            <div style={{ marginTop: 32 }}>
              <Link href={AUDIT_URL} className="btn btn-primary">
                Book Your AI Visibility Audit <span className="arr">&rarr;</span>
              </Link>
            </div>
          </RevealSection>
        </div>
      </header>

      {/* Section 2: How Patients Find Clinics */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap" style={{ maxWidth: 740 }}>
          <RevealSection>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(27px, 3.6vw, 40px)",
                lineHeight: 1.12,
                letterSpacing: "-.015em",
                marginBottom: 24,
              }}
            >
              How Patients Find Clinics in 2026
            </h2>
            <p
              style={{
                fontSize: "clamp(17px, 2vw, 19px)",
                color: "var(--muted)",
                lineHeight: 1.65,
                marginBottom: 24,
              }}
            >
              Five years ago, a patient looking for a clinic opened Google,
              scanned the map pack, read a few reviews, and called the top
              result. That flow still exists. A growing share of patients now
              skip Google entirely.
            </p>
            <p
              className="dental-scenario-turn"
              style={{
                fontSize: "clamp(17px, 2vw, 19px)",
                color: "var(--muted)",
                lineHeight: 1.78,
                marginBottom: 24,
              }}
            >
              A patient opens ChatGPT and types:{" "}
              <em style={{ fontStyle: "italic", color: "var(--ink)" }}>
                &ldquo;physiotherapist near me for a knee injury.&rdquo;
              </em>{" "}
              ChatGPT answers with a paragraph that names two or three
              clinics. The patient calls one of them. They never saw a map
              pack, never read a review page, never visited your website.
            </p>
            <p
              style={{
                fontSize: "clamp(17px, 2vw, 19px)",
                color: "var(--muted)",
                lineHeight: 1.65,
              }}
            >
              The same pattern plays out on Perplexity, Google AI Overviews,
              Gemini, and Bing Copilot, and across every clinic type: family
              medicine, physiotherapy, cosmetic and med-spa, walk-in. Each
              engine generates an answer to a patient&rsquo;s question, and
              each one decides which clinics to mention. If your clinic
              isn&rsquo;t in those answers, you don&rsquo;t get the call,
              regardless of how well you rank on traditional Google search.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Section 3: Definition */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap">
          <RevealSection>
            <div className="local-panel" style={{ maxWidth: 740 }}>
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
                What AI Visibility Means for Your Practice
              </h2>
              <h3
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: 17,
                  fontWeight: 600,
                  marginTop: 24,
                  position: "relative",
                }}
              >
                What is AI visibility for healthcare clinics?
              </h3>
              <p
                style={{
                  marginTop: 16,
                  fontSize: "clamp(17px, 2vw, 19px)",
                  color: "var(--muted)",
                  lineHeight: 1.65,
                  position: "relative",
                }}
              >
                AI visibility for healthcare clinics is what an AI engine says
                about your practice when a patient asks. It covers three
                things: whether you&rsquo;re mentioned at all, what services
                and specialties you&rsquo;re associated with, and whether the
                practical details, location, hours, accepted insurance,
                service list, are accurate.
              </p>
              <p
                style={{
                  marginTop: 16,
                  fontSize: "clamp(17px, 2vw, 19px)",
                  color: "var(--muted)",
                  lineHeight: 1.65,
                  position: "relative",
                }}
              >
                AI platforms build these answers by pulling from your website,
                your Google Business Profile, third-party directories, review
                sites, and any article or social mention they can index. If
                any of those sources are missing, outdated, or inconsistent,
                the AI either skips your clinic or describes it incorrectly.
                Patients see the result, not the source.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 4: Audit Scope */}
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
              What the Audit Covers for Healthcare Clinics
            </h2>
          </RevealSection>

          <RevealSection delay={0.06}>
            <div className="deliv" style={{ marginTop: 36 }}>
              <div>
                <h3
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: 16,
                    fontWeight: 600,
                    marginBottom: 16,
                  }}
                >
                  What we check for your clinic
                </h3>
                <BulletList items={CLINIC_CHECKS} />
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
                  AI platforms covered
                </h3>
                <BulletList items={PLATFORMS} />
                <h3
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: 16,
                    fontWeight: 600,
                    marginTop: 28,
                    marginBottom: 16,
                  }}
                >
                  What you receive
                </h3>
                <BulletList items={DELIVERABLES} />
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 5: Proof */}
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
                marginBottom: 24,
              }}
            >
              Proof: Results From a Real AI Visibility Audit
            </h2>
          </RevealSection>

          <RevealSection delay={0.06}>
            <div className="cs-stat-strip" style={{ marginBottom: 28 }}>
              {PROOF_STATS.map(({ value, label }) => (
                <StatBox key={label} value={value} label={label} />
              ))}
            </div>
          </RevealSection>

          <RevealSection delay={0.1}>
            <div style={{ maxWidth: 740 }}>
              <p
                style={{
                  fontSize: "clamp(17px, 2vw, 19px)",
                  color: "var(--muted)",
                  lineHeight: 1.65,
                  marginBottom: 20,
                }}
              >
                HomeCalc.ca is a Canadian personal finance calculator site,{" "}
                {HOMECALC_PROOF.domainAge}. After an AI visibility audit by
                Hami Tahm, the site went from near-zero Copilot citations to{" "}
                {HOMECALC_PROOF.citations} in{" "}
                {HOMECALC_PROOF.timeframe}, {HOMECALC_PROOF.combinedSourceLong}
                .
              </p>
              <p
                style={{
                  fontSize: "clamp(17px, 2vw, 19px)",
                  color: "var(--muted)",
                  lineHeight: 1.65,
                  marginBottom: 24,
                }}
              >
                HomeCalc operates in financial services, one of Google&rsquo;s
                strictest YMYL categories{" "}
                <em style={{ fontStyle: "italic" }}>
                  (Your Money or Your Life)
                </em>
                . Healthcare is also a YMYL category. AI engines apply similar
                caution before citing both.
              </p>
              <p
                style={{
                  fontSize: "clamp(17px, 2vw, 19px)",
                  color: "var(--ink)",
                  fontWeight: 500,
                  lineHeight: 1.65,
                  marginBottom: 24,
                }}
              >
                This is a general method, demonstrated on a 3-month-old YMYL
                finance site, not a healthcare-specific result: no clinic
                case study exists yet (see below). The same logic should
                apply at least as well to an established clinic with real
                authority, but that is a hypothesis, not something proven
                here.
              </p>
              <blockquote
                style={{
                  margin: "0 0 24px",
                  paddingLeft: 20,
                  borderLeft: "3px solid var(--accent)",
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(17px, 2vw, 19px)",
                  fontStyle: "italic",
                  color: "var(--ink)",
                  lineHeight: 1.6,
                }}
              >
                &ldquo;I identified a specific technical change that produced
                this lift. The methodology is part of what you receive in the
                audit.&rdquo;
              </blockquote>
              <p
                style={{
                  fontSize: 15,
                  color: "var(--muted)",
                  lineHeight: 1.65,
                  marginBottom: 20,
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
                href={CASE_STUDY_URL}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: "var(--sans)",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--accent)",
                }}
              >
                Read the full HomeCalc case study <span>&rarr;</span>
              </Link>
            </div>
          </RevealSection>

          <RevealSection delay={0.14}>
            <div style={{ marginTop: 24 }}>
              <PlaceholderCard note="First healthcare clinic case study, coming soon" />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 6: Comparison */}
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
              Is This Different From Clinic SEO?
            </h2>
            <p
              style={{
                marginTop: 16,
                fontSize: "clamp(17px, 2vw, 19px)",
                color: "var(--muted)",
                maxWidth: "62ch",
                lineHeight: 1.65,
              }}
            >
              Most clinics already invest in Google SEO, Google My Business
              optimization, or a healthcare marketing agency. An AI visibility
              audit is not a replacement for any of those, it is an
              additional layer on top of the work you already do. Strong SEO
              and a complete GMB profile feed AI signals; the audit shows
              what&rsquo;s still missing from AI-generated answers.
              Here&rsquo;s how the three compare.
            </p>
          </RevealSection>

          <RevealSection delay={0.08}>
            <ComparisonTable
              columns={[
                "AI Visibility Audit",
                "Clinic SEO Agency",
                "Google My Business",
              ]}
              rows={COMPARISON_ROWS}
            />
            <p style={{ marginTop: 24, fontSize: 15, color: "var(--muted)" }}>
              Strong Google reviews and a complete GMB profile help your AI
              visibility, but they don&rsquo;t guarantee it on their own. AI
              engines pull from many more sources, and inconsistencies across
              those sources are the most common reason a clinic stays
              invisible in AI answers. Keep your SEO and GMB programs running;
              add the audit to close the AI gap.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Section 7: How It Works */}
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
              How It Works
            </h2>
          </RevealSection>
          <RevealSection delay={0.06}>
            <div style={{ marginTop: 32 }}>
              <ProcessStep
                n="1"
                title="Scope it on a free call."
                body={`${PRICE_DISPLAY}. One invoice, confirmed on the call, no retainer.`}
              />
              <ProcessStep
                n="2"
                title="The audit runs."
                body="I review your clinic across Google AI Overviews, ChatGPT, Gemini, Claude, Bing Copilot, and Perplexity."
              />
              <ProcessStep
                n="3"
                title="You receive the report."
                body={`Written report plus a ${WALKTHROUGH_MINUTES}-minute walkthrough call, usually within ${TURNAROUND}. We agree on the delivery date before work begins.`}
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 8: Who This Is For */}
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
              {PERSONAS.map(({ label, desc }) => (
                <div key={label} className="vert">
                  <div
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: 16,
                      fontWeight: 600,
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
                </div>
              ))}
            </div>
          </RevealSection>
          <RevealSection delay={0.1}>
            <p
              style={{
                marginTop: 28,
                fontSize: 15,
                color: "var(--muted)",
                lineHeight: 1.65,
              }}
            >
              Running a dental or orthodontic practice specifically? See{" "}
              <Link href={DENTAL_URL} style={{ color: "var(--accent)" }}>
                AI visibility for dental clinics
              </Link>{" "}
              for the specialty-specific breakdown.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Section 9: FAQ */}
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
              {FAQ_ITEMS.map(({ q, a, auditLink }) => (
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
                    {auditLink ? (
                      <>
                        {PRICE_DISPLAY}. One-time, no retainer.
                        See the{" "}
                        <Link href={AUDIT_URL} style={{ color: "var(--accent)" }}>
                          AI visibility audit page
                        </Link>{" "}
                        for what&rsquo;s included.
                      </>
                    ) : (
                      a
                    )}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 10: Related Reading */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <RevealSection>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(24px, 3.2vw, 34px)",
                lineHeight: 1.14,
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

      {/* Section 11: Final CTA */}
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
                Book Your Clinic AI Visibility Audit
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
                Ready to find out if patients can find your clinic in AI
                search?
              </p>
              <p
                style={{
                  marginTop: 12,
                  fontSize: 15,
                  color: "var(--muted)",
                  position: "relative",
                }}
              >
                {PRICE_DISPLAY}. The report and walkthrough usually take{" "}
                {TURNAROUND}. We agree on a delivery date before work begins.
              </p>
              <Link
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

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {items.map((item) => (
        <li key={item} className="d-row">
          <span style={{ color: "var(--accent)", flexShrink: 0 }}>&rarr;</span>
          <span style={{ color: "var(--muted)", fontSize: 15 }}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function StatBox({ value, label }: { value: string; label: string }) {
  return (
    <div className="proof-card">
      <div
        style={{
          fontFamily: "var(--serif)",
          fontSize: "clamp(28px, 3.5vw, 36px)",
          fontWeight: 500,
          color: "var(--accent)",
          letterSpacing: "-.02em",
          lineHeight: 1,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: "var(--sans)",
          fontSize: 14,
          color: "var(--muted)",
          marginTop: 10,
          lineHeight: 1.45,
        }}
      >
        {label}
      </div>
    </div>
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

function ComparisonTable({
  columns,
  rows,
}: {
  columns: readonly [string, string, string];
  rows: readonly (readonly [string, string, string, string])[];
}) {
  return (
    <>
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
              <th style={{ padding: "12px 12px 12px 0", width: "18%" }} />
              {columns.map((col) => (
                <th
                  key={col}
                  style={{
                    textAlign: "left",
                    padding: 12,
                    fontWeight: 600,
                    color: "var(--ink)",
                  }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, a, b, c]) => (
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
                {[a, b, c].map((cell, i) => (
                  <td
                    key={i}
                    style={{
                      padding: 14,
                      color: "var(--muted)",
                      verticalAlign: "top",
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="audit-comparison-mobile" style={{ marginTop: 32 }}>
        {columns.map((title, colIndex) => (
          <div key={title} className="proof-card" style={{ marginBottom: 14 }}>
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
            {rows.map(([label, a, b, c]) => {
              const value = [a, b, c][colIndex];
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
    </>
  );
}

function PlaceholderCard({ note }: { note: string }) {
  return (
    <div
      className="proof-card dental-coming-soon-card"
      style={{ borderStyle: "dashed", maxWidth: 420 }}
    >
      <div
        style={{
          fontFamily: "var(--mono)",
          fontSize: 11,
          color: "var(--accent)",
          textTransform: "uppercase",
          letterSpacing: ".08em",
        }}
      >
        Coming soon
      </div>
      <p
        style={{
          marginTop: 10,
          fontFamily: "var(--sans)",
          fontSize: 15,
          fontWeight: 600,
          color: "var(--ink)",
          lineHeight: 1.5,
        }}
      >
        {note}
      </p>
    </div>
  );
}
