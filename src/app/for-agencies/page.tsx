import type { Metadata } from "next";
import Link from "next/link";
import { RevealSection } from "@/components/Reveal";
import AgencyPartnerForm from "@/components/AgencyPartnerForm";
import { AUDIT_PLATFORMS, AUDIT_PLATFORM_COUNT_WORD, BOOKING_URL } from "@/lib/offers";
import EngagementFacts from "@/components/EngagementFacts";
import { API_BENCHMARK } from "@/lib/ai-answer-benchmark-2026-10";
import PageFit from "@/components/PageFit";
import { cta } from "@/lib/cta";

/**
 * /for-agencies/: the white-label entry point.
 *
 * WHY THIS PAGE EXISTS (2026-09-13). Agencies whose clients are asking "why does
 * a competitor show up in ChatGPT and we don't" have three options: build the
 * capability, buy a dashboard, or have someone deliver it behind their brand.
 * The third is a real market and this site had no page for it, so outreach had
 * nowhere to land and AI answers had nothing to cite for "white label AEO".
 *
 * TONE RULE, deliberate: this page does not attack a named competitor. The one
 * genuine differentiator here (a sample built on real sites, including a result
 * that is unflattering) is stated as our own fact. It is stronger asserted than
 * it would be as a comparison, and it stays true regardless of what anyone else
 * changes on their site next week.
 *
 * PRICES (Hami, 2026-11-10): no price is published anywhere, this page included.
 * Scope and price are confirmed per client on a call. Do not add a figure back
 * without a new decision from Hami.
 */

const agencyExamples = API_BENCHMARK.prompts.filter(
  (p) => p.id === API_BENCHMARK.example.promptId || p.id === 8,
);

const SLUG = "/for-agencies/";
const TURNAROUND = "7 business days";

const PAGE_URL = `https://hamitahm.com${SLUG}`;

// Title = LinkedIn Featured card title (Hami, 2026-10-23). Absolute, so the layout
// template does not append " | Hami Tahm". Description stays on the page's actual
// offer (audits on six platforms, start with one client), not a fixed scope.
const META_TITLE = "White-label AI visibility pilot for agencies";
const META_DESCRIPTION =
  "Hami Tahm runs white-label GEO and AEO audits for agencies across six AI platforms. Get a client-ready report and prioritized fixes under your brand.";

/**
 * Static OG image (1200x630 PNG in /public) instead of the root opengraph-image
 * route, which is rendered per request and served uncached (max-age=0): slow for
 * link-preview crawlers such as LinkedInBot. Absolute URL, as LinkedIn requires.
 */
const OG_IMAGE = {
  url: "https://hamitahm.com/images/og/for-agencies-pilot.png",
  width: 1200,
  height: 630,
  alt: "White-label AI visibility for agencies: audits across six AI platforms, delivered under your brand. Hami Tahm.",
  type: "image/png",
};

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  // Full objects: Next.js replaces (does not merge) the parent's openGraph/twitter
  // when a page sets them, so every field a preview crawler reads is set here.
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Hami Tahm",
    locale: "en_CA",
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@hamitahm",
    creator: "@hamitahm",
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: { index: true, follow: true },
};

const FAQ_ITEMS = [
  {
    q: "Will you ever contact my clients?",
    a: "No. You own the relationship from first conversation to invoice. I take the brief from you, deliver to you, and you present it. I do not email, call, market to, or connect with your clients on any channel. If a client wants to speak to the analyst, that happens with you on the call.",
  },
  {
    q: "Whose brand is on the report?",
    a: "Yours. The deliverable carries your logo, your colours and your contact details. My name does not appear in it. The one thing I ask is that the methodology section stays intact, because it is what makes the findings checkable if your client's developer questions them.",
  },
  {
    q: "Who actually does the work?",
    a: "I’m Hami Tahm, based in Toronto, Canada. I run every audit personally. Your agency owns the client relationship and presents the report.",
  },
  {
    q: "How long does an audit take?",
    a: `About ${TURNAROUND}, depending on the size of the site and how many prompts the market needs. You get a delivery date when the brief is agreed, before you promise anything to your client.`,
  },
  {
    q: "What does it cost me?",
    a: "Scope and price are confirmed per client on a short call, because scope genuinely varies with site size, market and how many competitors you want benchmarked. You set your own retail price and keep the margin. There is no required markup.",
  },
  {
    q: "Is there a minimum or a contract?",
    a: "No minimum and no contract. Send one client or several. The sensible way to start is a single audit on an account you already hold, so you can see the deliverable before you sell it to anyone.",
  },
  {
    q: "What if my client's developer disputes a finding?",
    a: "Then they should be able to check it, and they can. Every finding in the report carries the prompt, the engine, the country the answer was recorded from and the date. If something cannot be reproduced, tell me and I re-run it and correct the record rather than defending it.",
  },
  {
    q: "Can you implement the fixes as well?",
    a: "No. The audit includes a prioritized action plan. If your team needs detailed instructions for individual pages, I can prepare a separate roadmap. Your team or your client’s developer makes the changes.",
  },
];

