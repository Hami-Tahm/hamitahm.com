import type { Metadata } from "next";
import Link from "next/link";
import { RevealSection } from "@/components/Reveal";
import { AuthorByline } from "@/components/AuthorByline";
import { buildBlogSchema } from "@/lib/blog-schema";
import { OFFERS } from "@/lib/offers";

/**
 * Guide: how to increase AI bot activity, and which kind is worth having.
 * Added 2026-12-28.
 *
 * SCOPE. Crawlers and fetchers seen in server logs: training crawlers, search
 * index crawlers and user-triggered fetchers. Agent visits (browser agents, coding
 * agents) are in /blog/how-to-get-more-ai-agent-visits/. The numbers from this
 * site are explained in full in /blog/ai-bot-activity-vs-citations/.
 *
 * First-party source: Microsoft Clarity, AI Visibility, Bot activity (Cloudflare
 * logs, traffic type "AI bots"), 90-day view read Dec 28, 2026. Logs start the week
 * of Nov 9, 2026, so the view holds about seven weeks (17.57K requests).
 *
 * External facts, each read at its source on Dec 28, 2026:
 *   OpenAI crawlers          developers.openai.com/api/docs/bots
 *   Anthropic bots           support.claude.com/en/articles/8896518 (dated Nov 4, 2026)
 *   Perplexity crawlers      docs.perplexity.ai/docs/resources/perplexity-crawlers
 *   Clarity Bot activity     learn.microsoft.com/en-us/clarity/ai-visibility/bot-activity-overview
 *   Cloudflare report        blog.cloudflare.com/agentic-internet-bot-report (Jul 1, 2026)
 *   Botify / Chris Long      botify.com/blog/openai-tripled-web-crawl (Apr 23, 2026)
 *   Google AI features guide developers.google.com/search/docs/fundamentals/ai-optimization-guide
 *   Ahrefs llms.txt study    ahrefs.com/blog/llmstxt-study (Jun 15, 2026)
 *
 * ⚠️ CLAIM DISCIPLINE.
 * - The page never says more bot requests produce more citations. The linked data
 *   post shows they did not on this site.
 * - The steps raise the share of requests that succeed and reach real pages. They
 *   are hygiene with a clear mechanism, not a tested growth recipe. Say so.
 * - "Why crawlers come back to a page" is not documented per AI bot. Do not write
 *   that fresh content increases AI crawl rate as a fact.
 * - Reddit could not be read for this post. No Reddit claim appears.
 * - No claim that schema or llms.txt earns AI citations.
 */

const SLUG = "how-to-increase-ai-bot-activity";
const ARTICLE_TITLE = "How to Increase AI Bot Activity on Your Site (the Useful Kind)";
const ARTICLE_DESCRIPTION =
  "There are three kinds of AI bot, and only two can lead to an answer that names you. How to let the right ones in, stop wasting their requests on redirects and errors, help them find new pages, and which number to watch instead of total bot traffic. With real log data from one site.";
const DATE_PUBLISHED = "2026-12-28";
const DATA_READ = "December 28, 2026";

const HUB_URL = "/ai-visibility/";
const DATA_POST_URL = "/blog/ai-bot-activity-vs-citations/";
const AGENT_GUIDE_URL = "/blog/how-to-get-more-ai-agent-visits/";
const SSG_URL = "/blog/spa-to-ssg-ai-visibility/";
const CHATGPT_GUIDE_URL = "/blog/how-to-get-mentioned-by-chatgpt/";
const AIO_GUIDE_URL = "/blog/how-to-appear-in-google-ai-overviews/";

const OPENAI_BOTS_DOC = "https://developers.openai.com/api/docs/bots";
const ANTHROPIC_BOTS_DOC = "https://support.claude.com/en/articles/8896518";
const PERPLEXITY_DOC = "https://docs.perplexity.ai/docs/resources/perplexity-crawlers";
const CLARITY_DOC = "https://learn.microsoft.com/en-us/clarity/ai-visibility/bot-activity-overview";
const CLOUDFLARE_REPORT = "https://blog.cloudflare.com/agentic-internet-bot-report/";
const BOTIFY_STUDY = "https://www.botify.com/blog/openai-tripled-web-crawl";
const GOOGLE_AI_GUIDE = "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide";
const AHREFS_STUDY = "https://ahrefs.com/blog/llmstxt-study/";

