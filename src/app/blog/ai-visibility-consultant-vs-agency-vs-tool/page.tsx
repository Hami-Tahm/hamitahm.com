import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { RevealSection } from "@/components/Reveal";
import { AuthorByline } from "@/components/AuthorByline";
import { buildBlogSchema } from "@/lib/blog-schema";
import { OFFERS, AUDIT_PRICE_DISPLAY, BOOKING_URL } from "@/lib/offers";

const SLUG = "ai-visibility-consultant-vs-agency-vs-tool";
const ARTICLE_TITLE = "AI Visibility Consultant vs Agency vs Tool";
const ARTICLE_DESCRIPTION =
  "Three ways to get AI visibility work done: software you run yourself, an agency retainer, or an independent consultant. What each one is built for, who makes the changes, and how to tell which one fits your situation.";
// Snapshot of the linked service pages. Keep unknowns explicit when rechecking.
const auditExamples = [
  {
    name: "Paul Maplesden", url: "https://www.paulmaplesden.com/services/ai-search-audit",
    sample: "Example report linked. Appendices include questions, results and scores. Full verbatim answers not stated.",
    platforms: "ChatGPT, Gemini, Google AI Overviews",
    delivery: "Consultant provides a strategy, action plan and walkthrough. Implementation owner not stated.",
    terms: "Fixed project fee. Monthly requirement and white-label terms not stated.",
  },
  {
    name: "Sillage Data", url: "https://sillagedata.com/",
    sample: "Public Moz example and individual test answers. Full answer export for every client run not stated.",
    platforms: "ChatGPT, Claude, Gemini, Perplexity",
    delivery: "Report and three suggested actions for the agency. Implementation owner not stated.",
    terms: "One-time report available. Optional monthly monitoring. Agency branding included.",
  },
  {
    name: "Verticality", url: "https://www.verticality.co/ai-visibility-audit/",
    sample: "Public anonymized CRM example. Includes full answers and sources for each question.",
    platforms: "ChatGPT, Google AI Overviews, Perplexity",
    delivery: "Agency delivers a work plan. The buyer can keep it and decide who implements it.",
    terms: "No ongoing hire required for this audit. White-label terms not stated.",
  },
];

const DATE_PUBLISHED = "2026-08-26";
const DATE_MODIFIED = "2026-12-29";
const SAMPLE_REPORT_URL = "/ai-visibility/sample-report/";
const AGENCIES_URL = "/for-agencies/";
const US_URL = "/ai-visibility/ai-visibility-consultant-us/";
const HUB_URL = "/ai-visibility/";
const CONSULTANT_CANADA_URL = "/ai-visibility/ai-visibility-consultant-canada/";
const TOOLS_URL = "/blog/best-ai-visibility-tools/";
const TOOLS_VS_AUDIT_URL = "/blog/ai-visibility-tools-vs-audit/";
const IMPLEMENTATION_URL = "/ai-visibility/implementation/";
const CHECKLIST_URL = "/blog/ai-visibility-audit-checklist/";
const COMPARISON_URL = "/blog/peec-vs-profound-vs-airops/";

const COMPARISON_ROWS = [
  {
    label: "What it actually is",
    tool: "Self-serve software you run and read yourself",
    agency: "A team, an account manager, and a monthly retainer",
    consultant: "One named person, hired for a specific diagnosis",
  },
  {
    label: "How you pay",
    tool: "Usually a subscription based on the plan",
    agency: "Usually a retainer or a project fee",
    consultant: "A one-time quote after a free call",
  },
  {
    label: "What you get",
    tool: "Dashboards and citation data",
    agency: "Strategy, content, and execution across channels",
    consultant: "Diagnosis, competitor gaps, and a prioritized fix list",
  },
  {
    label: "Who does the analysis",
    tool: "You do, from the data it shows you",
    agency: "Whoever on the team is staffed to your account",
    consultant: "The consultant, directly, with no handoff",
  },
  {
    label: "Who ships the fixes",
    tool: "You, or whoever runs your site",
    agency: "The agency's own team, as part of the retainer",
    consultant: "Your existing developer: the plan is built for handoff",
  },
  {
    label: "Best for",
    tool: "Teams who already know what to fix and just want tracking",
    agency: "Businesses that want one team handling many channels at once",
    consultant: "Businesses that want a clear diagnosis without a retainer",
  },
] as const;

