import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { RevealSection } from "@/components/Reveal";
import { AuthorByline } from "@/components/AuthorByline";
import { buildBlogSchema } from "@/lib/blog-schema";
import { cta } from "@/lib/cta";
import ComparisonTable from "@/components/ComparisonTable";

const SLUG = "peec-vs-profound-vs-airops";
/*
 * TITLE ORDER IS A SEARCH DECISION, NOT A STYLE ONE - changed 2026-08-24
 *
 * This page was called "Peec vs Profound vs AirOps" for two and a half months and
 * earned, in the last 28 days: 2,832 impressions and ZERO clicks, at positions
 * between 5.5 and 9.8. Search Console shows what people actually type:
 *
 *   profound vs airops                     437 impressions, position 9.8
 *   airops vs profound which is better     position 5.5
 *   does airops outperform profound        position 6.3
 *
 * Nobody searches "peec vs". The page led with the one brand the query does not
 * contain, so the title never matched the search and the result was never clicked.
 * Ranking on page one and taking no clicks is a title problem, not a content one.
 *
 * Bing's AI Performance report says the same thing independently: the grounding
 * queries citing this domain are "Profound vs Share of Model", "Profound vs AirOps",
 * "AirOps AI visibility products competitors": Profound leads every one.
 *
 * ⚠️ Peec stays IN the title and in the comparison. It is the cheapest published
 * entry point of the three and dropping it would make the page less useful. It just
 * does not go first.
 */
const ARTICLE_TITLE =
  "Profound vs AirOps vs Peec (2026): Pricing & Best Fit";
const ARTICLE_DESCRIPTION =
  "Profound, AirOps and Peec AI compared on published pricing, AI-engine coverage and what each is actually built to do. Includes a worked example for checking citation accuracy.";
const DATE_PUBLISHED = "2026-06-09";
const DATE_MODIFIED = "2026-12-24";
/*
 * 2026-10-02: FULL RE-VERIFICATION, AND THE PAGE WAS WRONG IN WAYS THAT MATTERED.
 *
 * This is the business page AI engines cite most: 814 Google AI-feature impressions
 * and 903 Copilot citations in the three months to Sep 29. Whatever it says gets
 * repeated in AI answers with this site's name on it. Re-reading all three pricing
 * pages found:
 *
 *   - Profound removed its self-serve brand plans. The $99 Starter and $399 Growth
 *     tiers this page was built around no longer exist; brands get a free 7-day trial
 *     and then Enterprise. The only published Profound price is now on the AGENCY
 *     tab: Agency Growth, $99/month plus $399/month per client workspace.
 *   - Peec added an Advanced tier ($495) and renamed nothing else, so "$505
 *     Enterprise" in section 02 was wrong twice. Prices shown are monthly billing;
 *     annual is 15% off per Peec's FAQ, so "billed annually" was also wrong.
 *     Perplexity left the self-serve pick list (now an add-on); Enterprise goes to 13.
 *   - Peec now lists gap analysis, recommended actions and agent actions. "Peec shows
 *     the problem, not the fix" is no longer true and is gone.
 *   - AirOps raised task allowances (Solo 35,000, Pro 100,000) and Pro now covers
 *     "7+ answer engines". Prompt counts are no longer on the page, so they are gone.
 *
 * Also removed, independent of the vendors: every sentence that ranked a tool on data
 * accuracy (Profound "most complete", "reference-class"; BrightEdge "the claim holds";
 * "most data-accurate option"), because the page itself says nothing here was
 * measured for accuracy. And two illustrative percentages (62% vs 8%, 14 of 20)
 * that read as findings.
 */
// 2026-08-26: added an "at a glance, best fit by situation" table right above
// the existing "In short" verdict: a persona-based read (monitoring-only,
// content workflow, enterprise, small budget) distinct from the capability
// comparison in QUICK_COMPARISON_ROWS further down. Title/H1 order left as-is
// (already fixed 2026-08-24 to match actual query phrasing).