const BOT_KINDS = [
  {
    kind: "Training crawler",
    examples: "GPTBot, ClaudeBot",
    purpose: "Collects pages that may be used to train models",
    lever: "Nothing you need to do. It comes on its own schedule",
  },
  {
    kind: "Search crawler",
    examples: "OAI-SearchBot, Claude-SearchBot, PerplexityBot",
    purpose: "Builds the index that AI answers search",
    lever: "Access, clean responses, pages that are easy to find",
  },
  {
    kind: "User-triggered fetcher",
    examples: "ChatGPT-User, Claude-User, Perplexity-User",
    purpose: "Opens a page for a user's request",
    lever: "Being the page that answers the question",
  },
] as const;

/**
 * Clarity, Bot activity, request status with status codes, 90-day view (logs from
 * Nov 9), read Dec 28, 2026. Redirected = 308 (3,534) + 304 (52). Unsuccessful = 404 (856),
 * 403 (350), 499 (67), 400 (4), 522 (2).
 */
const STATUS_ROWS = [
  { status: "Successful (200, 206)", requests: "12,709", share: "72.3%" },
  { status: "Redirected (308)", requests: "3,534", share: "20.1%" },
  { status: "Not modified (304)", requests: "52", share: "0.3%" },
  { status: "Not found (404)", requests: "856", share: "4.9%" },
  { status: "Refused (403)", requests: "350", share: "2.0%" },
  { status: "Other errors", requests: "73", share: "0.4%" },
] as const;

const FAQ_ITEMS = [
  {
    q: "How do I increase AI bot activity on my website?",
    a: "First decide which kind you want. Training crawlers come on their own. For search crawlers and user-triggered fetchers: allow them by name in robots.txt, make sure your firewall or CDN is not blocking them, serve complete HTML with a 200 status at one final URL, keep a sitemap with real last-modified dates, link new pages from pages bots already visit, and use IndexNow for Bing. User-triggered fetches then depend on people asking questions your pages answer.",
  },
  {
    q: "Is more AI bot traffic good for AI visibility?",
    a: "Not by itself. On hamitahm.com, total AI bot requests rose 28% from November to December 2026 because of one training crawler, while every other operator combined fell 30% and Copilot citations fell too. The eight pages bots requested most got no citations. Bot traffic shows that AI systems can reach you. It does not show that they use you.",
  },
  {
    q: "Which AI bots should I allow?",
    a: "If you want to appear in AI answers, allow the search crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot, plus Googlebot and Bingbot) and the user-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User). Training crawlers such as GPTBot and ClaudeBot are a separate choice about model training. OpenAI and Anthropic both document that blocking the training bot does not block the others.",
  },
  {
    q: "Why are AI bots hitting redirects and errors on my site?",
    a: "Usually because they hold old or non-final URLs: http instead of https, www instead of the bare domain, a missing trailing slash, or pages removed long ago. On hamitahm.com, 20.1% of AI bot requests got a permanent redirect and 7.3% failed, most of them with a 404. Point internal links and the sitemap at the final URL, and let removed pages return a real 404 or 410 so bots can drop them.",
  },
  {
    q: "What share of website traffic is AI bots?",
    a: "On hamitahm.com, AI bots made 7.9% of all requests over about seven weeks, per Microsoft Clarity. Sites differ widely. Cloudflare reported in July 2026 that more than half of traffic on the Internet is now non-human, and that 52% of crawler requests were for AI training as of June 2026.",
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
  "Three kinds of AI bot visit your site and only two can lead to an answer that names you. How to raise the useful kind, with real log data from one site.";
// Under ~48 chars so the " | Hami Tahm" suffix still fits a Google title.
const META_TITLE = "How to Increase AI Bot Activity";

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
const noteStyle: React.CSSProperties = {
  fontFamily: "var(--sans)",
  fontSize: 13,
  color: "var(--faint)",
  margin: "0 0 26px",
};
const codeStyle: React.CSSProperties = { fontFamily: "var(--mono)", fontSize: "0.85em" };
const tableStyle: React.CSSProperties = { width: "100%", borderCollapse: "collapse", fontFamily: "var(--sans)" };

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
      {children}
    </a>
  );
}