/**
 * Decision table and examples, added 2026-12-28. No prices (the ranges that used to
 * sit on this page had no source) and no ranking of providers, ours included.
 */
const DECISION_ROWS = [
  { need: "Someone to make the changes", tool: "No", agency: "Yes, if it is in the scope", consultant: "No, your team does" },
  { need: "You have a team that can act", tool: "Good fit", agency: "May be more than you need", consultant: "Good fit" },
  { need: "Depth of source review", tool: "Shows cited URLs; you interpret them", agency: "Varies, so ask to see an example", consultant: "Each cited page is opened and explained" },
  { need: "Ongoing monitoring", tool: "Its main strength", agency: "Often part of the contract", consultant: "Optional, after the audit" },
  { need: "What you end up with", tool: "A dashboard and alerts", agency: "Finished work, plus reports", consultant: "A report and a prioritized action plan" },
] as const;

const EXAMPLES = [
  {
    who: "A local business",
    text: "A heating company with three trucks and a part-time web person. If nobody can edit the site or write pages, an agency that does the work is the better choice. If the web person can make changes but doesn’t know which ones matter, a one-time audit gives them a list.",
  },
  {
    who: "A SaaS company",
    text: "A software company with an in-house content team that already knows its competitors and its buyer questions. A tracking tool is the better first purchase, because the team can read the data and act on it every week. An audit helps if the numbers move and nobody can explain why.",
  },
  {
    who: "A marketing agency",
    text: "An agency whose clients have started asking about ChatGPT. If it has analysts with time, a tool is enough. If it wants to answer one client well before building a service, it can bring in a consultant to run the audit under the agency’s brand.",
  },
] as const;

const FAQ_ITEMS = [
  {
    q: "When should you hire an AI SEO agency?",
    a: "Hire an AI SEO agency when you need the work done, not only explained: pages written, technical fixes shipped and listings corrected, month after month, with no one in-house to do it. Before you sign, ask who will do each task, how they check the sources behind AI answers, and what you keep if you leave. If you already have people who can make the changes, a one-time audit or a tracking tool may be enough.",
  },
  {
    // Literal match for the exact question buyers ask AI engines, added
    // 2026-08-29 after citation tracking showed this article underperforming
    // on that precise phrasing despite covering the substance elsewhere.
    q: "Should I hire an AI visibility consultant, an SEO agency, or use an AI visibility tool?",
    a: "It depends on whether you've already diagnosed the problem. If you already know what to fix and just want to track progress, a tool is enough. If you need one team coordinating strategy, content, and execution across several channels on an ongoing basis, an agency fits. If you want a clear answer to where you're invisible in AI search and why, without committing to a retainer, hire an independent consultant for a one-time audit first: most businesses asking this question are in that third position.",
  },
  {
    q: "What's the difference between an AI visibility consultant and an agency?",
    a: "Scale and structure, mostly. An agency staffs a team against your account, usually bills a retainer or project fee, and coordinates strategy, content, and execution across whatever channels are in scope. An independent consultant is one named person doing the analysis directly, usually for a flat one-time fee, without a retainer or a rotating account team.",
  },
  {
    q: "Is a tool enough, or do I need to hire someone?",
    a: "Depends on whether you already know what to fix. A tool is enough if you have the in-house expertise to read the data and act on it: it's tracking, not strategy. If you don't yet know why you're invisible on the queries that matter, or what to prioritize, a tool gives you more dashboards without answering that question. See tools vs audit for that comparison in more depth.",
  },
  {
    q: "Why not just hire an agency for AI visibility?",
    a: "Sometimes you should, if you need several channels coordinated by one team and have the budget for an ongoing retainer. The tradeoff is commitment and structure: you pay for ongoing capacity, and your account may be staffed by whoever the agency assigns. If what you actually need is a one-time diagnosis, that's a lot of ongoing cost for a question that doesn't need to be asked every month.",
  },
  {
    q: "Can an independent consultant really replace an agency?",
    a: "For a full-service, many-channel retainer: no, and that's not the pitch. For a specific, bounded question (where are AI engines citing us, where aren't they, and what should we fix first), one consultant who does the work personally, with no account-manager layer, covers exactly that without the retainer commitment. Larger, ongoing execution across many channels is genuinely an agency's strength.",
  },
  {
    q: "How much does each option cost?",
    a: "It depends on scope, so compare written quotes. Tools usually charge a subscription based on the plan. Agencies usually charge a retainer or a project fee. My audit is a one-time quote, confirmed on a free call, with no retainer required to start. Ask every provider what the price includes and who makes the changes.",
  },
] as const;