/**
 * VERIFICATION RULE FOR THIS PAGE
 *
 * Every price and engine list below was read from the vendor's own pricing page on
 * DATE_VERIFIED and carries a `source` URL. If you cannot open that URL and see the
 * figure, change the figure, never the date.
 *
 * The first version of this post got the central claim wrong. It said Profound
 * covers "10+ engines" and led the comparison with that. Profound's own pricing page
 * says up to NINE, and only on Enterprise; the $399 Growth plan tracks three. A
 * comparison post whose headline differentiator is wrong is worse than no post.
 *
 * Peec's prices do not appear in the page source: the site is Framer and renders
 * them client-side. They were read from the rendered page in a browser. Anything
 * fetched without JavaScript will show plan names and no numbers.
 */
/*
 * 2026-11-13 (CIT-06): all three pricing pages re-read in a browser (rendered).
 *   - Peec: prices unchanged. Perplexity is back in the self-serve pick list (ChatGPT,
 *     Perplexity, AI Overview, AI Mode, Gemini, Naver AI Briefing, ERNIE, Bing AI Mode;
 *     Copilot no longer named); extra models are add-ons from $30/mo; Enterprise "Up to
 *     26 LLM models tracked" (was 13); the Enterprise list adds API models incl. Claude,
 *     Grok, DeepSeek, Qwen, Mistral, Meta Wonder and Exa (browser, Nov 13). Prices ARE
 *     now in the server HTML too.
 *   - Profound: Enterprise "Up to 10 Answer Engines" (adds Muse Spark and Qwen; no
 *     Copilot). Agency tab no longer shows a base price for Agency Growth; it shows
 *     $399/mo per client workspace and "+5 Trial Workspaces for $199/month". Both brand
 *     plans include unlimited seats, so "seats" is not a sales lever.
 *   - AirOps: Pro "Insights Across 10+ Answer Engines" (was 7+); the homepage no
 *     longer uses the "growth platform for AI search" tagline.
 */
const DATE_VERIFIED = DATE_MODIFIED;
const DATE_VERIFIED_HUMAN = "December 24, 2026";

const SRC = {
  peec: "https://peec.ai/pricing",
  peecAgencies: "https://peec.ai/pricing-agencies",
  profound: "https://www.tryprofound.com/pricing",
  airops: "https://www.airops.com/pricing",
  semrush: "https://www.semrush.com/pricing/ai/",
} as const;
const AUDIT_URL = "/ai-visibility/ai-visibility-audit/";
const HUB_URL = "/ai-visibility/";
const TOOLS_URL = "/blog/best-ai-visibility-tools/";
const TOOLS_VS_AUDIT_URL = "/blog/ai-visibility-tools-vs-audit/";

// Persona-fit verdict, separate from QUICK_COMPARISON_ROWS below (which compares
// capabilities). This answers "which one for my situation" in one glance, before
// the reader has to read the capability table to work that out themselves.
const BEST_FOR_ROWS = [
  {
    label: "Peec AI vs AirOps",
    choice: "Peec for a weekly citation report. AirOps for a team that also produces and publishes content.",
    check: "Can the editor turn a missing citation into a brief for the right page?",
  },
  {
    label: "AirOps vs Profound",
    choice: "Profound for enterprise monitoring and referral analysis. AirOps for editorial workflows.",
    check: "Ask both to show the answer, cited URLs and competitor mentions for one buyer question.",
  },
  {
    label: "Peec AI vs Profound",
    choice: "Peec for a published starting price. Profound for a custom tracking plan with marketing agents.",
    check: "Price the same prompts, markets and engines in both plans.",
  },
] as const;

const QUICK_COMPARISON_ROWS = [
  {
    label: "Built to do",
    peec: "Track citations and share of voice across AI answers",
    profound: "Monitor answer engines, plus agents and AI-referral analytics",
    airops: "Connect AI search insights to content production",
  },
  {
    label: "Published coverage",
    peec: "Choose 3 on Starter, Pro or Advanced. Up to 26 models on Enterprise.",
    profound: "Up to 11 answer engines on Enterprise, including Claude, Grok and Google AI Mode.",
    airops: "10+ answer engines on Pro. Confirm your specific engines before buying.",
  },
  {
    label: "Brand pricing",
    peec: "$95 Starter / $245 Pro / $495 Advanced per month, billed monthly. Enterprise is custom.",
    profound: "Custom Enterprise quote",
    airops: "Free start offered. Ask for the paid price.",
  },
  {
    label: "Prompt allowance",
    peec: "50 / 150 / 350 on the three self-serve plans",
    profound: "Custom, with daily tracking",
    airops: "Ask for the prompt limit separately from the 75,000 production tasks on Pro.",
  },
  {
    label: "Tells you what to fix?",
    peec: "Gap analysis, recommended actions and agent actions",
    profound: "AI Marketer and agents act on what tracking finds",
    airops: "Opportunity reports feed a content workflow",
  },
] as const;

