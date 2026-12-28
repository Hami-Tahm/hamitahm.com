import type { Metadata } from "next";
import Link from "next/link";
import { RevealSection } from "@/components/Reveal";
import { AuthorByline } from "@/components/AuthorByline";
import { buildBlogSchema } from "@/lib/blog-schema";
import { OFFERS } from "@/lib/offers";

/**
 * Guide: how to get more AI agent visits. Added 2026-12-28.
 *
 * SCOPE. "Agent" here means software acting for one person right now: user-triggered
 * fetchers (ChatGPT-User, Claude-User, Perplexity-User), hosted browser agents
 * (ChatGPT's cloud browser, Claude-Agent) and coding agents. Training and index
 * crawlers are the subject of /blog/how-to-increase-ai-bot-activity/. The data
 * behind both is in /blog/ai-bot-activity-vs-citations/.
 *
 * Every external fact was read at its source on Dec 28, 2026:
 *   OpenAI crawlers            developers.openai.com/api/docs/bots
 *   OpenAI cloud browser       developers.openai.com/commerce/agent-access
 *   Anthropic bots             support.claude.com/en/articles/8896518 (dated Nov 4, 2026)
 *   Anthropic hosted browsers  support.claude.com/en/articles/18234133 (dated Nov 4, 2026)
 *   Perplexity crawlers        docs.perplexity.ai/docs/resources/perplexity-crawlers
 *   Google AI features guide   developers.google.com/search/docs/fundamentals/ai-optimization-guide
 *   Cloudflare report          blog.cloudflare.com/agentic-internet-bot-report (Jul 1, 2026)
 *   Ahrefs llms.txt study      ahrefs.com/blog/llmstxt-study (Jun 15, 2026)
 *   Evil Martians log study    evilmartians.com/chronicles/which-ai-actually-reads-your-site... (v2, Nov 2026)
 *   Botify / Chris Long        botify.com/blog/openai-tripled-web-crawl (Apr 23, 2026)
 *
 * ⚠️ CLAIM DISCIPLINE.
 * - Nothing here promises more agent visits. The page says plainly that a visit
 *   needs a person's request, and that the steps remove blockers.
 * - Third-party numbers are single studies; each is named with its sample.
 * - Reddit could not be read for this post (blocked to the research tool), so no
 *   Reddit claim appears. Do not add one from memory.
 * - No claim that schema, llms.txt or any file "earns" agent visits or citations.
 * - Vendor steps (Cloudflare menu names etc.) are as written in the vendor docs on
 *   the read date. They change; re-read before editing.
 */

const SLUG = "how-to-get-more-ai-agent-visits";
const ARTICLE_TITLE = "How to Get More AI Agents to Visit Your Website";
const ARTICLE_DESCRIPTION =
  "An AI agent visits a site when a person asks it to. What you control is whether the agent can find your page, get past your firewall and read what it loads. Five steps from the vendors' own documentation and from server logs, plus the tactics with little evidence behind them.";
const DATE_PUBLISHED = "2026-12-28";
const DATA_READ = "December 28, 2026";

const HUB_URL = "/ai-visibility/";
const DATA_POST_URL = "/blog/ai-bot-activity-vs-citations/";
const BOT_GUIDE_URL = "/blog/how-to-increase-ai-bot-activity/";
const CHATGPT_GUIDE_URL = "/blog/how-to-get-mentioned-by-chatgpt/";
const PERPLEXITY_GUIDE_URL = "/blog/how-to-get-cited-by-perplexity/";
const SSG_URL = "/blog/spa-to-ssg-ai-visibility/";

const OPENAI_BOTS_DOC = "https://developers.openai.com/api/docs/bots";
const OPENAI_AGENT_DOC = "https://developers.openai.com/commerce/agent-access";
const ANTHROPIC_BOTS_DOC = "https://support.claude.com/en/articles/8896518";
const ANTHROPIC_AGENT_DOC = "https://support.claude.com/en/articles/18234133";
const PERPLEXITY_DOC = "https://docs.perplexity.ai/docs/resources/perplexity-crawlers";
const GOOGLE_AI_GUIDE = "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide";
const CLOUDFLARE_REPORT = "https://blog.cloudflare.com/agentic-internet-bot-report/";
const AHREFS_STUDY = "https://ahrefs.com/blog/llmstxt-study/";
const EVIL_MARTIANS_STUDY =
  "https://evilmartians.com/chronicles/which-ai-actually-reads-your-site-two-months-of-llm-traffic-measured";