const blogGraph = buildBlogSchema({
  slug: SLUG,
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
})["@graph"];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    ...blogGraph,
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

// Search snippet (<=158 chars). Kept separate from any long on-page/schema
// description, which can stay longer. Added 2026-10-03.
const META_DESCRIPTION =
  "Software, an agency retainer, or an independent consultant: what each AI visibility option is built for, who makes the changes, and when to hire an agency.";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: META_DESCRIPTION,
};

const linkStyle = {
  color: "var(--accent)",
  textDecoration: "underline",
  textUnderlineOffset: 3,
  textDecorationThickness: 1,
} as const;

const labelStyle = {
  fontWeight: 600,
  color: "var(--ink)",
} as const;

export default function ConsultantVsAgencyVsToolPost() {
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
            <Link href={HUB_URL} style={{ color: "var(--muted)" }}>
              AI Visibility
            </Link>
            <span>/</span>
            <Link href="/blog/" style={{ color: "var(--muted)" }}>
              Blog
            </Link>
            <span>/</span>
            <span>Consultant vs Agency vs Tool</span>
          </nav>
        </RevealSection>
      </div>

      <header style={{ padding: "24px 0 26px" }}>
        <div className="wrap">
          <RevealSection>
            <div
              style={{
                fontFamily: "var(--mono)",
                fontSize: "11.5px",
                letterSpacing: ".1em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: 16,
              }}
            >
              Strategy
            </div>
          </RevealSection>

          <RevealSection delay={0.06}>
            <h1
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(34px, 5vw, 52px)",
                lineHeight: 1.08,
                letterSpacing: "-.025em",
              }}
            >
              AI visibility consultant vs agency vs tool:{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
                which one actually fits what you need?
              </em>
            </h1>
          </RevealSection>

          <RevealSection delay={0.12}>
            <p
              style={{
                fontFamily: "var(--serif)",
                fontStyle: "italic",
                fontSize: 21,
                color: "var(--muted)",
                marginTop: 18,
                lineHeight: 1.5,
              }}
            >
              Software you run yourself, a team on retainer, or one person
              hired for a specific diagnosis: three genuinely different
              ways to get this work done, not three tiers of the same thing.
            </p>
          </RevealSection>

          <RevealSection delay={0.18}>
            <AuthorByline date="Updated December 29, 2026" readTime="11 min read" />
            <p style={{ marginTop: 18, maxWidth: "70ch", color: "var(--muted)" }}>
              I sell one of these services. I’m an independent consultant who delivers one-time audits.
              You can <a href="#compare-audits" style={linkStyle}>compare three other providers’ public offers</a> below.
            </p>
          </RevealSection>
        </div>
      </header>

      <article>
        <div
          className="wrap"
          style={{
            fontFamily: "var(--serif)",
            fontSize: 20,
            lineHeight: 1.72,
            color: "#2a2824",
            maxWidth: 740,
          }}
        >
          <RevealSection>
            <div
              style={{
                background: "var(--panel)",
                border: "1px solid var(--line-strong)",
                borderLeft: "3px solid var(--accent)",
                borderRadius: 10,
                padding: "24px 26px",
                margin: "6px 0 36px",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  marginBottom: 10,
                }}
              >
                Verdict: should you hire a consultant, an agency, or use a tool?
              </div>
              <p
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: 16,
                  color: "var(--ink)",
                  lineHeight: 1.55,
                  margin: 0,
                }}
              >
                A tool is right if you already know what to fix and just want
                tracking. An agency is right if you want one team coordinating
                several channels on an ongoing retainer. An independent
                consultant is right if you want a specific diagnosis and a
                prioritized fix list, without signing up for either of the
                other two. Most businesses asking this question haven&rsquo;t
                yet diagnosed the problem, which is why a one-time audit from
                a consultant (not a retainer or a dashboard) is usually the
                right first step.
              </p>
            </div>
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 26 }}>
              These get talked about as if they're competing options for the
              same job. They aren't, quite; they solve different parts of
              the problem, at different scales. Below is what each is
              built to do, who makes the changes, and which one fits a given
              situation.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="01" text="What each one is actually built to do" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <div
              style={{
                overflowX: "auto",
                margin: "0 0 26px",
                border: "1px solid var(--line-strong)",
                borderRadius: 10,
              }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontFamily: "var(--sans)",
                  fontSize: 14.5,
                }}
              >
                <thead>
                  <tr style={{ background: "var(--panel)" }}>
                    {["", "Tool", "Agency", "Consultant"].map((h) => (
                      <th
                        key={h}
                        style={{
                          textAlign: "left",
                          padding: "10px 12px",
                          borderBottom: "1px solid var(--line-strong)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label}>
                      <td
                        style={{
                          padding: "10px 12px",
                          borderBottom: "1px solid var(--line)",
                          fontWeight: 600,
                          color: "var(--ink)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {row.label}
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--line)" }}>
                        {row.tool}
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--line)" }}>
                        {row.agency}
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--line)" }}>
                        {row.consultant}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ marginBottom: 26 }}>
              For a deeper look at the tool-vs-audit half of this specifically,
              see{" "}
              <Link href={TOOLS_VS_AUDIT_URL} style={linkStyle}>
                AI visibility tools vs audit
              </Link>
              . For a comparison of specific tools by name, see{" "}
              <Link href={TOOLS_URL} style={linkStyle}>
                the best AI visibility tools
              </Link>{" "}
              or{" "}
              <Link href={COMPARISON_URL} style={linkStyle}>
                Profound vs AirOps vs Peec
              </Link>
              .
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="02" text="The honest tradeoff in each" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 26 }}>
              <strong style={labelStyle}>A tool</strong> is the cheapest option
              and the only one that gives you ongoing, self-serve data. Its
              limit isn't the data: it's that a dashboard doesn't tell you
              why a number is what it is, or what to do about it. That
              analysis is on you.
            </p>
            <p style={{ marginBottom: 26 }}>
              <strong style={labelStyle}>An agency</strong> is built for
              breadth: one team coordinating strategy, content, and execution
              across several channels at once, which is genuinely valuable
              when that's what you need. The tradeoff is commitment and
              structure: you pay for ongoing capacity, and the
              person actually doing the analysis on your account may not be
              the person you spoke to when you signed. See{" "}
              <Link href={CONSULTANT_CANADA_URL} style={linkStyle}>
                what an AI visibility consultant in Canada does differently
              </Link>.
            </p>
            <p style={{ marginBottom: 26 }}>
              <strong style={labelStyle}>An independent consultant</strong> is
              built for a bounded question (where are you cited, where
              aren't you, and what should you fix first), done by one named
              person, usually for a flat fee, with no retainer required to
              start. The honest limit: a consultant working this way
              generally isn't the one implementing the fixes. The output is a
              plan{" "}
              <Link href={IMPLEMENTATION_URL} style={linkStyle}>
                built for your own developer to ship
              </Link>
              , not a promise of done-for-you execution, which is a feature
              for some businesses and a gap for others, depending on whether
              you already have someone who can act on it.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="03" text="Which one fits your situation" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <ul style={{ margin: "0 0 26px 22px" }}>
              <li style={{ marginBottom: 11 }}>
                <strong style={labelStyle}>You already know what's wrong
                and just want to track progress</strong>: a tool.
              </li>
              <li style={{ marginBottom: 11 }}>
                <strong style={labelStyle}>You need one team running
                strategy, content, and execution across several channels at
                once</strong>: an agency.
              </li>
              <li style={{ marginBottom: 11 }}>
                <strong style={labelStyle}>You want a clear answer to "where
                are we invisible and why," without signing an ongoing
                retainer</strong>: a consultant.
              </li>
              <li style={{ marginBottom: 11 }}>
                <strong style={labelStyle}>You're not sure yet</strong>: run
                through the{" "}
                <Link href={CHECKLIST_URL} style={linkStyle}>
                  free audit checklist
                </Link>{" "}
                first. What it turns up usually makes the choice obvious.
              </li>
            </ul>
          </RevealSection>

          <div id="hire-an-agency" style={{ scrollMarginTop: 110 }}>
          <RevealSection>
            <SectionLabel number="04" text="When should you hire an AI SEO agency?" />
          </RevealSection>
          </div>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 26 }}>
              Hire an agency when you need the work done, not only explained. If
              pages have to be written, technical fixes shipped and listings
              corrected every month, and nobody in-house can do it, an audit will
              leave you with a good list and no one to work through it.
            </p>
            <p style={{ marginBottom: 26 }}>
              Choose a tool instead if you know your buyer questions and have
              someone who will read the data each week. Choose a consultant if you
              have people who can make changes and need to know which changes to
              make.
            </p>
            <div style={{ overflowX: "auto", margin: "0 0 30px", border: "1px solid var(--line-strong)", borderRadius: 10 }}>
              <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse", fontFamily: "var(--sans)", fontSize: 14.5, lineHeight: 1.5 }}>
                <caption style={{ textAlign: "left", padding: "12px 12px 8px", fontWeight: 600, color: "var(--ink)" }}>
                  Decide by what you need
                </caption>
                <thead>
                  <tr style={{ background: "var(--panel)" }}>
                    {["What you need", "Tool", "Agency", "Consultant"].map((h) => (
                      <th key={h} scope="col" style={{ textAlign: "left", padding: "10px 12px", borderBottom: "1px solid var(--line-strong)" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {DECISION_ROWS.map((r) => (
                    <tr key={r.need}>
                      <th scope="row" style={{ textAlign: "left", verticalAlign: "top", padding: "10px 12px", borderBottom: "1px solid var(--line)", fontWeight: 600, color: "var(--ink)" }}>{r.need}</th>
                      {[r.tool, r.agency, r.consultant].map((v, i) => (
                        <td key={i} style={{ verticalAlign: "top", padding: "10px 12px", borderBottom: "1px solid var(--line)" }}>{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: 23, fontWeight: 600, color: "var(--ink)", marginBottom: 14 }}>
              Three examples
            </h3>
            {EXAMPLES.map(({ who, text }) => (
              <p key={who} style={{ marginBottom: 20 }}>
                <strong style={labelStyle}>{who}.</strong> {text}
              </p>
            ))}
            <p style={{ marginBottom: 26 }}>
              These examples are illustrative. You can also read{" "}
              <Link href={SAMPLE_REPORT_URL} style={linkStyle}>a full sample report</Link>.
            </p>
            <p style={{ marginBottom: 26 }}>
              <strong style={labelStyle}>One test for a US audit provider.</strong> Ask to see two answers to the same local question. If the first link stays the same, will the report show which other businesses appeared or disappeared? In my{" "}
              <Link href={US_URL + "#chicago"} style={linkStyle}>18 Chicago comparisons</Link>, tracking only the first domain would have missed seven changes to the set of links. Agencies can also review my{" "}
              <Link href={AGENCIES_URL} style={linkStyle}>white-label audits</Link>.
            </p>
          </RevealSection>

          <RevealSection>
            <InlineAuditCTA />
          </RevealSection>

          <RevealSection>
            <section id="compare-audits" style={{ scrollMarginTop: 104 }}>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1.16 }}>How to compare AI visibility audit services</h2>
              <p style={{ marginBlock: 18 }}>
                I selected three examples with a public sample, named platforms and a description of the deliverable.
                Each represents a different buying situation. The rows are alphabetical. I reviewed the linked pages on December 29, 2026.
                I did not buy or test these services. “Not stated” means I could not verify that detail on the page I reviewed.
              </p>
              <div role="region" aria-label="Audit provider comparison" tabIndex={0} style={{ overflowX: "auto", border: "1px solid var(--line-strong)", borderRadius: 10 }}>
                <table style={{ width: "100%", minWidth: 710, borderCollapse: "collapse", fontFamily: "var(--sans)", fontSize: 14.5, lineHeight: 1.5 }}>
                  <caption style={{ textAlign: "left", padding: 12 }}>Published audit offers · Each provider name links to the source for its row.</caption>
                  <thead><tr style={{ background: "var(--panel)" }}>
                    {["Provider", "Sample and raw answers", "Platforms", "Delivery and implementation", "Commitment and branding"].map(h =>
                      <th key={h} scope="col" style={{ padding: 10, textAlign: "left" }}>{h}</th>)}
                  </tr></thead>
                  <tbody>{auditExamples.map(row => (
                    <tr key={row.name} style={{ borderTop: "1px solid var(--line)", verticalAlign: "top" }}>
                      <th scope="row" style={{ textAlign: "left", padding: 10 }}><a href={row.url} style={linkStyle}>{row.name}</a></th>
                      {[row.sample, row.platforms, row.delivery, row.terms].map(text => <td key={text} style={{ padding: 10 }}>{text}</td>)}
                    </tr>
                  ))}</tbody>
                </table>
              </div>
              <p style={{ marginBlock: 20 }}>If a client disputes a finding, will you be able to show the answer and its source? Ask for one complete example before signing. Use the <Link href="/for-agencies/white-label-report-checklist/" style={linkStyle}>six-point report checklist</Link> to verify it. To correct a row, <Link href="/contact/" style={linkStyle}>send the public source and the detail that changed</Link>.</p>
            </section>
          </RevealSection>
          <RevealSection>
            <SectionLabel number="05" text="Frequently asked questions" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <div style={{ marginBottom: 36 }}>
              {FAQ_ITEMS.map(({ q, a }) => (
                <div className="faq-item" key={q}>
                  <h3
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: 21,
                      fontWeight: 600,
                      letterSpacing: "-.01em",
                      color: "var(--ink)",
                    }}
                  >
                    {q}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: 16,
                      color: "var(--muted)",
                      marginTop: 10,
                      lineHeight: 1.65,
                    }}
                  >
                    {a}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontFamily: "var(--sans)",
                fontSize: 15,
                color: "var(--muted)",
                lineHeight: 1.65,
                marginBottom: 12,
              }}
            >
              For the full{" "}
              <Link href={HUB_URL} style={linkStyle}>
                AI visibility
              </Link>{" "}
              strategy framework, see the hub. For the specific case against
              an agency retainer, see{" "}
              <Link href={CONSULTANT_CANADA_URL} style={linkStyle}>
                AI visibility consultant in Canada
              </Link>
              .
            </p>
            <p
              style={{
                fontFamily: "var(--sans)",
                fontSize: 15,
                color: "var(--muted)",
                lineHeight: 1.65,
              }}
            >
              <em>
                Hami Tahm is an independent AI visibility consultant based in
                Toronto.
              </em>
            </p>
            <p
              style={{
                fontFamily: "var(--sans)",
                fontSize: 14,
                color: "var(--faint)",
                lineHeight: 1.65,
                marginTop: 18,
                paddingTop: 16,
                borderTop: "1px solid var(--line)",
              }}
            >
              <strong style={{ color: "var(--muted)", fontWeight: 600 }}>
                Disclosure:
              </strong>{" "}
              This article is educational and also describes a service I
              sell. It doesn&rsquo;t rank providers, and
              an agency or a tool is the better choice in several of the cases above.
            </p>
          </RevealSection>
        </div>

        <div className="wrap" style={{ maxWidth: 740 }}>
          <RevealSection>
            <div
              style={{
                padding: "44px 0 30px",
                borderTop: "1px solid var(--line)",
                marginTop: 44,
              }}
            >
              <div
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 12,
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                  color: "var(--faint)",
                  marginBottom: 22,
                }}
              >
                Keep reading
              </div>

              <KeepReadingLink
                href={TOOLS_VS_AUDIT_URL}
                title="AI Visibility Tools vs Audit"
                tag="Strategy"
              />
              <KeepReadingLink
                href={CHECKLIST_URL}
                title="The AI Visibility Audit Checklist"
                tag="Strategy"
              />
              <KeepReadingLink
                href={CONSULTANT_CANADA_URL}
                title="AI Visibility Consultant in Canada"
                tag="Service"
              />
            </div>
          </RevealSection>
        </div>
      </article>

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
                One consultant. One diagnosis. No retainer.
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
                Cross-platform citation analysis, accuracy review, competitor
                gap mapping, and a prioritized action plan.{" "}
                {AUDIT_PRICE_DISPLAY}.
              </p>
              <Link
                href={OFFERS.checker.href}
                className="btn btn-primary"
                style={{ marginTop: 30, position: "relative" }}
              >
                Run the free AI Visibility Check{" "}
                <span className="arr">&rarr;</span>
              </Link>
              <Link
                href={BOOKING_URL}
                className="btn btn-ghost"
                style={{ marginTop: 14, marginLeft: 12, position: "relative" }}
              >
                Or book a free call
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}

function SectionLabel({ number, text }: { number: string; text: string }) {
  return (
    <h2
      style={{
        fontFamily: "var(--mono)",
        fontSize: 12,
        fontWeight: 400,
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
    </h2>
  );
}

function InlineAuditCTA() {
  return (
    <div
      style={{
        background: "var(--panel)",
        border: "1px solid var(--line-strong)",
        borderRadius: 14,
        padding: "30px 32px",
        margin: "42px 0",
        boxShadow:
          "0 1px 2px rgba(24,23,21,.04),0 12px 40px -26px rgba(24,23,21,.16)",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--serif)",
          fontSize: 22,
          fontWeight: 600,
          letterSpacing: "-.01em",
        }}
      >
        Want the consultant option?
      </h3>
      <p
        style={{
          fontFamily: "var(--sans)",
          fontSize: "14.5px",
          color: "var(--muted)",
          margin: "8px 0 18px",
          lineHeight: 1.55,
        }}
      >
        One consultant, all six major platforms, a one-time fee quoted on a free call, no retainer to
        get started.
      </p>
      <Link href={OFFERS.audit.href} className="btn btn-primary">
        Book an AI Visibility Audit <span className="arr">&rarr;</span>
      </Link>
    </div>
  );
}

function KeepReadingLink({
  href,
  title,
  tag,
}: {
  href: string;
  title: string;
  tag: string;
}) {
  return (
    <Link
      href={href}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        gap: 20,
        padding: "15px 0",
        borderBottom: "1px solid var(--line)",
        transition: "padding-left .2s",
      }}
    >
      <span
        style={{
          fontFamily: "var(--serif)",
          fontSize: 19,
          fontWeight: 500,
          color: "var(--ink)",
        }}
      >
        {title}
      </span>
      <span
        style={{
          fontFamily: "var(--mono)",
          fontSize: "11.5px",
          color: "var(--faint)",
          whiteSpace: "nowrap",
        }}
      >
        {tag}
      </span>
    </Link>
  );
}