// Visible answers and the FAQ graph share the same dated plan evidence.
const FAQ_ITEMS = [
  {
    q: "Peec AI vs AirOps: which is better?",
    a: "I would choose Peec for a team that already writes its own content and wants a repeatable citation report. Starter includes 50 prompts and three models for $95 a month. Choose AirOps if the same team needs to take a finding through content production and publishing.",
  },
  {
    q: "AirOps vs Profound: which is better for tracking AI visibility?",
    a: "I would shortlist Profound for enterprise monitoring across markets, especially if you also want to investigate AI referral traffic. AirOps is a better fit when an editor needs to turn the findings into updates inside a publishing workflow. Ask both vendors to demonstrate your target region and language.",
  },
  {
    q: "Does AirOps outperform Profound in citation visibility?",
    a: "There is no head-to-head accuracy result in this review. To test detection, compare each tool’s recorded citations with the links in its saved answers. To test whether your own site gets cited more often, repeat the same buyer questions before and after a specific change.",
  },
  {
    q: "Which covers more AI models, Profound or AirOps?",
    a: `As of ${DATE_VERIFIED_HUMAN}, Profound lists up to 11 answer engines on Enterprise and AirOps lists 10+ on Pro. Those ranges overlap. A search product can use several underlying models, so the published counts cannot establish which vendor covers more distinct models.`,
  },
  {
    q: "Is Peec or Profound better for AI visibility tracking?",
    a: "Peec makes it easy to budget for a small, fixed set of questions. Profound offers custom daily tracking and marketing agents. Compare quotes on the same set of engines and markets if your team needs more than Peec’s three included models.",
  },
  {
    q: "Does AirOps track AI citations?",
    a: "Yes. Its Insights product connects answer engine monitoring with content workflows. Ask to see the cited URL and the saved response for one prompt before you commit.",
  },
  {
    q: "What's the cheapest AI visibility tool?",
    a: "Peec publishes a $95 monthly Starter plan. AirOps offers a free start and Profound lists custom pricing. Without comparable paid quotes for the same tracking requirements, I cannot name a cheapest option.",
  },
  {
    q: "How much does Profound cost for an agency?",
    a: "The public pricing page lists custom Enterprise pricing. Ask for an itemized quote for active clients, prospect audits and additional workspaces. Older per-client figures may no longer apply.",
  },
  {
    q: "Is Semrush good for tracking AI visibility?",
    a: "Semrush is worth comparing if you already work there. Its AI Visibility Base plan lists daily tracking for 25 custom prompts. Check whether the engines you need are included for those specific prompts.",
  },
  {
    q: "Do I need a tool or a consultant for AI visibility?",
    a: "Use a tracker if your team knows which questions matter and can interpret the results. A one-time audit helps when you need someone to inspect the sources, identify a gap and prioritize changes your team can make.",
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
// 2026-11-15: snippet now answers the "which is better" queries directly (GSC 28d to
// Nov 14: 1,415 impressions, 0 clicks, avg position 7.4; queries "peec ai vs airops:
// which is better?", "does airops outperform profound in citation visibility?",
// "airops vs profound"). Old text said "checked Oct 2026", which was stale after the
// Nov 13 re-check. META_TITLE deliberately NOT changed: it was changed on Nov 7 and
// needs ~4 weeks before it can be judged. One variable at a time; compare clicks
// for Nov 16 to Dec 13 against the baseline above.
// Previous: "Profound vs AirOps vs Peec AI: published pricing, AI engines covered and
// what each is built for. Every figure from the vendor's own page, checked Oct 2026."
const META_DESCRIPTION =
  "Compare AirOps, Profound and Peec AI for citation tracking, engine coverage and content workflows. See December 2026 plan limits and a practical accuracy test.";

// 2026-11-07: led with "AirOps vs Profound" and "which" to match how the question is
// actually searched (see the FAQ_ITEMS note). Previous: "Profound vs AirOps vs Peec (2026): Pricing".
const META_TITLE = "AirOps vs Profound vs Peec (2026): Which Fits?";

export const metadata: Metadata = {
  title: META_TITLE,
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

const h3Style = {
  fontFamily: "var(--serif)",
  fontWeight: 600,
  fontSize: 23,
  letterSpacing: "-.01em",
  margin: "34px 0 12px",
  color: "var(--ink)",
} as const;

export default function PeecVsProfoundVsAirOpsPost() {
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
            <span>Profound vs AirOps vs Peec</span>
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
              Tools &amp; Comparisons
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
              Profound vs AirOps:{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
                and where Peec fits.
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
              Which platform fits your team, what each plan covers and how to
              check whether a tracker counted the right citations.
            </p>
          </RevealSection>

          <RevealSection delay={0.18}>
            <AuthorByline date="June 9, 2026" readTime="11 min read" />
            <p
              style={{
                marginTop: 18,
                fontSize: 14,
                lineHeight: 1.6,
                color: "var(--faint)",
                fontStyle: "italic",
              }}
            >
              Published June 9, 2026 &middot;{" "}
              <strong style={{ fontStyle: "normal" }}>Reviewed {DATE_VERIFIED_HUMAN}</strong>
              {" "}&middot; Based on published plans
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
            <h2 style={{ ...h3Style, marginTop: 0 }}>Which AI visibility tool should you choose?</h2>
            <p style={{ marginBottom: 18 }}>
              For citation tracking on a published budget, I would start with{" "}
              <strong>Peec AI</strong>. For an enterprise team tracking AI
              referrals alongside mentions, I would shortlist <strong>Profound</strong>.
              For editors who want to turn gaps into published updates in one
              workflow, I would try <strong>AirOps</strong>.
            </p>
            <BestForTable />
            <p style={{ fontFamily: "var(--sans)", fontSize: 16, lineHeight: 1.6, margin: "0 0 32px" }}>
              <strong>Which tracks citations more accurately?</strong>{" "}
              The plan limits cannot answer that.{" "}
              <a href="#citation-test" style={linkStyle}>Try this check with one saved answer</a>.
            </p>
          </RevealSection>

          <RevealSection delay={0.05}>
            <div
              style={{
                background: "var(--panel)",
                border: "1px solid var(--line-strong)",
                borderLeft: "3px solid var(--accent)",
                borderRadius: 10,
                padding: "20px 22px",
                margin: "0 0 36px",
                fontFamily: "var(--sans)",
                fontSize: 15,
                lineHeight: 1.6,
                color: "var(--ink)",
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
                From the author
              </div>
              <p style={{ margin: 0 }}>
                <strong>How I checked the plans.</strong>{" "}I compared the vendors&rsquo;
                published terms on {DATE_VERIFIED_HUMAN}. I have not run a controlled
                accuracy test across all three platforms.
              </p>
              <p style={{ margin: "12px 0 0" }}>
                Sources include{" "}
                <a href={SRC.peec} target="_blank" rel="noopener noreferrer" style={linkStyle}>Peec pricing</a>{" "}
                (and its{" "}
                <a href={SRC.peecAgencies} target="_blank" rel="noopener noreferrer" style={linkStyle}>agency pricing</a>
                ),{" "}
                <a href={SRC.profound} target="_blank" rel="noopener noreferrer" style={linkStyle}>Profound pricing</a>{" "}
                (brand and agency tabs),{" "}
                <a href={SRC.airops} target="_blank" rel="noopener noreferrer" style={linkStyle}>AirOps pricing</a>{" "}
                and{" "}
                <a href={SRC.semrush} target="_blank" rel="noopener noreferrer" style={linkStyle}>Semrush AI Visibility pricing</a>.
              </p>
              <p style={{ margin: "12px 0 0" }}>
                <strong>Disclosure.</strong>{" "}I take no affiliate commission and no
                payment from any of these companies. I sell an AI visibility audit,
                which competes for the same budget, so the comparison sticks to
                what their own pages state, and the recommendation at the end includes
                the case for buying none of them.
              </p>
            </div>
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 26 }}>
              <strong>Which covers more AI models, Profound or AirOps?</strong>{" "}
              <a href={SRC.profound} style={linkStyle}>Profound Enterprise</a> lists
              up to 11 answer engines.{" "}
              <a href={SRC.airops} style={linkStyle}>AirOps Pro</a> lists 10+.
              Those ranges overlap, and an answer engine can use several models.
              Ask whether the exact experience your buyers use is included.
              For instance, Google AI Mode and Google AI Overviews appear as
              separate entries on Profound&rsquo;s list.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="01" text="Quick comparison: Profound vs AirOps vs Peec" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <QuickComparisonTable />
          </RevealSection>

          <RevealSection>
            <SectionLabel number="02" text="Peec: what it is and what it measures" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 26 }}>
              <strong style={labelStyle}>What it tracks:</strong>{" "}Peec is an AI
              search analytics platform built for marketing teams and SEO agencies.
              It tracks how often your brand is cited and mentioned when AI systems
              answer buyer questions, with visibility, position, sentiment and share
              of voice tracked daily against named competitors. On the self-serve
              plans you choose three engines from ChatGPT, Perplexity, Google AI
              Mode, Google AI Overviews, Gemini, Naver AI Briefing, ERNIE, Qwen,
              Bing AI Mode and Meta AI.
            </p>
            <p style={{ marginBottom: 26 }}>
              Peec also ranks opportunities and suggests actions. Check a
              recommendation against the source it flags. A review site that
              lists your competitor and a competitor&rsquo;s own pricing page call
              for different responses.
            </p>
            <p style={{ marginBottom: 26 }}>
              <strong style={labelStyle}>Pricing:</strong>{" "}$95 a month Starter (50
              prompts, 3 models, 1 project), $245 Pro (150 prompts, 3 models, 2
              projects), $495 Advanced (350 prompts, 3 models, 5 projects, multiple
              countries). Those are monthly-billing prices; Peec&rsquo;s FAQ gives
              15% off for annual billing. Extra models are add-ons from $30 a month.
              Enterprise is custom and reaches up to 26 models. Agencies have a{" "}
              <a
                href={SRC.peecAgencies}
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
              >
                separate pricing page
              </a>
              .{" "}
              <a href={SRC.peec} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                Peec pricing
              </a>
              , read {DATE_VERIFIED}.
            </p>
            <p style={{ marginBottom: 26 }}>
              <strong style={labelStyle}>Best for:</strong>{" "}Marketing teams and SEO
              agencies that want systematic AI share-of-voice tracking and
              competitor benchmarking without enterprise overhead. Good starting
              point for teams new to dedicated AI visibility monitoring.
            </p>
            <p style={{ marginBottom: 26 }}>
              <strong style={labelStyle}>Verdict:</strong>{" "}Of the three, Peec is
              the only one where a brand can sign up today at a published price and
              start tracking. That alone makes it the default starting point for
              most small and mid-sized teams. The three-engine limit on self-serve
              plans is the constraint to price carefully: extra engines are paid
              add-ons.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="03" text="Profound: what it is and what it measures" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 26 }}>
              <strong style={labelStyle}>What it tracks:</strong>{" "}Profound runs a
              prompt set on a daily schedule and reports mentions, citations,
              sentiment and competitive presence. Its distinctive pieces are Agents
              (which draft and optimise content from what the tracking finds),
              Prompt Volumes, and Agent Analytics, which tracks AI-referred
              traffic arriving at your own domain rather than what the engines say.
            </p>
            <p style={{ marginBottom: 26 }}>
              <strong>Coverage.</strong>{" "}The Enterprise plan lists up to 11 answer
              engines, including ChatGPT, Perplexity, Google AI Mode, Gemini, Grok,
              DeepSeek, Claude, Google AI Overviews, Exa Search, Muse Spark and Qwen.
              Confirm the countries and languages in the quote.
            </p>
            <p style={{ marginBottom: 26 }}>
              <strong>Pricing.</strong>{" "}Profound retired Starter and Growth for
              brands in September 2026. Both tabs on its{" "}
              <a href={SRC.profound} style={linkStyle}>pricing page</a> list custom
              Enterprise pricing as of {DATE_VERIFIED_HUMAN}. Agencies should
              request separate costs for prospect audits and ongoing client tracking.
            </p>
            <p style={{ marginBottom: 26 }}>
              <strong>Best fit.</strong>{" "}A team investigating a drop in referrals
              alongside a change in answer share. Ask to see each metric separately.
              A visit from an AI assistant tells you someone clicked. Compare that with the number of answers that linked to you,
              even if you cannot match individual visits to specific answers.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="04" text="AirOps: what it is and what it measures" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 26 }}>
              <strong style={labelStyle}>What it tracks:</strong>{" "}AirOps positions
              itself around AI search strategy and execution. It combines two functions that most tools treat separately: visibility
              tracking (called Insights) and content operations (AI-powered content
              creation and publishing workflows). The Insights feature tracks how your brand appears across answer
              engines, with competitor, sentiment and prompt-volume data alongside.
            </p>
            <p style={{ marginBottom: 26 }}>
              <strong>What the plan includes.</strong>{" "}The{" "}
              <a href={SRC.airops} style={linkStyle}>AirOps pricing page</a> lists
              Pro and Enterprise. Pro includes insights across 10+ answer engines,
              75,000 production tasks, one brand kit and unlimited seats. Enterprise
              offers custom prompt, page and task limits.
            </p>
            <p style={{ marginBottom: 26 }}>
              <strong>Pricing.</strong>{" "}AirOps offers a free start. I found no
              published monthly price for Pro. Ask how many tracked questions
              you get and how many tasks one article refresh consumes. Those
              allowances measure different things.
            </p>
            <p style={{ marginBottom: 26 }}>
              <strong>Best fit.</strong>{" "}An editorial team that wants to find a
              missing citation, brief a writer, review the revision and send it
              to a content management system.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel
              number="05"
              text="How these compare to broader AI visibility suites"
            />
          </RevealSection>

          <RevealSection delay={0.06}>
            <h3 style={h3Style}>BrightEdge</h3>
            <p style={{ marginBottom: 26 }}>
              BrightEdge positions itself on data accuracy: it is one of the few
              enterprise SEO platforms with dedicated generative search tracking
              built into a mature analytics suite, including{" "}
              <a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontWeight: 500 }}>Google AI Overviews</a>.{" "}
              This page used to add that &ldquo;the claim holds&rdquo;. Nothing here
              measured it, so that judgement is gone and the positioning is
              reported as BrightEdge&rsquo;s, not as a finding. The honest
              limitation is access: BrightEdge publishes no pricing at all, so any
              figure you see quoted for it (including the &ldquo;$2,000+/month&rdquo;
              this page used to state) comes from someone other than BrightEdge.
              It is an enterprise contract, which for most teams comparing the three
              tools above puts it in a different category entirely.
            </p>

            <h3 style={h3Style}>Semrush AI Visibility Toolkit</h3>
            <p style={{ marginBottom: 26 }}>
              The{" "}
              <a href={SRC.semrush} style={linkStyle}>Semrush AI Visibility Base plan</a>{" "}
              lists $99 per month per domain with annual billing. It includes
              daily tracking for 25 custom prompts and mentions from ChatGPT,
              Google AI, Gemini and Perplexity. Ask which engines support your
              custom prompts before comparing that allowance with Peec&rsquo;s.
            </p>

            <h3 style={h3Style}>Gaio.tech</h3>
            <p style={{ marginBottom: 26 }}>
              This entry has been removed. It carried specific figures (120+
              query variations per brand term, 300+ scraped industry sources, named
              API integrations) that I could not trace to any source. Repeating
              a vendor&rsquo;s own numbers as if they were findings is exactly what
              the rest of this page is trying not to do.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="06" text="Head to head" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <h3 style={h3Style}>Peec AI vs AirOps: which is better?</h3>
            <p style={{ marginBottom: 26 }}>
              For a team monitoring 40 buyer questions across ChatGPT,
              Perplexity and Gemini, Peec Starter covers that brief for $95 a
              month. Adding a fourth model at the listed Starter rate brings
              the monthly total to $125. I would ask AirOps for a quote if the
              same team also needs to update and publish product pages.
            </p>
            <h3 style={h3Style}>AirOps vs Profound: which is better for tracking AI visibility?</h3>
            <p style={{ marginBottom: 26 }}>
              My pick for enterprise monitoring is Profound. Ask it to show
              which competitor gained mentions, which pages earned links and
              whether referral traffic changed. If the person using the data
              is an editor, ask AirOps to take the same question from a missing
              source through to a draft revision. Choose the workflow your team
              will actually repeat each week.
            </p>
            <h3 id="citation-test" style={{ ...h3Style, scrollMarginTop: 100 }}>
              Does AirOps outperform Profound in citation visibility?
            </h3>
            <p style={{ marginBottom: 16 }}>
              I can&rsquo;t establish that from either plan. To check citation
              detection during a demo, ask each vendor to open a saved answer
              to the same question, such as &ldquo;Which Canadian payroll tools
              support hourly staff?&rdquo;
            </p>
            <ol style={{ margin: "0 0 20px 24px" }}>
              <li>Record the engine, market, language and date. Save the answer with its source links.</li>
              <li>Mark every brand named in the text. Separately list the distinct URLs linked as sources.</li>
              <li>Compare each dashboard with its own saved answer. Count missed URLs and extra URLs separately.</li>
            </ol>
            <p style={{ marginBottom: 26 }}>
              Suppose an answer links to five pages. The tracker lists four of
              those and one unrelated URL. Both totals are five, yet the tracker
              missed one link and added another. Repeat across several prompts
              and dates. Different answers between runs can change the source
              list even when both trackers read every link correctly.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="07" text="Which tool should you choose?" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 26 }}>The clearest decision framework:</p>
            <ul style={{ margin: "0 0 26px 22px" }}>
              <li style={{ marginBottom: 11 }}>
                <strong style={labelStyle}>
                  You primarily need Google AI Overviews tracking
                </strong>{" "}
                → Semrush, if you&rsquo;re already a subscriber
              </li>
              <li style={{ marginBottom: 11 }}>
                <strong style={labelStyle}>
                  You need multi-platform citation tracking at SMB budget
                </strong>{" "}
                → Peec
              </li>
              <li style={{ marginBottom: 11 }}>
                <strong style={labelStyle}>
                  You are buying at enterprise scale and want agents on top of tracking
                </strong>{" "}
                → Profound
              </li>
              <li style={{ marginBottom: 11 }}>
                <strong style={labelStyle}>
                  You need citation tracking AND a content production workflow
                </strong>{" "}
                → AirOps Pro, once you have a quote and can weigh it against the
                content-operations value
              </li>
              <li style={{ marginBottom: 11 }}>
                <strong style={labelStyle}>
                  You are an agency costing AI visibility tracking per client
                </strong>{" "}
                → Compare Peec&rsquo;s agency plans with a Profound quote for the same number of clients
              </li>
              <li style={{ marginBottom: 11 }}>
                <strong style={labelStyle}>
                  You don&rsquo;t yet know which platforms matter for your business
                </strong>{" "}
                → skip the tool subscription for now
              </li>
            </ul>
            <p style={{ marginBottom: 26 }}>
              That last point is worth expanding. Buying a tracking platform before
              you understand your AI visibility baseline is like buying a gym
              membership before you&rsquo;ve had a health assessment. The tool will
              give you numbers. Without context, you won&rsquo;t know which numbers
              matter or what to do about them.
            </p>
            <p style={{ marginBottom: 26 }}>
              For a full ranked review of AI visibility platforms including pricing,
              platform coverage, and use case, see{" "}
              <Link href={TOOLS_URL} style={linkStyle}>
                the full AI visibility tools rankings
              </Link>
              .
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="08" text="When to investigate a gap yourself" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 26 }}>
              A source link can count as a win in a dashboard while the answer
              recommends somebody else. In my{" "}
              <Link href="/research/#ai-answer-benchmark" style={linkStyle}>October 2026 API study</Link>,
              the Perplexity Agent API cited my own site, HomeCalc.ca, on all
              15 runs of one question and named the brand zero times. That is
              one prompt on one API. It illustrates why I check both columns.
            </p>
            <p style={{ marginBottom: 26 }}>
              Before you buy another tool, open the source. Is it a page you want
              buyers to visit? Does the answer describe your offer accurately?
              If you know what to change, keep tracking those questions. If you
              need help choosing the first change, see{" "}
              <Link {...cta("peec-profound-airops", "sample-report", "finding")} href="/ai-visibility/sample-report/#finding" style={linkStyle}>
                how I prioritize a finding in a sample audit
              </Link>.
            </p>
          </RevealSection>

          <RevealSection>
            <InlineAuditCTA />
          </RevealSection>

          <RevealSection>
            <SectionLabel number="09" text="Frequently asked questions" />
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
              For the full ranked list of AI visibility tools including broader
              category options, see{" "}
              <Link href={TOOLS_URL} style={linkStyle}>
                the best AI visibility tools in 2026
              </Link>
              .
            </p>
            <p
              style={{
                fontFamily: "var(--sans)",
                fontSize: 15,
                color: "var(--muted)",
                lineHeight: 1.65,
                marginBottom: 12,
              }}
            >
              For the comparison of tools vs. a professional audit, see{" "}
              <Link href={TOOLS_VS_AUDIT_URL} style={linkStyle}>
                AI visibility tools vs. a professional audit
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
                Hami Tahm is an AI visibility consultant based in Toronto.
              </em>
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
                href={TOOLS_URL}
                title="Best AI Visibility Tools in 2026"
                tag="Tools"
              />
              <KeepReadingLink
                href={TOOLS_VS_AUDIT_URL}
                title="AI Visibility Tools vs. Audit"
                tag="Strategy"
              />
              <KeepReadingLink
                href="/blog/scrunch-vs-otterly/"
                title="Scrunch vs Otterly.AI (2026)"
                tag="Tools"
              />
              <KeepReadingLink
                href="/blog/how-to-check-ai-visibility/"
                title="How to Check AI Visibility for Free"
                tag="Basics"
              />
              {/* 2026-11-07: internal link to the AEO/GEO explainer (2,400 impressions at
                  position ~36 in Search Console); this page is the site's strongest in Google. */}
              <KeepReadingLink
                href="/blog/aeo-vs-geo-vs-seo/"
                title="AEO vs GEO vs SEO: What's the Difference?"
                tag="Basics"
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
                Not sure which tool, or whether you need one yet?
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
                Start with an audit to map your baseline and know which platforms
                to prioritize, before committing to a subscription. Scoped to
                your business, confirmed on a free call.
              </p>
              <Link
                href={AUDIT_URL}
                className="btn btn-primary"
                style={{ marginTop: 30, position: "relative" }}
              >
                Book Your AI Visibility Audit{" "}
                <span className="arr">&rarr;</span>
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

function BestForTable() {
  return (
    <ComparisonTable
      caption={`Which tool fits the job? Plans checked ${DATE_VERIFIED_HUMAN}`}
      rowHeader="Comparison"
      columns={["When to choose each tool", "What to check in a demo"]}
      rows={BEST_FOR_ROWS.map((r) => ({ label: r.label, values: [r.choice, r.check] }))}
      minWidth={640}
    />
  );
}

function QuickComparisonTable() {
  return (
    <ComparisonTable
      caption={`Profound vs AirOps vs Peec, from each vendor's own pricing page, read ${DATE_VERIFIED_HUMAN}`}
      columns={["Peec", "Profound", "AirOps"]}
      rows={QUICK_COMPARISON_ROWS.map((r) => ({ label: r.label, values: [r.peec, r.profound, r.airops] }))}
      minWidth={640}
    />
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
        Need direction, not just data?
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
        Still deciding between tools and an audit? See{" "}
        <Link href={TOOLS_VS_AUDIT_URL} style={linkStyle}>
          AI visibility tools vs. a professional audit
        </Link>{" "}
        for a direct comparison, or book an audit to get a prioritized fix plan
        first.
      </p>
      <Link href={AUDIT_URL} className="btn btn-primary">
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