const BOTIFY_STUDY = "https://www.botify.com/blog/openai-tripled-web-crawl";

const AGENT_KINDS = [
  {
    kind: "User-triggered fetcher",
    examples: "ChatGPT-User, Claude-User, Perplexity-User",
    trigger: "A person asks a question in a chat and the assistant opens a page to answer it",
    reads: "The HTML of one page",
  },
  {
    kind: "Hosted browser agent",
    examples: "ChatGPT's cloud browser, Claude-Agent",
    trigger: "A person asks the AI to do a task on a site: compare, fill a form, book",
    reads: "The rendered page: it clicks, types and scrolls",
  },
  {
    kind: "Coding agent",
    examples: "Claude Code and similar tools",
    trigger: "A developer asks for help and the agent looks up documentation",
    reads: "Often Markdown, if the site offers it",
  },
] as const;

const FAQ_ITEMS = [
  {
    q: "How do I get AI agents to visit my website?",
    a: "You can test a direct URL yourself. Unprompted discovery is a different test. An agent visits when a person asks an AI system something and the system chooses your page. What you control is five things: being in the search index the agent uses, not blocking it at your firewall or in robots.txt, serving complete HTML it can read, making forms and buttons usable by a browser agent, and publishing pages that answer the questions people ask. Then measure visits in server logs, because normal analytics miss most of them.",
  },
  {
    q: "Do AI agents obey robots.txt?",
    a: "It depends on the agent. OpenAI says robots.txt rules may not apply to ChatGPT-User because a user started the action. Perplexity says Perplexity-User generally ignores robots.txt for the same reason. Anthropic says Claude-User can be disabled in robots.txt. Hosted browser agents such as ChatGPT's cloud browser and Claude-Agent are managed at the firewall, by signature or by IP address, not by robots.txt.",
  },
  {
    q: "Can I block AI training crawlers and still get agent visits?",
    a: "Yes. The vendors use separate bots so you can choose. OpenAI states each setting is independent: you can disallow GPTBot, its training crawler, and still allow OAI-SearchBot for search. Anthropic separates ClaudeBot (training) from Claude-SearchBot and Claude-User. Check that a blanket rule or a firewall default is not blocking the search and user bots along with the training ones.",
  },
  {
    q: "Do AI agents read llms.txt?",
    a: "Rarely, on current evidence. Ahrefs studied 137,210 domains and found 97% of llms.txt files received no requests at all in May 2026. Google states that Google Search ignores the file. One log study found a single regular AI reader, the Claude Code coding agent. The file is cheap and harmless, and may help if developers are your audience, but it is not a way to get agent visits.",
  },
  {
    q: "How can I see AI agent visits to my site?",
    a: "In server-side logs, not in JavaScript analytics, because most agents do not run your analytics script. Look for the user-agent tokens ChatGPT-User, Claude-User, Perplexity-User and Claude-Agent, and confirm the IP addresses against the lists each vendor publishes, since anyone can fake a user agent. Microsoft Clarity shows this in its Bot activity and Agent activity reports once a CDN such as Cloudflare is connected.",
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
  "AI agents visit when a person asks. Five steps so they can find your page, get past your firewall and read it, from vendor docs and real server logs.";
// Under ~48 chars so the " | Hami Tahm" suffix still fits a Google title.
const META_TITLE = "How to Get More AI Agent Visits";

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
const noteStyle: React.CSSProperties = {
  fontFamily: "var(--sans)",
  fontSize: 13,
  color: "var(--faint)",
  margin: "0 0 26px",
};
const codeStyle: React.CSSProperties = { fontFamily: "var(--mono)", fontSize: "0.85em" };

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
      {children}
    </a>
  );
}

