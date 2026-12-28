import type { Metadata } from "next";
import Link from "next/link";
import { RevealSection } from "@/components/Reveal";
import { AuthorByline } from "@/components/AuthorByline";
import { buildBlogSchema } from "@/lib/blog-schema";
import { OFFERS } from "@/lib/offers";

/**
 * Original research post: AI bot requests (server logs) set against AI citations,
 * page by page and week by week, on hamitahm.com. Added 2026-12-28.
 *
 * WHY THIS IS ITS OWN POST. /blog/ai-citation-study/ already owns "most Copilot
 * citations land on one old essay". This post does not re-argue that. What is new
 * here is the UPSTREAM side: Microsoft Clarity's Bot activity report (Cloudflare
 * logs), which did not exist for this site before November 2026, compared with the
 * citation side. The thesis is "bot requests do not tell you where citations go",
 * plus a candidate leading indicator and how it will be tested.
 *
 * Sources, each with its own window, never added together:
 *   Clarity, AI Visibility, Bot activity (Cloudflare logs, traffic type "AI bots")
 *       90-day view read Dec 28, 2026. Logs start the week of Nov 9, 2026, so the
 *       view holds about seven weeks of data (17.57K requests).
 *   Clarity, AI Visibility, Citation (Microsoft Copilot and partners)
 *       90-day view and 7/14/21/28/35/42/49-day views, read Dec 28, 2026.
 *   Clarity, AI Visibility, Agent activity (beta)   90-day view, read Dec 28, 2026.
 *
 * ⚠️ CLAIM DISCIPLINE.
 * - Bot logs cover ALL AI operators. Citations cover Copilot and partners ONLY.
 *   They are different systems; the post says so wherever they sit side by side.
 * - The page table shows citations for two windows: the log window (Nov 9 to
 *   Dec 28, custom range, read Dec 28) and the full 90 days. In the log window
 *   every recorded citation (726) was on the 10,000-hour essay.
 * - Page requests add the URL variants (http, www, no trailing slash) that appear
 *   in Clarity's 100 most requested paths. Rarer variants are not visible there.
 * - "User-initiated" is the vendors' word for assistant fetches. It covers custom
 *   GPTs and GPT Actions too, so never write that a person is behind every fetch.
 * - Weekly citation counts use matching Monday to Sunday UTC ranges.
 * - "Assistant fetch rate" is a CANDIDATE indicator with a test plan. It is not
 *   validated. Do not rewrite it as "the metric that predicts citations".
 * - These Clarity citation counts are NOT the same instrument as the Bing Webmaster
 *   Tools figures in the earlier posts. Never compare or add them.
 */

const SLUG = "ai-bot-activity-vs-citations";
const ARTICLE_TITLE = "17,574 AI Bot Requests on One Site. Which Pages Did Copilot Cite?";
const ARTICLE_DESCRIPTION =
  "Seven weeks of server logs from Microsoft Clarity: 17,574 AI bot requests to one site, set against Copilot citations page by page and week by week. The most requested pages got no citations, one training crawler moved the total, and a narrower number is worth tracking instead.";
const DATE_PUBLISHED = "2026-12-28";
const DATA_READ = "December 28, 2026";

const HUB_URL = "/ai-visibility/";
const CITATION_STUDY_URL = "/blog/ai-citation-study/";
const BOT_GUIDE_URL = "/blog/how-to-increase-ai-bot-activity/";
const AGENT_GUIDE_URL = "/blog/how-to-get-more-ai-agent-visits/";
const PERPLEXITY_TRACKING_URL = "/blog/track-perplexity-citations/";
const METHODOLOGY_URL = "/methodology/";

const CLARITY_DOC = "https://learn.microsoft.com/en-us/clarity/ai-visibility/bot-activity-overview";
const OPENAI_BOTS_DOC = "https://developers.openai.com/api/docs/bots";

/** Clarity, Bot activity, 90-day view (logs from Nov 9). Share of all AI bot requests. */
const BOT_TYPES = [
  { type: "AI Crawler", requests: "13,520", share: "76.9%", note: "Training and bulk collection" },
  { type: "AI Search", requests: "2,819", share: "16.0%", note: "Building a search index for AI answers" },
  { type: "AI Assistant", requests: "1,235", share: "7.0%", note: "Fetching a page for a user's request" },
] as const;