function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `https://hamitahm.com${SLUG}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://hamitahm.com/" },
          { "@type": "ListItem", position: 2, name: "For Agencies", item: `https://hamitahm.com${SLUG}` },
        ],
      },
      {
        "@type": "Service",
        name: "White-Label AI Visibility Audits for Agencies",
        url: `https://hamitahm.com${SLUG}`,
        serviceType: "White-label AI visibility audits for agencies (GEO and AEO)",
        areaServed: ["Canada", "United States"],
        provider: { "@id": "https://hamitahm.com/#hami-tahm" },
        audience: { "@type": "Audience", audienceType: "Marketing and SEO agencies" },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}

export default function ForAgencies() {
  const structuredData = buildStructuredData();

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
            <Link href="/" style={{ color: "var(--faint)" }}>
              Home
            </Link>
            <span>/</span>
            <span>For Agencies</span>
          </nav>
        </RevealSection>
      </div>

      {/* Hero */}
      <header style={{ padding: "34px 0 50px" }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <RevealSection>
            <div
              style={{
                fontFamily: "var(--mono)",
                fontSize: "12.5px",
                letterSpacing: ".18em",
                color: "var(--accent)",
                textTransform: "uppercase",
                marginBottom: 22,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span
                style={{ width: 34, height: 1, background: "var(--accent)", display: "inline-block" }}
              />
              White-label &middot; Toronto, Canada
            </div>
            <h1
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(38px, 5.6vw, 60px)",
                lineHeight: 1.04,
                letterSpacing: "-.03em",
                maxWidth: "20ch",
              }}
            >
              White-label AI visibility audits for agencies
            </h1>
          </RevealSection>

          <RevealSection delay={0.08}>
            <p
              style={{
                marginTop: 26,
                fontSize: "clamp(17px, 2vw, 20px)",
                color: "var(--muted)",
                maxWidth: "58ch",
                lineHeight: 1.65,
              }}
            >
              I’m Hami Tahm, an independent AI visibility consultant in Toronto serving agencies in Canada and the United States. I run white-label GEO and AEO
              audits across {AUDIT_PLATFORM_COUNT_WORD} AI platforms. Start with one client. You get a report
              under your brand and a prioritized action plan. Your team presents the findings
              and handles implementation.
            </p>
          </RevealSection>

          <RevealSection delay={0.14}>
            <div style={{ marginTop: 32, display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
              <Link {...cta("agencies", "contact", "hero")} href={BOOKING_URL} className="btn btn-primary">
                Talk about a partnership <span className="arr">&rarr;</span>
              </Link>
              <Link {...cta("agencies", "sample-report", "hero-secondary")}
                href="/ai-visibility/sample-report/"
                style={{ fontFamily: "var(--mono)", fontSize: 13, color: "var(--faint)" }}
              >
                Or read a real sample report first &rarr;
              </Link>
              <a {...cta("agencies", "sample-report", "one-page")}
                href="/samples/white-label-ai-visibility-summary.html"
                style={{ fontFamily: "var(--mono)", fontSize: 13, color: "var(--faint)" }}
              >
                See the one-page client version &rarr;
              </a>
            </div>
            <p style={{ marginTop: 18, fontFamily: "var(--mono)", fontSize: 13, color: "var(--muted)" }}>
              Scope and price confirmed per client on a short call. {" "}
              <Link href="/ai-visibility/ai-visibility-consultant-us/" style={linkStyle}>See how I audit a US market</Link>.
            </p>
          </RevealSection>
          <RevealSection delay={0.2}>
            <EngagementFacts variant="agency" ctaPage="agencies" />
          </RevealSection>
          <RevealSection delay={0.22}>
            <PageFit current="agencies" />
            <p style={{ ...proseStyle, marginTop: 20 }}>
              Choosing between a reporting platform, a branded export and a managed audit?{" "}
              <Link href="/for-agencies/white-label-report-checklist/" style={linkStyle}>Use the six-point white-label report checklist</Link> to review a sample with your account team.
            </p>
          </RevealSection>
        </div>
      </header>

      {/* What you can sell */}
      <section style={{ padding: "50px 0" }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <RevealSection>
            <SectionLabel number="01" text="What you can sell" />
            <h2 style={h2Style}>What does the first audit include?</h2>
            <p style={{ ...proseStyle, marginTop: 20 }}>
              Your client can see which questions lead buyers to a competitor, which sources
              the answer cites and what to change first. You get the underlying evidence, too.
              A single audit stands on its own, with no monthly commitment.
            </p>
          </RevealSection>

          <RevealSection delay={0.08}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: 20,
                marginTop: 34,
              }}
            >
              <OfferCard
                step="Step 1"
                title="AI Visibility Audit"
                body={`Where the client stands across ${AUDIT_PLATFORM_COUNT_WORD} platforms, which competitors get recommended instead, and what to change first. One-time, about ${TURNAROUND}.`}
              />
              <OfferCard
                step="Step 2 (optional)"
                title="Page-level roadmap"
                body="If your developers need a detailed brief, I map each priority to specific URLs, content changes and technical tasks in the order your team can tackle them."
              />
              <OfferCard
                step="Step 3 (optional)"
                title="Monitoring"
                body="After your team ships the changes, I repeat the same buyer questions and compare the results with the original audit."
              />
            </div>
          </RevealSection>

          <RevealSection>
            <section aria-labelledby="agency-example" style={{ marginTop: 36, padding: "clamp(18px, 4vw, 32px)", border: "1px solid var(--line)", borderRadius: 16 }}>
              <h3 id="agency-example" style={{ ...h2Style, fontSize: "clamp(24px, 3vw, 32px)" }}>
                “Did the AI mention us?” A real estate example
              </h3>
              <p style={{ ...proseStyle, marginTop: 14 }}>
                On October 13, 2026, I tested ten questions about mortgage and real estate tools
                using HomeCalc.ca, my own Canadian calculator site. Here’s what an agency could
                report for two of those questions using the Perplexity Agent API.
              </p>
              {agencyExamples.map(({ id, text, perplexity }) => (
                <div key={id} style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--line)" }}>
                  <p style={{ fontSize: 17, lineHeight: 1.5 }}>“{text}”</p>
                  <p style={{ color: "var(--accent)", marginTop: 6, lineHeight: 1.6 }}>
                    HomeCalc cited in <strong>{perplexity.cited}/{perplexity.valid}</strong> answers ·
                    Named in <strong>{perplexity.named}/{perplexity.valid}</strong>
                  </p>
                </div>
              ))}
              <p style={{ ...proseStyle, marginTop: 18 }}>
                For the broker question, I’d first test a short, attributed example showing how
                a broker uses the calculator. Then I’d repeat the question and check whether
                HomeCalc appears in the answer text as well as the sources.
              </p>
              <p style={{ ...proseStyle, fontSize: 15, marginTop: 14 }}>
                Across the same two questions, the OpenAI API recorded zero citations for HomeCalc. A mention alone doesn’t establish
                a recommendation. These checks cover two APIs on one date.{" "}
                <Link href="/research/#ai-answer-benchmark" style={linkStyle}>Check all ten questions and the raw data</Link>.
              </p>
            </section>
          </RevealSection>
        </div>
      </section>

      {/* How it runs */}
      <section style={{ padding: "50px 0" }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <RevealSection>
            <SectionLabel number="02" text="How it runs behind the scenes" />
            <h2 style={h2Style}>You stay in front. I stay behind.</h2>
          </RevealSection>

          <RevealSection delay={0.08}>
            <div style={{ marginTop: 30 }}>
              <Step
                n="1"
                title="You brief me."
                body="Client URL, their market, the competitors you want benchmarked, and anything you already know. Your intake, your process. I never speak to the client to get it."
              />
              <Step
                n="2"
                title="I run the audit."
                body={`Every prompt tested across ${AUDIT_PLATFORM_COUNT_WORD} platforms: ${AUDIT_PLATFORMS.join(", ")}. Recorded with the engine, the country and the date attached to each result.`}
              />
              <Step
                n="3"
                title="You get it under your brand."
                body="Your logo, your colours, your contact details. My name is not in the deliverable. You get the underlying data too, so you can answer questions without coming back to me."
              />
              <Step
                n="4"
                title="You present it and sell what comes next."
                body="You own the meeting and the follow-on work. If a technical question comes up, message me and I will help you prepare the answer."
              />
            </div>
            <p style={{ ...proseStyle, marginTop: 24 }}>
              <strong>Preparing for a US client call?</strong> If your client asks why a competitor appeared yesterday and disappeared today, start by checking whether the same question returns a consistent list. My{" "}
              <Link href="/ai-visibility/ai-visibility-consultant-us/#chicago" style={linkStyle}>Chicago research and downloadable data</Link> show how to check that before crediting a website change.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Why this one */}
      <section style={{ padding: "50px 0" }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <RevealSection>
            <SectionLabel number="03" text="Why this one" />
            <h2 style={h2Style}>Three things you can check before you commit.</h2>
            <p style={{ ...proseStyle, marginTop: 20 }}>
              You are putting your brand on someone else&rsquo;s work. These are the parts you can
              verify yourself rather than take on trust.
            </p>
          </RevealSection>

          <RevealSection delay={0.08}>
            <div style={{ marginTop: 32 }}>
              <Reason
                title="The sample is real, including the part that looks bad."
                body={
                  <>
                    Most sample reports in this category are built on a fictional business with
                    illustrative numbers. Mine is built on sites I own, with published console data,
                    and it includes an unflattering result: a site that earned thousands of AI
                    citations while the page it actually sells earned twelve. A sample that only
                    shows wins tells you nothing about what happens when the answer is
                    unflattering.{" "}
                    <Link {...cta("agencies", "sample-report", "proof")} href="/ai-visibility/sample-report/" style={linkStyle}>
                      Read the full sample
                    </Link>
                    .
                  </>
                }
              />
              <Reason
                title="The method is published, so your client's developer can check it."
                body={
                  <>
                    How the measurement works is written down rather than described as proprietary
                    magic. That matters when you are the one in the room defending the numbers.{" "}
                    <Link {...cta("agencies", "methodology", "proof")} href="/methodology/" style={linkStyle}>
                      Methodology
                    </Link>{" "}
                    and{" "}
                    <Link href="/research/" style={linkStyle}>
                      published research
                    </Link>
                    .
                  </>
                }
              />
              <Reason
                title="One consultant, which is a limit as much as a feature."
                body="Nothing is passed to junior staff, and the person who ran the audit is the person you can ask about it. The trade is capacity: this works for agencies who can give a week of notice, and it does not work for same-day volume."
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "50px 0" }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <RevealSection>
            <SectionLabel number="04" text="What agencies ask" />
          </RevealSection>
          <RevealSection delay={0.06}>
            <div style={{ marginTop: 10 }}>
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
                  <p style={{ marginTop: 10, fontSize: 15, color: "var(--muted)", lineHeight: 1.65 }}>
                    {a}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* CTA */}
      <section id="agency-pilot" style={{ padding: "30px 0 80px", scrollMarginTop: 90 }}>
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
                How a one-client pilot works
              </h2>
              {/*
                2026-11-24: one-client pilot copy approved by Hami (independent review 94/100).
                Replaces the former "Start with one client you already have." heading and intro
                so the pilot is explained once, directly above the form. No published price,
                no ongoing commitment, no promised placement.
              */}
              {/* Same 46ch column as the form below, so the copy and the fields share one edge. */}
              <div style={{ maxWidth: "46ch", marginLeft: "auto", marginRight: "auto" }}>
              <div
                style={{
                  marginTop: 16,
                  fontSize: 16,
                  color: "var(--muted)",
                  lineHeight: 1.6,
                  position: "relative",
                  textAlign: "left",
                  display: "grid",
                  gap: 12,
                }}
              >
                <p>
                  Pick one existing client who’s asking how they show up in AI search. Send me their
                  website, target market, the service they most want buyers to find, and the
                  competitors you want compared.
                </p>
                <p>
                  I’ll test the questions those buyers ask across six AI platforms. You get a report
                  under your agency’s brand showing where the client is recommended, who appears
                  instead, which pages are cited, and what to fix first. Every finding carries the
                  prompt, engine, country and date, so you can answer questions in the client meeting.
                </p>
                <p>
                  We agree scope and price on a short call before work starts, and you get a delivery
                  date with the brief, typically about seven business days. I never contact your
                  client. You present the findings, and your team or the client’s developer decides
                  what to implement. Implementation isn’t part of the pilot.
                </p>
                <p>
                  <Link
                    href="/ai-visibility/sample-report/"
                    style={{
                      color: "var(--accent)",
                      textDecoration: "underline",
                      textUnderlineOffset: 3,
                    }}
                  >
                    Read a sample report (built on my own sites) <span className="arr">&rarr;</span>
                  </Link>
                </p>
                <p>
                  Need something shorter to show a client? The{" "}
                  <a {...cta("agencies", "sample-report", "one-page-final")} href="/samples/white-label-ai-visibility-summary.html" style={linkStyle}>
                    one-page white-label sample
                  </a>{" "}
                  carries a space for your logo and no HamiTahm branding. It uses one real test of my
                  own site: the question, the answers, the gap, three actions and the retest.{" "}
                  <a href="/samples/white-label-ai-visibility-summary.pdf" download style={linkStyle}>Download the PDF</a>.
                </p>
              </div>
              </div>
              {/*
                The closing CTA is the form itself rather than a link to /contact/.
                Sending a qualified agency visitor to a general contact page loses them
                to a second decision, and the mailto that used to sit here could not be
                measured at all, which is the whole reason paid traffic had nowhere
                trustworthy to land. See AgencyPartnerForm for the reasoning.
              */}
              <div style={{ maxWidth: "46ch", marginLeft: "auto", marginRight: "auto" }}>
                <AgencyPartnerForm />
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}