export default function HowToGetMoreAiAgentVisitsPost() {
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
            <span>AI agent visits</span>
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
              How to get more AI agents to visit your website.{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
                Start by not blocking them.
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
              You cannot order an agent visit. A person has to ask for something.
              What you control is whether the agent can find your page, get in,
              and read what it loads.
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
                  An agent visit starts with a person asking an AI system for
                  something. No file or tag makes agents come on their own.
                </li>
                <li style={{ marginBottom: 8 }}>
                  Five things are in your hands: be in the index the agent searches,
                  let it through your firewall, serve complete HTML, keep forms and
                  buttons usable, and answer the questions people ask.
                </li>
                <li style={{ marginBottom: 8 }}>
                  llms.txt and hidden &ldquo;notes for AI&rdquo; have little evidence
                  behind them. One study found 97% of llms.txt files were never
                  requested.
                </li>
                <li>
                  Measure first. On my own site Clarity detected 1 agent session in
                  90 days, next to 1,235 assistant fetches and 17,574 AI bot
                  requests. Know your baseline before you plan.
                </li>
              </ul>
            </div>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="01" text="What counts as an agent visit" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              People use &ldquo;AI agent&rdquo; for very different things. For a
              website owner, three kinds matter. Each is started by a user&rsquo;s
              request, not by a crawl schedule.
            </p>
            <div style={{ overflowX: "auto", margin: "0 0 12px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--sans)" }}>
                <thead>
                  <tr>
                    <th style={thStyle}>Kind</th>
                    <th style={thStyle}>Examples</th>
                    <th style={thStyle}>What starts the visit</th>
                    <th style={thStyle}>What it reads</th>
                  </tr>
                </thead>
                <tbody>
                  {AGENT_KINDS.map((r) => (
                    <tr key={r.kind}>
                      <td style={{ ...cellBase, fontWeight: 600 }}>{r.kind}</td>
                      <td style={{ ...cellBase, fontFamily: "var(--mono)", fontSize: 13 }}>{r.examples}</td>
                      <td style={cellBase}>{r.trigger}</td>
                      <td style={cellBase}>{r.reads}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={noteStyle}>
              Names from <Ext href={OPENAI_BOTS_DOC}>OpenAI</Ext>,{" "}
              <Ext href={ANTHROPIC_BOTS_DOC}>Anthropic</Ext> and{" "}
              <Ext href={PERPLEXITY_DOC}>Perplexity</Ext> documentation, read{" "}
              {DATA_READ}.
            </p>
            <p style={{ marginBottom: 26 }}>
              Crawlers that collect pages for training or for a search index
              (GPTBot, ClaudeBot, OAI-SearchBot, PerplexityBot) are not agents in
              this sense. Nobody asked for that visit. They matter for a different
              reason, which I cover in{" "}
              <Link href={BOT_GUIDE_URL} style={linkStyle}>
                how to increase AI bot activity
              </Link>
              .
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="02" text="Step 1: be in the index the agent searches" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              When someone asks ChatGPT a question, it does not browse the whole
              web. It searches an index and opens a few results. An indexed page can surface in those results. A user can also give
              the agent a URL directly.
            </p>
            <ul style={{ marginBottom: 22, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>ChatGPT.</strong> OpenAI says sites that opt out of{" "}
                <span style={codeStyle}>OAI-SearchBot</span> will not be shown in
                ChatGPT search answers. Allow it in{" "}
                <span style={codeStyle}>robots.txt</span>. Changes take about 24
                hours to apply.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Claude.</strong> Anthropic says disabling{" "}
                <span style={codeStyle}>Claude-SearchBot</span> may reduce your
                visibility in its search results, and disabling{" "}
                <span style={codeStyle}>Claude-User</span> stops Claude from opening
                your pages for a user.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Perplexity.</strong>{" "}
                <span style={codeStyle}>PerplexityBot</span> exists to surface and
                link sites in Perplexity results. Perplexity recommends allowing it
                and its published IP ranges.
              </li>
              <li>
                <strong>Google.</strong> Google&rsquo;s{" "}
                <Ext href={GOOGLE_AI_GUIDE}>guide to its AI features</Ext> says a
                page must be indexed and eligible for a snippet in Google Search to
                appear in them. Copilot draws on Bing in the same way.
              </li>
            </ul>
            <p style={{ marginBottom: 26 }}>
              You can keep training crawlers out and still do all of this. OpenAI
              states each bot setting is independent. On this site,{" "}
              <span style={codeStyle}>robots.txt</span> names the search and user
              bots one by one, so nobody blocks the wrong half later by accident.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="03" text="Step 2: let the agent through the door" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              A firewall or CDN can still challenge an agent that you allow in{" "}
              <span style={codeStyle}>robots.txt</span>.
            </p>
            <ul style={{ marginBottom: 22, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>Check your CDN defaults.</strong> Cloudflare{" "}
                <Ext href={CLOUDFLARE_REPORT}>blocks AI training crawlers by default</Ext>{" "}
                on new domains unless the owner chooses otherwise. That is a fair
                default, but look at what else your bot settings catch.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Allow ChatGPT&rsquo;s browser.</strong> OpenAI publishes{" "}
                <Ext href={OPENAI_AGENT_DOC}>steps for Akamai, Cloudflare, HUMAN and Vercel</Ext>
                . Those four verify ChatGPT&rsquo;s request signatures
                automatically. On Cloudflare the setting is under Security,
                Settings, Bot traffic, &ldquo;AI Crawler and Agent access
                policies&rdquo;. On Vercel no change is needed unless your own rules
                block it.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Allow Claude&rsquo;s browser.</strong> Anthropic&rsquo;s
                hosted browser adds the token{" "}
                <span style={codeStyle}>Claude-Agent</span> to its user agent and{" "}
                <Ext href={ANTHROPIC_AGENT_DOC}>publishes its IP addresses</Ext>.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Verify before you trust.</strong> Anyone can send a fake
                user agent. Match the IP address or the signature, not only the
                name. One log study found requests with AI user agents going
                straight for <span style={codeStyle}>/.env</span>.
              </li>
              <li>
                <strong>Mind the CAPTCHA.</strong> Anthropic says its bots will not
                try to get past CAPTCHAs. A challenge page in front of your content
                can block the task. Check your CDN logs for the requested URL and response status.
              </li>
            </ul>
            <p style={{ marginBottom: 26 }}>
              OpenAI&rsquo;s own warning is direct: sites that block access may lose
              customers who turn to other sources to decide. A blocked agent does
              not complain. It reads your competitor.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="04" text="Step 3: serve what the agent reads" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              Different agents want different formats. The best public numbers I
              know are from{" "}
              <Ext href={EVIL_MARTIANS_STUDY}>Evil Martians&rsquo; log study</Ext> of
              their own site in September and October 2026:
            </p>
            <ul style={{ marginBottom: 22, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                ChatGPT&rsquo;s fetcher read HTML on 99% of its requests. Chat
                assistants as a group took Markdown less than 1% of the time.
              </li>
              <li style={{ marginBottom: 10 }}>
                Claude Code, a coding agent, asked for Markdown 88% of the time,
                using the standard <span style={codeStyle}>Accept: text/markdown</span>{" "}
                header.
              </li>
              <li>
                Agents acting for a person made about 62,000 requests, against
                84,000 human page views.
              </li>
            </ul>
            <p style={{ marginBottom: 22 }}>
              It is one site, with a developer audience, so your mix will differ.
              The practical reading:
            </p>
            <ul style={{ marginBottom: 26, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>Put the content in the HTML the server sends.</strong> A
                page that needs JavaScript to show its text can arrive empty. I
                wrote about moving a site off that pattern in{" "}
                <Link href={SSG_URL} style={linkStyle}>
                  from SPA to static pages
                </Link>
                .
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Keep the page light on clutter.</strong> The answer should
                not be buried under navigation, pop-ups and scripts.
              </li>
              <li>
                <strong>If developers are your audience,</strong> return Markdown
                when a client asks for it with the Accept header. If they are not,
                this can wait.
              </li>
            </ul>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="05" text="Step 4: make the page usable by a browser agent" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              A hosted browser agent does not only read. It clicks, types and
              submits. Google&rsquo;s guide says browser agents work from
              screenshots, the page structure and the accessibility tree. So what
              helps a screen reader helps an agent:
            </p>
            <ul style={{ marginBottom: 22, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>Real buttons and links, not clickable boxes with no label.</li>
              <li style={{ marginBottom: 10 }}>A visible label on every form field.</li>
              <li style={{ marginBottom: 10 }}>The key action reachable without a login wall or a pop-up in the way.</li>
              <li>Prices, hours and stock written as text, not inside an image.</li>
            </ul>
            <p style={{ marginBottom: 26 }}>
              If your product is a tool or a service with an account, a direct
              connection is the next step. OpenAI notes that a plugin built on MCP
              may make it easier and faster for users to work with a service than
              browsing does. For a content site this is optional.
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="06" text="Step 5: earn the request" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              Try two checks in separate new chats. First, supply your URL and
              ask the agent to find a public fact, such as your service area. Then ask
              it to recommend providers in that city without naming your business.
              Save the answer, sources and date for each. Passing the first test shows
              access. The second tests discovery for that query.
            </p>
            <p style={{ marginBottom: 22 }}>
              Steps 1 to 4 remove blockers. They do not create demand. An agent
              opens your page when a person asks something your page answers and
              the AI system picks your URL from its results.
            </p>
            <p style={{ marginBottom: 22 }}>
              My own logs show how separate these are. Over seven weeks, total AI
              bot requests on this site moved between 1,442 and 3,314 a week.
              Assistant fetches, the ones a user&rsquo;s request starts, stayed
              between 91 and 277. Those requests do not tell me how many people visited. The
              full numbers are in{" "}
              <Link href={DATA_POST_URL} style={linkStyle}>
                AI bot activity vs AI citations
              </Link>
              .
            </p>
            <p style={{ marginBottom: 26 }}>
              What moves demand is ordinary and slow: pages that answer a specific
              question with facts nobody else has, and being named by the sources
              AI systems already trust. I cover that for{" "}
              <Link href={CHATGPT_GUIDE_URL} style={linkStyle}>
                ChatGPT
              </Link>{" "}
              and{" "}
              <Link href={PERPLEXITY_GUIDE_URL} style={linkStyle}>
                Perplexity
              </Link>
              .
            </p>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="07" text="What has little evidence behind it" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <ul style={{ marginBottom: 26, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>llms.txt as a way to get visits.</strong>{" "}
                <Ext href={AHREFS_STUDY}>Ahrefs looked at 137,210 domains</Ext>: 28%
                had the file, and 97% of those files got no requests at all in May
                2026. No AI bot asked for the file on sites that did not have one.
                Google says Google Search ignores it. This site has an llms.txt,
                and in seven weeks it did not make the 100 most requested paths.
                Keep it if you like. It costs little. Do not expect visits from it.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Hidden notes for AI.</strong> Evil Martians added a hidden
                hint pointing AI readers to a Markdown version and tracked it for
                six months. It got zero measurable hits.
              </li>
              <li>
                <strong>Reading one vendor&rsquo;s dip as your failure.</strong>{" "}
                ChatGPT-User traffic fell 28% across{" "}
                <Ext href={BOTIFY_STUDY}>Botify&rsquo;s log data</Ext> between
                December 2025 and March 2026, and 92% on Evil Martians&rsquo; site
                between two quarters, with no change on their side. Agent volume
                moves with vendor decisions you cannot see.
              </li>
            </ul>
          </RevealSection>

          <RevealSection>
            <SectionLabel number="08" text="How to measure agent visits" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ marginBottom: 22 }}>
              Most agents do not run your analytics script, so they are invisible
              in normal reports. You need the server side:
            </p>
            <ul style={{ marginBottom: 22, paddingLeft: 24 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>Server or CDN logs.</strong> Count requests by user-agent
                token, per page, per week. Keep fetchers and crawlers in separate
                columns.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Microsoft Clarity.</strong> With a CDN connected, its Bot
                activity report shows assistant requests, and its Agent activity
                report (beta) shows agent sessions. Clarity itself notes that the
                agent report does not capture all agent traffic.
              </li>
              <li>
                <strong>Referrals.</strong> Visits where a person clicks through
                from an AI answer do show up in analytics, by referrer.
              </li>
            </ul>
            <p style={{ marginBottom: 26 }}>
              My baseline, read {DATA_READ}: 1,235 assistant fetches in seven
              weeks, 6 AI-referred sessions and 1 detected agent session in 90
              days. Google&rsquo;s John Mueller said in 2026 that sites checking
              their logs will not find much agent traffic yet, as quoted in the
              Ahrefs study. That matches what I see. It is early. The work now is
              to be reachable and to have a baseline, so you can tell when it
              changes.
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
              Hami Tahm is an AI visibility consultant based in Toronto. He audits
              how AI search engines and agents reach, read and recommend a
              business, and gives the client&rsquo;s own team a change list to ship.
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
                Can AI agents reach your site, and do they pick it?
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
                The audit checks access, what the page returns to a bot, and what
                AI answers say when real buyers ask.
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