/**
 * HTML pages only. Requests: Bot activity, Path requests, 90-day view (logs from
 * Nov 9), URL variants added. inWindow: Citation, custom range Nov 9 to Dec 28.
 * in90: Citation, 90-day view. All read Dec 28, 2026.
 */
const PAGE_ROWS = [
  { page: "/ (home)", requests: "953", inWindow: "0", in90: "0" },
  { page: "/blog/", requests: "590", inWindow: "0", in90: "0" },
  { page: "/ai-visibility/", requests: "466", inWindow: "0", in90: "0" },
  { page: "/ai-visibility/ai-visibility-checker/", requests: "445", inWindow: "0", in90: "0" },
  { page: "/hami-tahm/", requests: "408", inWindow: "0", in90: "0" },
  { page: "/pricing/", requests: "371", inWindow: "0", in90: "0" },
  { page: "/case-studies/", requests: "330", inWindow: "0", in90: "0" },
  { page: "/for-agencies/", requests: "302", inWindow: "0", in90: "0" },
  { page: "/the-10000-hour-rule/", requests: "258", inWindow: "726", in90: "2,074" },
  { page: "/blog/peec-vs-profound-vs-airops/", requests: "115", inWindow: "0", in90: "9" },
  { page: "/ai-visibility/ai-visibility-consultant-canada/", requests: "129", inWindow: "0", in90: "8" },
  { page: "/blog/track-perplexity-citations/", requests: "100", inWindow: "0", in90: "9" },
  { page: "/blog/scrunch-vs-otterly/", requests: "69", inWindow: "0", in90: "33" },
  { page: "/blog/ai-visibility-tool-accuracy/", requests: "60", inWindow: "0", in90: "31" },
  { page: "/blog/ai-visibility-audit-checklist/", requests: "37", inWindow: "0", in90: "20" },
] as const;

/** Clarity weekly trend points. "Useful" = AI Search + AI Assistant. */
const WEEK_ROWS = [
  { week: "Nov 9", total: "2,343", meta: "32", other: "2,311", useful: "621" },
  { week: "Nov 16", total: "2,878", meta: "103", other: "2,775", useful: "786" },
  { week: "Nov 23", total: "2,146", meta: "53", other: "2,093", useful: "527" },
  { week: "Nov 30", total: "1,442", meta: "134", other: "1,308", useful: "416" },
  { week: "Dec 7", total: "2,604", meta: "1,299", other: "1,305", useful: "516" },
  { week: "Dec 14", total: "2,537", meta: "1,126", other: "1,411", useful: "485" },
  { week: "Dec 21", total: "3,314", meta: "1,570", other: "1,744", useful: "649" },
] as const;

const CITATION_BLOCKS = [
  { block: "Nov 9 to 15", mine: "142", share: "21.85%" },
  { block: "Nov 16 to 22", mine: "109", share: "21.71%" },
  { block: "Nov 23 to 29", mine: "90", share: "20.64%" },
  { block: "Nov 30 to Dec 6", mine: "174", share: "21.17%" },
  { block: "Dec 7 to 13", mine: "123", share: "21.39%" },
  { block: "Dec 14 to 20", mine: "47", share: "24.10%" },
  { block: "Dec 21 to 27 (incomplete)", mine: "41", share: "20.60%" },
] as const;