/* ── bits ─────────────────────────────────────────────────────────────── */

const h2Style: React.CSSProperties = {
  fontFamily: "var(--serif)",
  fontWeight: 500,
  fontSize: "clamp(26px, 3.6vw, 38px)",
  lineHeight: 1.12,
  letterSpacing: "-.015em",
};

const proseStyle: React.CSSProperties = {
  fontSize: "clamp(16px, 1.9vw, 18px)",
  color: "var(--muted)",
  maxWidth: "58ch",
  lineHeight: 1.65,
};

const linkStyle: React.CSSProperties = { color: "var(--accent)", fontWeight: 500 };

function SectionLabel({ number, text }: { number: string; text: string }) {
  return (
    <div
      style={{
        fontFamily: "var(--mono)",
        fontSize: 12,
        letterSpacing: ".14em",
        color: "var(--faint)",
        textTransform: "uppercase",
        marginBottom: 24,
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

function OfferCard({ step, title, body }: { step: string; title: string; body: string }) {
  return (
    <div
      style={{
        border: "1px solid var(--line)",
        borderRadius: 12,
        padding: "22px 22px",
        background: "var(--panel)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--mono)",
          fontSize: 11,
          letterSpacing: ".08em",
          textTransform: "uppercase",
          color: "var(--faint)",
        }}
      >
        {step}
      </div>
      <h3
        style={{
          fontFamily: "var(--serif)",
          fontSize: 20,
          fontWeight: 500,
          marginTop: 6,
          letterSpacing: "-.01em",
        }}
      >
        {title}
      </h3>
      <p style={{ marginTop: 10, fontSize: 14.5, color: "var(--muted)", lineHeight: 1.55 }}>{body}</p>
    </div>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="pstep">
      <div style={{ fontFamily: "var(--serif)", fontSize: 30, color: "var(--accent)", fontWeight: 400 }}>
        {n}
      </div>
      <div>
        <h3 style={{ fontFamily: "var(--serif)", fontSize: 21, fontWeight: 600, letterSpacing: "-.01em" }}>
          {title}
        </h3>
        <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 8, lineHeight: 1.6 }}>{body}</p>
      </div>
    </div>
  );
}

function Reason({ title, body }: { title: string; body: React.ReactNode }) {
  return (
    <div style={{ padding: "22px 0", borderTop: "1px solid var(--line)" }}>
      <h3 style={{ fontFamily: "var(--serif)", fontSize: 21, fontWeight: 500, letterSpacing: "-.01em" }}>
        {title}
      </h3>
      <p style={{ marginTop: 10, fontSize: 15.5, color: "var(--muted)", lineHeight: 1.65, maxWidth: "62ch" }}>
        {body}
      </p>
    </div>
  );
}
