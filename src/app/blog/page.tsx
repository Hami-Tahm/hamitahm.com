import type { Metadata } from "next";
import Link from "next/link";
import { RevealSection } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "AI Visibility Blog & Guides",
  description:
    "Practical guides on how AI search works, how to get cited by Google AI Overviews, ChatGPT, Gemini, and Claude, and what Canadian businesses need to do about it.",
};

const posts = [
  // First on purpose. This is the flagship original first-party dataset,
  // and it is the asset the entire off-site link strategy is built around.
  {
    href: "/blog/ai-citation-study/",
    cat: "Original research",
    title: "What 21,700+ AI Citations Actually Taught Me",
    excerpt:
      "Two sites, three months, 21,700 citations from Microsoft Copilot. Which pages got cited, which got nothing, and the finding nobody publishes: citations are not customers.",
  },
  // Follow-up to the citation study above, added 2026-10-02. Sits next to it on
  // purpose: same data family, a newer window, and a different finding.
  {
    href: "/blog/search-console-ai-tracker-prompts/",
    cat: "Original research",
    title: "Your Search Console Queries Include AI Tracker Prompts",
    excerpt:
      "AI visibility tools send scripted prompts to Google, and they land in Search Console looking like searches. 118 of them on one small site, zero clicks at position 8, and a regex to filter them out.",
  },
  // Bot-log research plus two guides built on it, added 2026-12-28. The research
  // post sits with the other first-party data; the guides link back to it.
  {
    href: "/blog/ai-bot-activity-vs-citations/",
    cat: "Original research",
    title: "AI Bot Activity Did Not Predict AI Citations on My Site: 17,500 Requests Measured",
    excerpt:
      "Seven weeks of server logs set against Copilot citations. The eight most requested pages got none, one training crawler moved the whole total, and a narrower number to watch instead.",
  },
  {
    href: "/blog/track-perplexity-citations/",
    cat: "Measurement",
    title: "How to Track Perplexity Citations (and Why One Check Means Nothing)",
    excerpt:
      "Four ways to see where Perplexity cites you, and what repeated runs show: a domain cited in 68 of 68 runs was cited in 2 of 68 forty hours later. How many runs a result actually needs.",
  },
  {
    href: "/blog/homecalc-ai-search-mortgage-ranking/",
    cat: "Original research",
    title: "HomeCalc.ca vs. Canada's Big Banks: A 50-Prompt AI Search Benchmark",
    excerpt:
      "Ran 50 real mortgage-calculator questions through ChatGPT, Perplexity, Google AI Overviews, and Copilot. HomeCalc.ca outranked every major bank's own domain. The data, the method, and what it doesn't prove.",
  },
  {
    href: "/blog/hamitahm-ai-visibility-benchmark/",
    cat: "Original research",
    title: "Hami Tahm vs. Canada's AI Visibility Agencies: A 39-Prompt AI Search Benchmark",
    excerpt:
      "Ran my own audit method on my own name. hamitahm.com is the most-cited domain in the panel, ahead of every named competing agency's own site, but AI still recommends someone else by name almost every time.",
  },
  {
    href: "/blog/homecalc-scrunch-citation-mention-gap/",
    cat: "Original research",
    title: "HomeCalc Is the Most-Cited Domain in Its Category, and Still Loses the Brand Mention",
    excerpt:
      "A third, independent instrument on HomeCalc.ca: Scrunch's own dashboard. Top of the citation table, behind two competitors on brand mentions, a perfect technical audit next to 22 pages with zero citations, and zero AI-referred traffic in 90 days.",
  },
  {
    href: "/blog/scrunch-vs-otterly/",
    cat: "Tools & Comparisons",
    title: "Scrunch vs. Otterly.AI (2026): Pricing & Best Fit",
    excerpt:
      "Two AI visibility tracking tools compared on published pricing, engine coverage, and what each is actually built to do. Every figure read from the vendor's own page and linked.",
  },
  {
    href: "/blog/how-to-get-more-ai-agent-visits/",
    cat: "Guide",
    title: "How to Get More AI Agents to Visit Your Website",
    excerpt:
      "An agent visits when a person asks. Five steps so it can find your page, get past your firewall and read it, from the vendors' own documentation and real server logs.",
  },
  {
    href: "/blog/how-to-increase-ai-bot-activity/",
    cat: "Guide",
    title: "How to Increase AI Bot Activity on Your Site (the Useful Kind)",
    excerpt:
      "Three kinds of AI bot visit a site and only two can lead to an answer that names you. Let the right ones in, stop wasting their requests, and track the right number.",
  },
  {
    href: "/blog/which-ai-platform-matters-most/",
    cat: "Strategy",
    title: "Which AI Platform Actually Matters Most Right Now?",
    excerpt:
      "Google AI Overviews, ChatGPT, Gemini, Claude, Copilot, Perplexity: ranked by real traffic share, not assumptions. And why this changed my own site.",
  },
  {
    href: "/blog/what-is-ai-visibility/",
    cat: "Basics",
    title: "What Is AI Visibility (and Why It Matters Now)",
    excerpt:
      "The shift from links to answers, and why being cited by AI is the new being found.",
  },
  {
    href: "/blog/aeo-vs-geo-vs-seo/",
    cat: "AEO / GEO / SEO",
    title: "AEO vs GEO vs SEO: What's the Difference?",
    excerpt:
      "Three acronyms, one goal: being found. Here’s how they differ and where to focus.",
  },
  {
    href: "/blog/how-to-get-mentioned-by-chatgpt/",
    cat: "ChatGPT & Perplexity",
    title: "How to Get Your Business Mentioned by ChatGPT",
    excerpt:
      "What actually influences whether an assistant names and recommends you.",
  },
  {
    href: "/blog/how-to-appear-in-google-ai-overviews/",
    cat: "Google AI Overviews",
    title: "How to Appear in Google AI Overviews",
    excerpt:
      "Why AI Overviews cite sources that don’t rank on page one, and how to be one.",
  },
  {
    href: "/blog/how-to-get-cited-by-perplexity/",
    cat: "ChatGPT & Perplexity",
    title: "How to Get Cited by Perplexity AI",
    excerpt:
      "Perplexity shows its sources: here’s how to become one of them.",
  },
  {
    href: "/blog/how-to-check-ai-visibility/",
    cat: "Basics",
    title: "How to Check Your AI Visibility",
    excerpt:
      "A simple way to see whether Google AI, ChatGPT, and Perplexity mention your business today.",
  },
  {
    href: "/blog/what-is-answer-engine-optimization/",
    cat: "AEO / GEO / SEO",
    title: "What Is Answer Engine Optimization (AEO)?",
    excerpt:
      "Optimizing to be the answer, not just a result: the core idea behind AEO.",
  },
  {
    href: "/blog/best-ai-visibility-tools/",
    cat: "Tools & Comparisons",
    title: "Best AI Visibility Tools in 2026: Ranked by an Independent Consultant",
    excerpt:
      "The tools that track AI search visibility, ranked, tested, and reviewed by an independent consultant who doesn't sell them.",
  },
  {
    href: "/blog/ai-visibility-tools-vs-audit/",
    cat: "Strategy",
    title: "AI Visibility Tools vs AI Visibility Audit: Which Do You Need?",
    excerpt:
      "Tools show dashboards. Audits show what to fix. When you need a tool, an audit, or both.",
  },
  {
    href: "/blog/peec-vs-profound-vs-airops/",
    cat: "Tools & Comparisons",
    title: "Peec AI vs Profound vs AirOps: AI Visibility Tools Compared",
    excerpt:
      "Detailed comparison of the three leading AI visibility platforms: features, pricing, and fit.",
  },
  {
    href: "/blog/faq-schema-accordion-bug/",
    cat: "Technical SEO",
    title: "The Silent SEO Bug Hiding in Your React FAQ Accordion",
    excerpt:
      "If your React site hides its FAQ answers inside a collapsible accordion, Google and AI crawlers may never see them, quietly costing you FAQ rich-result eligibility.",
  },
  {
    href: "/blog/spa-to-ssg-ai-visibility/",
    cat: "Technical SEO",
    title: "Your SPA Is Invisible to AI: How One Migration Gave Us 10× More Citations in 48 Hours",
    excerpt:
      "Single Page Apps serve an empty div to AI crawlers. We migrated HomeCalc.ca from SPA to SSG and watched citations jump 10× in two days.",
  },
  {
    href: "/blog/ai-visibility-audit-checklist/",
    cat: "Strategy",
    title: "The AI Visibility Audit Checklist: 23 Things to Check",
    excerpt:
      "Crawlability, entity and schema, content answerability, citation tracking, and competitor benchmarking: everything a professional audit checks, laid out so you can run it yourself first.",
  },
  {
    href: "/blog/ai-visibility-tool-accuracy/",
    cat: "Tools & Comparisons",
    title: "How to Evaluate AI Visibility Tool Accuracy",
    excerpt:
      "Profound, AirOps, Peec, and Share-of-Model trackers all report a number, but they don't all measure it the same way. A self-test protocol for checking any tool before you buy it.",
  },
  {
    href: "/blog/ai-visibility-consultant-vs-agency-vs-tool/",
    cat: "Strategy",
    title: "AI Visibility Consultant vs Agency vs Tool",
    excerpt:
      "Software you run yourself, a team on retainer, or one person hired for a specific diagnosis: what each is built for, what each costs, and which one fits your situation.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": "https://hamitahm.com/blog/#blog",
      url: "https://hamitahm.com/blog/",
      name: "AI Visibility Blog",
      description:
        "Practical guides on how AI search works, how to get cited by Google AI Overviews, ChatGPT, Gemini, and Claude, and what Canadian businesses need to do about it.",
      inLanguage: "en-CA",
      publisher: { "@id": "https://hamitahm.com/#organization" },
      author: { "@id": "https://hamitahm.com/#hami-tahm" },
      blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: `https://hamitahm.com${p.href}`,
        description: p.excerpt,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://hamitahm.com/blog/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://hamitahm.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://hamitahm.com/blog/" },
      ],
    },
  ],
};