const FAQ_ITEMS = [
  {
    q: "Does more AI bot activity mean more AI citations?",
    a: "Not on the evidence here. On hamitahm.com, the eight pages AI bots requested most got zero Copilot citations in 90 days. One old essay with about 1.5% of bot requests got every citation recorded in the seven weeks of logs, and about 95% over 90 days. Microsoft says the same in its Clarity documentation: a bot request shows access, and does not show that content was retrieved, grounded, cited or surfaced in an answer.",
  },
  {
    q: "Why did my AI bot traffic jump suddenly?",
    a: "Check whether one operator did it. On this site total AI bot requests rose about 28% from November to December 2026. Meta's crawler alone went from about 80 requests a week to about 1,330. Every other operator combined fell about 30%. A jump in the total can be one training crawler changing its schedule, and says nothing about your visibility in AI answers.",
  },
  {
    q: "What is a good leading indicator for AI visibility?",
    a: "A candidate, not a proven one: assistant fetch rate, the weekly count of user-triggered fetches (ChatGPT-User, Claude-User, Perplexity-User) on the pages you care about. The vendors describe these requests as user-initiated: they start from a user action, usually a question, and the assistant picks your URL. That makes them the bot requests closest to real demand. I am testing it per page and per vendor over 26 weeks before claiming it predicts anything.",
  },
  {
    q: "What does Microsoft Clarity's Bot activity report measure?",
    a: "Requests from AI bots and other verified bots, read from server-side logs through a CDN or server integration such as Cloudflare. It shows which operators request your site, what share of requests they make, what kind of bot they are and which paths they request. Clarity calls it an upstream signal: it comes before any grounding, citation or referral, and does not prove any of them happened.",
  },
  {
    q: "Is a correlation between crawls and citations proof of cause?",
    a: "No. One crawler can move the weekly total even if buyers never see your site in an answer. Here we have six complete weeks of citation data, one site and different vendors on either side of the comparison. That is too little evidence to establish a causal relationship.",
  },
] as const;