export default function HowToIncreaseAiBotActivityPost() {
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
            <span>AI bot activity</span>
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
              Guide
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
                maxWidth: "21ch",
              }}
            >
              How to increase AI bot activity on your site.{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
                The useful kind.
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
              Raising the total is easy and tells you almost nothing. Three kinds
              of AI bot visit a site, and only two of them can lead to an answer
              that names you.
            </p>
          </RevealSection>

          <RevealSection delay={0.18}>
            <AuthorByline date="December 28, 2026" readTime="8 min read" />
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
                  AI bots come in three kinds: training crawlers, search crawlers
                  and user-triggered fetchers. On my site 77% of requests were the
                  first kind.
                </li>
                <li style={{ marginBottom: 8 }}>
                  Total bot traffic is a poor goal. Mine rose 28% in a month because
                  of one training crawler, while everything else fell.
                </li>
                <li style={{ marginBottom: 8 }}>
                  What you can raise is the useful part: let search and user bots
                  in, give them clean responses, and help them find new pages.
                </li>
                <li>
                  Fix waste first. On my site 20% of AI bot requests hit a redirect
                  and 7% failed.
                </li>
              </ul>
            </div>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="01" text="Three kinds of AI bot" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <div style={{ overflowX: "auto", margin: "0 0 12px" }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Kind</th>
                    <th style={thStyle}>Examples</th>
                    <th style={thStyle}>What it is for</th>
                    <th style={thStyle}>What raises it</th>
                  </tr>
                </thead>
                <tbody>
                  {BOT_KINDS.map((r) => (
                    <tr key={r.kind}>
                      <td style={{ ...cellBase, fontWeight: 600 }}>{r.kind}</td>
                      <td style={{ ...cellBase, fontFamily: "var(--mono)", fontSize: 13 }}>{r.examples}</td>
                      <td style={cellBase}>{r.purpose}</td>
                      <td style={cellBase}>{r.lever}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={noteStyle}>
              Bot names and purposes from <Ext href={OPENAI_BOTS_DOC}>OpenAI</Ext>,{" "}
              <Ext href={ANTHROPIC_BOTS_DOC}>Anthropic</Ext> and{" "}
              <Ext href={PERPLEXITY_DOC}>Perplexity</Ext> documentation, read{" "}
              {DATA_READ}. Google uses Googlebot for both search and its AI
              features.
            </p>
            <p style={{ marginBottom: 22 }}>
              The mix is shifting toward training.{" "}
              <Ext href={CLOUDFLARE_REPORT}>Cloudflare reported</Ext> that 52% of
              crawler requests on its network were for AI training in June 2026,
              up from 22% in spring 2025. In{" "}
              <Ext href={BOTIFY_STUDY}>Botify&rsquo;s log data</Ext>, analyzed by
              Chris Long, OpenAI&rsquo;s search crawler grew 3.5 times and its
              training crawler 2.9 times after August 2025.
            </p>
            <p style={{ marginBottom: 26 }}>
              So if you only want a bigger number, wait. A single crawler can raise it without any changes on your site.
              The question worth asking is how to raise the part that can end in an
              answer.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="02" text="Why the total misleads: my own logs" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              Microsoft Clarity logged 17,574 AI bot requests to this site in about
              seven weeks. 76.9% came from crawlers, 16.0% from search bots and
              7.0% from assistants fetching for a user.
            </p>
            <p style={{ marginBottom: 22 }}>
              From November to December the weekly total rose 28%. One operator
              did it: Meta&rsquo;s crawler went from about 80 requests a week to
              about 1,330. Every other operator combined fell 30%. Search and
              assistant requests averaged 588 a week in the first period and 550 in the second.
            </p>
            <p style={{ marginBottom: 26 }}>
              In the same data, the eight pages bots requested most got no Copilot
              citations, and the page with 95% of the citations got 1.5% of the
              requests. The tables are in{" "}
              <Link href={DATA_POST_URL} style={linkStyle}>
                AI bot activity vs AI citations
              </Link>
              . Microsoft says it plainly in its{" "}
              <Ext href={CLARITY_DOC}>Clarity documentation</Ext>: a bot request
              is access, and does not show the content was used in an answer.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="03" text="Step 1: let the right bots in" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <ul style={{ marginBottom: 22, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>Name the bots in robots.txt.</strong> Allow the search
                crawlers and the user-triggered fetchers by name. Decide on
                training crawlers separately. OpenAI and Anthropic both say
                blocking the training bot does not block the others.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Check the firewall and CDN.</strong> A bot blocked there
                never reads <span style={codeStyle}>robots.txt</span>. Cloudflare
                blocks AI training crawlers by default on new domains. Make sure
                that default, or a bot-fight rule, is not catching search bots too.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Do not block by IP to opt out.</strong> Anthropic warns
                that IP blocks may not work reliably, because its bots can then no
                longer read your <span style={codeStyle}>robots.txt</span>.
              </li>
              <li>
                <strong>Wait a day.</strong> OpenAI and Perplexity both say changes
                to <span style={codeStyle}>robots.txt</span> can take about 24
                hours to apply.
              </li>
            </ul>
            <p style={{ marginBottom: 26 }}>
              One detail from my logs:{" "}
              <span style={codeStyle}>robots.txt</span> was the most requested path
              on the site, with 1,983 requests across its URL variants. That is 11%
              of all AI bot requests. Bots do read it. Keep it valid, fast and
              short.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="04" text="Step 2: stop wasting their requests" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              This was the part of my own data I liked least:
            </p>
            <div style={{ overflowX: "auto", margin: "0 0 12px" }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Response to the bot</th>
                    <th style={numHead}>Requests</th>
                    <th style={numHead}>Share</th>
                  </tr>
                </thead>
                <tbody>
                  {STATUS_ROWS.map((r) => (
                    <tr key={r.status}>
                      <td style={cellBase}>{r.status}</td>
                      <td style={numCell}>{r.requests}</td>
                      <td style={numCell}>{r.share}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={noteStyle}>
              Microsoft Clarity, Bot activity, request status by status code, AI
              bots, hamitahm.com, about seven weeks to {DATA_READ}. Clarity groups
              308 and 304 together as &ldquo;redirected&rdquo;.
            </p>
            <p style={{ marginBottom: 22 }}>
              About one request in four ended in a redirect or an error. Not all of
              that is waste. The 52 responses with code 304 mean the bot&rsquo;s saved
              copy is still current, which is the system working well. The 3,534
              permanent redirects and 856 missing-page responses merit a closer look.
              Start with internal links to old addresses. Here are three patterns
              I saw in the path list.
            </p>
            <ul style={{ marginBottom: 22, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                Bots asking for <span style={codeStyle}>http://</span> and{" "}
                <span style={codeStyle}>www.</span> versions of URLs that redirect
                to the final one.
              </li>
              <li style={{ marginBottom: 10 }}>
                The same page requested with and without a trailing slash.
              </li>
              <li>
                The old sitemap address, <code>/sitemap_index.xml</code>, returned 404 on
                54 requests. I mapped that address to the current sitemap.
              </li>
            </ul>
            <p style={{ marginBottom: 22 }}>
              I also checked the paths behind the 350 refusals (403). Some requests
              were for private configuration files that should stay blocked. Check
              public pages separately before you change any firewall rule.
            </p>
            <p style={{ marginBottom: 22 }}>
              What to do:
            </p>
            <ul style={{ marginBottom: 26, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                Use one final form of every URL in internal links, the sitemap and
                canonical tags.
              </li>
              <li style={{ marginBottom: 10 }}>
                Redirect in one hop. No chains.
              </li>
              <li style={{ marginBottom: 10 }}>
                Let removed pages return a real 404 or 410, and do not block them
                in <span style={codeStyle}>robots.txt</span>, so bots can see they
                are gone.
              </li>
              <li>
                Watch the share of successful requests as its own number. It is the
                one bot metric you fully control.
              </li>
            </ul>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="05" text="Step 3: make pages easy to find and read" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <ul style={{ marginBottom: 26, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>Send the content in the HTML.</strong> 75% of AI bot
                requests on my site were for HTML. A page that needs JavaScript to
                show its text can look empty to a bot. See{" "}
                <Link href={SSG_URL} style={linkStyle}>
                  from SPA to static pages
                </Link>
                .
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Keep a real sitemap.</strong> List final URLs with honest
                last-modified dates. Mine was requested 374 times in seven weeks.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Link new pages from pages bots already visit.</strong> The
                home page and the blog index were my two most requested pages, so
                a new post linked from both is one step away for a bot.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Use IndexNow for Bing.</strong> It tells Bing about a new
                or changed URL at once. Copilot draws on Bing&rsquo;s index.
              </li>
              <li>
                <strong>Stay eligible in Google.</strong> Google&rsquo;s{" "}
                <Ext href={GOOGLE_AI_GUIDE}>guide to its AI features</Ext> says a
                page must be indexed and eligible for a snippet to appear in them.
                More in{" "}
                <Link href={AIO_GUIDE_URL} style={linkStyle}>
                  how to appear in Google AI Overviews
                </Link>
                .
              </li>
            </ul>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="06" text="Step 4: earn the user-triggered fetches" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              User-triggered fetches are the bot requests closest to a customer.
              They start from a user&rsquo;s request, usually a question, and the AI
              system opens your page to answer. No setting raises them. Two things
              do:
            </p>
            <ul style={{ marginBottom: 22, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>Pages that answer a specific question</strong> with facts,
                numbers or steps that are hard to find elsewhere.
              </li>
              <li>
                <strong>Being named by sources AI systems already use</strong> for
                your topic, so your URL is among the results the assistant opens.
              </li>
            </ul>
            <p style={{ marginBottom: 26 }}>
              I go through this for{" "}
              <Link href={CHATGPT_GUIDE_URL} style={linkStyle}>
                ChatGPT
              </Link>
              , and for visits by agents that click and fill forms in{" "}
              <Link href={AGENT_GUIDE_URL} style={linkStyle}>
                how to get more AI agents to visit your site
              </Link>
              .
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="07" text="What not to chase" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <ul style={{ marginBottom: 26, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>The total.</strong> It is mostly training crawlers, and one
                operator can swing it in a single week.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>llms.txt as a crawl magnet.</strong>{" "}
                <Ext href={AHREFS_STUDY}>Ahrefs found</Ext> that 97% of llms.txt
                files across 137,210 domains got no requests in May 2026, and
                Google says Search ignores the file. Mine did not make my 100 most
                requested paths.
              </li>
              <li>
                <strong>Bot traffic at any cost.</strong> Bots use server
                resources. Microsoft&rsquo;s Clarity documentation notes that heavy
                bot activity can add load with no clear return. Anthropic supports
                the <span style={codeStyle}>Crawl-delay</span> rule if a crawler is
                too eager.
              </li>
            </ul>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="08" text="Four numbers to track each week" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <ul style={{ marginBottom: 22, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>Search plus assistant requests</strong> to your content
                pages. Not the total.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Retrieval share:</strong> those requests as a share of all
                AI bot requests. Mine was 23%.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Share of successful responses.</strong> Mine was 72%, which
                leaves clear room to improve.
              </li>
              <li>
                <strong>Assistant fetches on the pages that sell,</strong> next to
                citations and AI-referred visits for the same pages.
              </li>
            </ul>
            <p style={{ marginBottom: 26 }}>
              None of these proves AI recommends you. They show that the road is
              open. Whether an answer names you is a separate measurement, done by
              asking real questions and recording what comes back.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="09" text="Frequently asked questions" />
          </RevealSection>

          <RevealSection delay={0.06}>
            {FAQ_ITEMS.map(({ q, a }) => (
              <div key={q} style={{ marginBottom: 26 }}>
                <h3 style={h3Style}>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, color: "var(--muted)", fontStyle: "italic", margin: "30px 0 0" }}>
              Hami Tahm is an AI visibility consultant based in Toronto. He reads
              server logs, AI citation reports and real AI answers together, and
              tells clients which of the three is actually moving.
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
                Bots can reach you. Do AI answers recommend you?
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
                country and the date.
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