export default function BlogIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* ── BREADCRUMB ── */}
      <div className="wrap">
        <div
          style={{
            fontFamily: "var(--mono)",
            fontSize: 12,
            color: "var(--faint)",
            padding: "24px 0 0",
          }}
        >
          <Link
            href="/ai-visibility/"
            style={{ color: "var(--muted)", transition: "color .2s" }}
          >
            AI Visibility
          </Link>{" "}
          / Blog
        </div>
      </div>

      {/* ── HEADER ── */}
      <header style={{ padding: "30px 0 30px" }}>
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
              AI Visibility Blog
            </div>
          </RevealSection>

          <RevealSection delay={0.06}>
            <h1
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(38px,5.4vw,58px)",
                lineHeight: 1.04,
                letterSpacing: "-.03em",
              }}
            >
              Understanding AI visibility: guides, frameworks, and
              analysis.
            </h1>
          </RevealSection>

          <RevealSection delay={0.12}>
            <p
              style={{
                marginTop: 20,
                fontSize: 18,
                color: "var(--muted)",
                maxWidth: "58ch",
                lineHeight: 1.6,
              }}
            >
              Practical guides on how AI search works, how to get cited by Google AI Overviews, ChatGPT, Gemini, and Claude, and what Canadian
              businesses need to do about it.
            </p>
          </RevealSection>
        </div>
      </header>

      {/* ── FEATURED POST ── */}
      <div className="wrap">
        <RevealSection delay={0.18}>
          <Link
            href="/blog/what-is-ai-visibility/"
            style={{
              marginTop: 14,
              background: "var(--panel)",
              border: "1px solid var(--line-strong)",
              borderRadius: 16,
              padding: 40,
              boxShadow:
                "0 1px 2px rgba(24,23,21,.04),0 14px 44px -24px rgba(24,23,21,.18)",
              position: "relative",
              overflow: "hidden",
              display: "block",
              transition: "transform .2s",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: "-40%",
                right: "-6%",
                width: 320,
                height: 320,
                background:
                  "radial-gradient(circle,rgba(15,110,120,.10),transparent 70%)",
                pointerEvents: "none",
              }}
            />
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: 11,
                letterSpacing: ".1em",
                textTransform: "uppercase",
                color: "var(--accent)",
                position: "relative",
              }}
            >
              Start here &middot; Guide
            </span>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(26px,3.6vw,36px)",
                fontWeight: 600,
                letterSpacing: "-.02em",
                margin: "14px 0 12px",
                lineHeight: 1.12,
                position: "relative",
                maxWidth: "20ch",
              }}
            >
              What Is AI Visibility (and Why It Matters Now)
            </h2>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "16.5px",
                maxWidth: "60ch",
                position: "relative",
                lineHeight: 1.55,
              }}
            >
              The shift from search results to AI answers, explained:
              what &ldquo;AI visibility&rdquo; actually means, why it&rsquo;s
              different from SEO, and what it means for your business.
            </p>
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: 13,
                color: "var(--accent)",
                marginTop: 18,
                display: "inline-block",
                position: "relative",
              }}
            >
              Read the guide &rarr;
            </span>
          </Link>
        </RevealSection>
      </div>

      {/* ── POST LIST ── */}
      <div className="wrap">
        <RevealSection delay={0.24}>
          <div style={{ padding: "40px 0 30px" }}>
            {posts.map((post) => (
              <Link
                key={post.href}
                href={post.href}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: 24,
                  alignItems: "baseline",
                  padding: "22px 0",
                  borderBottom: "1px solid var(--line)",
                  transition: "padding-left .25s",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 7,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: 11,
                      letterSpacing: ".1em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                    }}
                  >
                    {post.cat}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: 24,
                      fontWeight: 500,
                      letterSpacing: "-.01em",
                      lineHeight: 1.2,
                    }}
                  >
                    {post.title}
                  </span>
                  <span
                    style={{
                      fontSize: "14.5px",
                      color: "var(--muted)",
                      maxWidth: "64ch",
                      lineHeight: 1.55,
                    }}
                  >
                    {post.excerpt}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 12,
                    color: "var(--faint)",
                    whiteSpace: "nowrap",
                  }}
                >
                  Guide
                </span>
              </Link>
            ))}
          </div>
        </RevealSection>
      </div>

      {/* ── CTA STRIP ── */}
      <div className="wrap" style={{ paddingBottom: 80 }}>
        <RevealSection delay={0.06}>
          <div
            style={{
              marginTop: 30,
              background: "var(--panel)",
              border: "1px solid var(--line-strong)",
              borderRadius: 14,
              padding: "34px 40px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 24,
              flexWrap: "wrap",
              boxShadow:
                "0 1px 2px rgba(24,23,21,.04),0 12px 40px -26px rgba(24,23,21,.16)",
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 24,
                  fontWeight: 500,
                  letterSpacing: "-.01em",
                }}
              >
                Want to know where your business stands?
              </h3>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: "14.5px",
                  marginTop: 5,
                }}
              >
                Book an AI Visibility Audit: full diagnosis of
                where AI engines mention you, delivered in 7&nbsp;days.
                Scoped to your business, confirmed on a free call.
              </p>
            </div>
            <Link
              href="/ai-visibility/ai-visibility-audit/"
              className="btn btn-primary"
            >
              Book Your AI Visibility Audit <span className="arr">&rarr;</span>
            </Link>
          </div>
        </RevealSection>
      </div>
    </>
  );
}