const blogGraph = buildBlogSchema({
  slug: SLUG,
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  datePublished: DATE_PUBLISHED,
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

// Search snippet (<=158 chars).
const META_DESCRIPTION =
  "17,574 AI bot requests in seven weeks, set against Copilot citations. The most requested pages got none. What bot logs show, and what to track instead.";
// Under ~48 chars so the " | Hami Tahm" suffix still fits a Google title.
const META_TITLE = "AI Bot Activity vs AI Citations: Log Data";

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

const h3Style = {
  fontFamily: "var(--serif)",
  fontWeight: 600,
  fontSize: 23,
  letterSpacing: "-.01em",
  margin: "34px 0 12px",
  color: "var(--ink)",
} as const;

const cellBase: React.CSSProperties = {
  padding: "11px 12px",
  fontSize: 14.5,
  borderBottom: "1px solid var(--line)",
  textAlign: "left",
  verticalAlign: "top",
};
const thStyle: React.CSSProperties = {
  ...cellBase,
  fontFamily: "var(--mono)",
  fontSize: 11.5,
  letterSpacing: ".08em",
  textTransform: "uppercase",
  color: "var(--faint)",
  borderBottom: "1px solid var(--line-strong)",
  fontWeight: 400,
};
const numCell: React.CSSProperties = { ...cellBase, textAlign: "right", fontFamily: "var(--mono)", fontSize: 13.5 };
const numHead: React.CSSProperties = { ...thStyle, textAlign: "right" };
const pathCell: React.CSSProperties = { ...cellBase, fontFamily: "var(--mono)", fontSize: 13 };
const noteStyle: React.CSSProperties = {
  fontFamily: "var(--sans)",
  fontSize: 13,
  color: "var(--faint)",
  margin: "0 0 26px",
};
const tableStyle: React.CSSProperties = { width: "100%", borderCollapse: "collapse", fontFamily: "var(--sans)" };

export default function AiBotActivityVsCitationsPost() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="wrap" style={{ paddingTop: 24 }}>
        <RevealSection>
          <nav style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--faint)", display: "flex", gap: 8 }}>
            <Link href={HUB_URL} style={{ color: "var(--muted)" }}>AI Visibility</Link>
            <span>/</span>
            <Link href="/blog/" style={{ color: "var(--muted)" }}>Blog</Link>
            <span>/</span>
            <span>AI bot activity vs AI citations</span>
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
              Original research
            </div>
          </RevealSection>

          <RevealSection delay={0.06}>
            <h1
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(32px, 4.6vw, 48px)",
                lineHeight: 1.1,
                letterSpacing: "-.025em",
                maxWidth: "22ch",
              }}
            >
              AI bots requested my site 17,574 times.{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
                Copilot cited one essay.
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
              Seven weeks of server logs, set against AI citations page by page and
              week by week. Bot volume did not tell me which pages AI would cite.
              Here is what it did tell me, and the one number I now watch instead.
            </p>
          </RevealSection>

          <RevealSection delay={0.18}>
            <AuthorByline date="December 28, 2026" readTime="9 min read" />
          </RevealSection>
        </div>
      </header>

      <article>
        <div
          className="wrap"
          style={{ fontFamily: "var(--serif)", fontSize: 20, lineHeight: 1.72, color: "#2a2824", maxWidth: 740 }}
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
                In short
              </div>
              <ul style={{ fontFamily: "var(--sans)", fontSize: 16, color: "var(--ink)", lineHeight: 1.55, margin: 0, paddingLeft: 20 }}>
                <li style={{ marginBottom: 8 }}>
                  Microsoft Clarity logged 17,574 AI bot requests to hamitahm.com in
                  about seven weeks. That was 7.9% of all requests to the site.
                </li>
                <li style={{ marginBottom: 8 }}>
                  The eight most requested pages got zero Copilot citations. One old
                  essay got about 1.5% of the bot requests and every citation
                  recorded in the same seven weeks.
                </li>
                <li style={{ marginBottom: 8 }}>
                  Total bot requests rose 28% from November to December. One training
                  crawler did all of it. Every other operator combined fell 30%.
                </li>
                <li>
                  So &ldquo;more bot activity&rdquo; is not a goal. I propose a narrower
                  number, assistant fetch rate, and say how I will test it before I
                  trust it.
                </li>
              </ul>
            </div>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="01" text="What I measured" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              In November 2026 I connected Cloudflare to Microsoft Clarity. Clarity
              then reads the server logs and shows every request from an AI bot:
              who sent it, what kind of bot it was, and which path it asked for.
              Normal analytics cannot see this, because most bots do not run
              JavaScript.
            </p>
            <p style={{ marginBottom: 22 }}>
              I read the reports on {DATA_READ}. The logs start in the week of
              November 9, so the numbers below cover about seven weeks. Clarity
              sorts AI bot requests into three types:
            </p>
            <div style={{ overflowX: "auto", margin: "0 0 12px" }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Type (Clarity&rsquo;s label)</th>
                    <th style={numHead}>Requests</th>
                    <th style={numHead}>Share</th>
                    <th style={thStyle}>What the bot is doing</th>
                  </tr>
                </thead>
                <tbody>
                  {BOT_TYPES.map((r) => (
                    <tr key={r.type}>
                      <td style={cellBase}>{r.type}</td>
                      <td style={numCell}>{r.requests}</td>
                      <td style={numCell}>{r.share}</td>
                      <td style={cellBase}>{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={noteStyle}>
              Microsoft Clarity, AI Visibility, Bot activity, traffic type &ldquo;AI
              bots&rdquo;, Cloudflare logs. The last column is my reading of
              Clarity&rsquo;s labels; Clarity does not publish a bot by bot mapping.
            </p>
            <p style={{ marginBottom: 22 }}>
              More than thirty operators showed up. The largest were Meta (25.5% of
              requests), Google (14.6%), Perplexity (13.3%), ByteDance (7.0%),
              Microsoft (6.6%), Amazon (6.6%), Anthropic (5.9%), Huawei (5.1%) and
              OpenAI (5.0%).
            </p>
            <p style={{ marginBottom: 26 }}>
              One warning from Microsoft belongs at the top. Its{" "}
              <a href={CLARITY_DOC} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                Bot activity documentation
              </a>{" "}
              says a request &ldquo;doesn&rsquo;t indicate that content was retrieved,
              grounded, cited, or surfaced&rdquo; in an AI answer. I wanted to see how
              true that is on a real site.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="02" text="Page by page: requests against citations" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              Clarity has a second report, Citation, that counts how often
              Microsoft Copilot and its partners cited each page. I put the two side
              by side: the pages bots asked for most, and every page that was cited.
            </p>
            <div style={{ overflowX: "auto", margin: "0 0 12px" }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Page</th>
                    <th style={numHead}>AI bot requests</th>
                    <th style={numHead}>Citations, same weeks</th>
                    <th style={numHead}>Citations, 90 days</th>
                  </tr>
                </thead>
                <tbody>
                  {PAGE_ROWS.map((r) => (
                    <tr key={r.page}>
                      <td style={pathCell}>{r.page}</td>
                      <td style={numCell}>{r.requests}</td>
                      <td style={numCell}>{r.inWindow}</td>
                      <td style={numCell}>{r.in90}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={noteStyle}>
              Microsoft Clarity, read {DATA_READ}. Requests: HTML pages only, all AI
              operators, logs from November 9 to December 28. URL variants of the
              same page (http, www, no trailing slash) are added where they appear
              in Clarity&rsquo;s 100 most requested paths. Citations: Microsoft
              Copilot and partners, for the same weeks and for the full 90 days. The
              seven cited pages are the complete list. I used inclusive UTC dates for
              the citation export, November 9 to December 28 and September 30 to
              December 28, 2026. Clarity showed a December 26 update at extraction,
              so the newest dates may be incomplete. The first day alone accounts
              for 28 citations. Starting November 10 would give 698.
            </p>
            <p style={{ marginBottom: 26 }}>
              <a style={linkStyle} download href="/research/bot-citations-pages-2026-12-28.csv">Download page counts (CSV)</a>
            </p>
            <p style={{ marginBottom: 22 }}>
              The eight pages bots requested most are the home page, the blog index,
              the service and pricing pages, and the about page. Together they got
              3,865 requests and no citations at all.
            </p>
            <p style={{ marginBottom: 22 }}>
              The cited page is an old essay about the 10,000-hour rule. It got 258
              bot requests, about 1.5% of the total. In the seven weeks where I
              have logs, it got all 726 citations Clarity recorded for this site.
              Over the full 90 days it got 2,074 of 2,184, about 95%.
            </p>
            <p style={{ marginBottom: 22 }}>
              The other six cited pages got 510 bot requests in the log weeks and
              no citations in those weeks. Their 110 citations all came earlier,
              before the logs start.
            </p>
            <p style={{ marginBottom: 26 }}>
              Two limits. The bot numbers cover every AI operator, and the citation
              numbers cover Copilot only, so this is not one system watched from
              both ends. And a page with zero Copilot citations may still be used by
              ChatGPT or Perplexity, which report nothing to site owners. The top eight are a descriptive
              comparison on one site. Other sites may have a different mix.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="03" text="Week by week: one crawler moved the total" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              The weekly trend looks like growth. Requests went from an average of
              2,202 a week in the four weeks from November 9 to 2,818 a week in the
              three weeks from December 7. That is up 28%.
            </p>
            <div style={{ overflowX: "auto", margin: "0 0 12px" }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Week of</th>
                    <th style={numHead}>All AI bots</th>
                    <th style={numHead}>Meta</th>
                    <th style={numHead}>Everyone else</th>
                    <th style={numHead}>Search + assistant</th>
                  </tr>
                </thead>
                <tbody>
                  {WEEK_ROWS.map((r) => (
                    <tr key={r.week}>
                      <td style={cellBase}>{r.week}</td>
                      <td style={numCell}>{r.total}</td>
                      <td style={numCell}>{r.meta}</td>
                      <td style={numCell}>{r.other}</td>
                      <td style={numCell}>{r.useful}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={noteStyle}>
              Clarity weekly trend points, 2026. The seven complete weeks through December 27
              total 17,264 requests. The site total also includes the partial December 28. &ldquo;Everyone else&rdquo; is the
              total minus Meta. &ldquo;Search + assistant&rdquo; adds Clarity&rsquo;s
              AI Search and AI Assistant types.
            </p>
            <figure style={{ margin: "22px 0 30px", padding: "20px 16px", border: "1px solid var(--line)", borderRadius: 14 }}>
              <figcaption style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>
                Meta accounted for the increase in weekly requests
              </figcaption>
              <div style={{ fontSize: 14, marginBottom: 14 }}>
                <span style={{color:"var(--accent)"}}>■ Meta</span>　■ All other operators
              </div>
              {WEEK_ROWS.map(row => (
                <div key={row.week} style={{ display: "grid", gridTemplateColumns: "55px 1fr 48px", gap: 8, alignItems: "center", fontSize: 14, marginBottom: 8 }}>
                  <span>{row.week}</span>
                  <div aria-hidden="true" style={{ display: "flex", height: 16 }}>
                    {[row.meta, row.other].map((count, i) => (
                      <span key={i} style={{ width: Number(count.replace(",", "")) / 3500 * 100 + "%", background: i ? "var(--ink)" : "var(--accent)" }} />
                    ))}
                  </div>
                  <span style={{textAlign:"right"}}>{row.total}</span>
                </div>
              ))}
              <a href="/research/bot-citations-weeks-2026-12-28.csv" style={linkStyle} download>Download the seven weeks (CSV)</a>
            </figure>
            <p style={{ marginBottom: 22 }}>
              Split it by operator and the story changes. Meta went from about 80
              requests a week to about 1,330. Everyone else went from 2,122 a week
              down to 1,487, a fall of 30%. Huawei&rsquo;s crawler alone dropped from
              a few hundred requests a week to under ten.
            </p>
            <p style={{ marginBottom: 26 }}>
              The requests that could feed an answer, search and assistant, stayed
              in a narrow band the whole time: 416 to 786 a week. Their share of all
              bot requests fell from about 27% to about 19.5%, as Meta grew and search plus
              assistant volume dipped from 588 to 550 per week on average. A dashboard showing &ldquo;AI bot
              traffic up 28%&rdquo; would have been true and useless.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="04" text="Correlation or causation?" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              I pulled Clarity citation counts for the same Monday to Sunday dates
              as the bot logs. The last column shows my site&rsquo;s share of the
              citations Clarity tracked for those queries.
            </p>
            <div style={{ overflowX: "auto", margin: "0 0 12px" }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>7-day block</th>
                    <th style={numHead}>My citations</th>
                    <th style={numHead}>My share for tracked queries</th>
                  </tr>
                </thead>
                <tbody>
                  {CITATION_BLOCKS.map((r) => (
                    <tr key={r.block}>
                      <td style={cellBase}>{r.block}</td>
                      <td style={numCell}>{r.mine}</td>
                      <td style={numCell}>{r.share}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={noteStyle}>
              Clarity, Citation, Microsoft Copilot and partners, read {DATA_READ}.
              Dates are UTC. The latest citation update was December 26. I exclude
              the incomplete last row when comparing weeks.
            </p>
            <p style={{ marginBottom: 22 }}>
              Look at the weeks of November 30 and December 14. Bot requests rose
              from 1,442 to 2,537. Citations for my site fell from 174 to 47.
              Yet my share rose from 21.17% to 24.10%. How can both be true?
            </p>
            <p style={{ marginBottom: 22 }}>
              The denominator changed. Clarity counted 822 citations across sites
              for those queries in the first week and 195 in the second. The data
              cannot tell me whether demand, the query mix or reporting changed.
            </p>
            <p style={{ marginBottom: 26 }}>
              Six complete weeks on one site are too few for a prediction.
              A more useful test would match each assistant to its own requests
              and compare individual pages over a longer period, allowing time
              between a fetch and a citation.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="05" text="A leading indicator worth testing" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              If total volume is noise, is any bot number worth watching? I think
              one is a fair candidate. I call it <strong>assistant fetch rate</strong>:
            </p>
            <blockquote
              style={{
                fontFamily: "var(--sans)",
                fontSize: 17,
                lineHeight: 1.6,
                color: "var(--ink)",
                borderLeft: "3px solid var(--accent)",
                margin: "0 0 22px",
                padding: "4px 0 4px 18px",
              }}
            >
              Assistant fetch rate = requests per week from user-triggered AI
              fetchers (ChatGPT-User, Claude-User, Perplexity-User) to one page or
              one group of pages.
            </blockquote>
            <p style={{ marginBottom: 22 }}>
              The reason is in the vendors&rsquo; own documents. OpenAI says{" "}
              <a href={OPENAI_BOTS_DOC} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                ChatGPT-User
              </a>{" "}
              does not crawl the web automatically. It visits a page when a user
              asks ChatGPT something. Anthropic and Perplexity
              describe Claude-User and Perplexity-User the same way. A training
              crawler comes on its own schedule. A user may supply a link directly or an assistant may
              select it during a search. A server log alone cannot distinguish the two. The vendors call this user-initiated. That also
              covers custom GPTs and automated actions a user set up, so not every
              fetch is a person typing a question. It is still the bot request
              closest to one.
            </p>
            <p style={{ marginBottom: 22 }}>
              My baseline: 1,235 assistant requests in seven weeks, between 91 and
              277 a week, 7% of AI bot requests. Separately, Clarity counted
              6 AI-referred sessions in 90 days and 1 agent session. Those are small
              numbers, and I am showing them because they are the real ones.
            </p>
            <p style={{ marginBottom: 22 }}>
              I am not claiming it predicts anything yet. Here is the test:
            </p>
            <ul style={{ marginBottom: 22, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>Same vendor on both sides.</strong> ChatGPT-User fetches
                from the logs against sessions that arrive from chatgpt.com. Not
                all bots against Copilot.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Per page, per week.</strong> Site totals hide everything, as
                section 02 shows.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>With a lag.</strong> Does a rise in fetches this week show
                up as sessions or citations one to four weeks later?
              </li>
              <li>
                <strong>At least 26 weeks.</strong> Seven is a sketch.
              </li>
            </ul>
            <p style={{ marginBottom: 26 }}>
              What would kill it: no lagged link after 26 weeks, or fetches piling
              up on pages that never get a visit or a citation. If that happens I
              will say so here. A second, simpler number is useful now with no
              test: <strong>retrieval share</strong>, search plus assistant requests
              as a share of all AI bot requests. Mine was 23%. It tells you in one
              line whether a traffic jump is the useful kind.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="06" text="What to do with this" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <ul style={{ marginBottom: 22, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>Do not report total AI bot requests as a result.</strong>{" "}
                Split it by type and by operator first. One crawler can own the
                trend.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Read bot logs for access, not for success.</strong> They
                answer &ldquo;can AI systems reach my pages, and are they getting
                clean responses?&rdquo; That is covered in{" "}
                <Link href={BOT_GUIDE_URL} style={linkStyle}>
                  how to increase AI bot activity
                </Link>
                .
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Measure the answer itself.</strong> Whether AI recommends
                you is found by asking real questions many times, as in{" "}
                <Link href={PERPLEXITY_TRACKING_URL} style={linkStyle}>
                  my repeated-run Perplexity data
                </Link>{" "}
                and on the{" "}
                <Link href={METHODOLOGY_URL} style={linkStyle}>
                  methodology page
                </Link>
                .
              </li>
              <li>
                <strong>Keep citations in proportion.</strong> My{" "}
                <Link href={CITATION_STUDY_URL} style={linkStyle}>
                  earlier study of 21,700 citations
                </Link>{" "}
                found that citations are not customers. Agent visits are a separate
                topic, in{" "}
                <Link href={AGENT_GUIDE_URL} style={linkStyle}>
                  how to get more AI agents to visit your site
                </Link>
                .
              </li>
            </ul>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="07" text="Limits of this data" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <ul style={{ marginBottom: 26, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>One small site, about seven weeks of logs.</li>
              <li style={{ marginBottom: 10 }}>
                Citations come from Microsoft Copilot and partners only. ChatGPT,
                Perplexity, Gemini and Claude are outside this citation dataset.
              </li>
              <li style={{ marginBottom: 10 }}>
                The bot logs start on November 9, so the page table shows citations
                both for the same weeks and for the full 90 days.
              </li>
              <li style={{ marginBottom: 10 }}>
                Bot types are Clarity&rsquo;s labels. Bots are identified by Clarity
                and Cloudflare; I did not verify IP addresses myself.
              </li>
              <li>
                These Clarity citation counts are a different instrument from the
                Bing Webmaster Tools figures in my earlier posts. I do not compare
                or add them.
              </li>
            </ul>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="08" text="Frequently asked questions" />
          </RevealSection>

          <RevealSection delay={0.06}>
            {FAQ_ITEMS.map(({ q, a }) => (
              <div key={q} style={{ marginBottom: 26 }}>
                <h3 style={h3Style}>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, color: "var(--muted)", fontStyle: "italic", margin: "30px 0 0" }}>
              Hami Tahm is an AI visibility consultant based in Toronto. He measures
              how AI search engines find, cite and recommend businesses, and
              publishes the data, including the parts that do not flatter him.
            </p>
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
                Bots reaching your site is step one. Do AI answers name you?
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
                Real questions, asked by a person, recorded with the engine, the
                country and the date. Not a request count.
              </p>
              <Link href={OFFERS.checker.href} className="btn btn-primary" style={{ marginTop: 30, position: "relative" }}>
                Run the free AI Visibility Check <span className="arr">&rarr;</span>
              </Link>
              <Link
                href={OFFERS.audit.href}
                className="btn btn-ghost"
                style={{ marginTop: 14, marginLeft: 12, position: "relative" }}
              >
                Get an audit by an expert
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
