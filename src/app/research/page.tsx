import type { Metadata } from "next";
import Link from "next/link";
import { RevealSection } from "@/components/Reveal";
import { BOT_CHART, RESEARCH, RESEARCH_FILES, RESEARCH_LIMITS } from "@/lib/research";
import { STUDY, SITES } from "@/lib/citation-study";
import { API_BENCHMARK as AB } from "@/lib/ai-answer-benchmark-2026-10";
import styles from "./index.module.css";
import { cta } from "@/lib/cta";
import { ZoomableImage } from "@/components/ZoomableImage";

const SLUG = "/research/";

/**
 * /research/: the citable front door for the original dataset.
 *
 * ── WHY THIS PAGE EXISTS (GEO) ──
 * Original, first-party, re-usable data is the single most citation-worthy thing
 * this site owns. It was only reachable through a blog post, which means a
 * journalist or an answer engine had to read an essay to find the source. This
 * page is the canonical landing spot: identifier, mirror, files, method, limits.
 *
 * ── THE HONESTY LINE ──
 * The DOI / Zenodo / GitHub blocks render ONLY when those fields are non-null in
 * lib/research.ts. Do not hardcode a placeholder identifier to make the page look
 * finished: an unresolvable DOI destroys exactly the credibility this page is
 * built to earn. Until the record is published, the page still works: it points
 * at the CSV served from this domain.
 */

// Search snippet (<=158 chars). Kept separate from any long on-page/schema
// description, which can stay longer. Added 2026-10-03.
const META_DESCRIPTION =
  "Explore Hami Tahm’s AI visibility research on brand mentions, citations and bot traffic. Read each study, check its limits and download the data.";

export const metadata: Metadata = {
  title: "AI Visibility Research Hub and Open Data",
  description: META_DESCRIPTION,
  alternates: { canonical: `https://hamitahm.com${SLUG}` },
};

const decemberCsv = "/research/canada-calculator-visibility-2026-12-18.csv";
const decemberId = "canada-calculators-2026-12";
const decemberTitle = "Which Canadian mortgage calculators did ChatGPT and Google link to?";

const isPublished = RESEARCH.doi !== null && RESEARCH.zenodoUrl !== null;

const studies = [
  { date: "Dec 31", method: "Four AI APIs", title: "Did Houmse make the list, or did the AI just mention it?",
    finding: "38 of 299 usable answers named Houmse. Two of those answers explicitly excluded the company.",
    href: "/research/houmse-ai-mentions/", csv: "/research/houmse-mentions-2026-12.csv" },
  { date: "Dec 30", method: "Two AI APIs", title: "How stable was the shortlist for piano tuning in Chicago?",
    finding: "At least one linked domain changed in all six pairs. The first domain stayed the same in three.",
    href: "/research/chicago-piano-tuning/", csv: "/research/toronto-chicago-repeat-2026-12.csv" },
  { date: "Dec 29", method: "Clarity simulation", title: "Does changing the neighbourhood change who gets cited?",
    finding: "Houmse appeared in 7 of 12 simulated answers across four Toronto locations. Only one of four move-out cleaning answers cited it.",
    href: "/ai-visibility/ai-visibility-for-local-services/", csv: "/research/houmse-service-areas-2026-12-29.csv" },
  { date: "Dec 28", method: "Server logs and Clarity", title: "Do AI bots visit the pages Copilot cites?",
    finding: "Across 17,574 bot requests, the eight busiest pages received zero recorded citations from Copilot and its partners.",
    href: "#bot-log-study", csv: "/research/bot-citations-pages-2026-12-28.csv" },
  { date: "Dec 18", method: "ChatGPT and Google AI Overviews", title: decemberTitle,
    finding: "For the same ten questions, ChatGPT linked to HomeCalc three times. Google AI Overviews never linked to it.",
    href: "#" + decemberId, csv: decemberCsv },
  { date: "Oct 13", method: "OpenAI and Perplexity APIs", title: "When an answer cites a tool, does it name it?",
    finding: `Across ${AB.totals.valid} valid answers, Perplexity cited HomeCalc in ${AB.engines.perplexity.cited} and named it in ${AB.engines.perplexity.named}. OpenAI did neither. Six failed attempts are excluded.`,
    href: "#ai-answer-benchmark", csv: AB.csv },
  { date: "Oct 2", method: "Google Search Console", title: "Can tracking tools inflate apparent search demand?",
    finding: "I flagged 118 queries resembling automated prompts. They accounted for 805 impressions on this site.",
    href: "/blog/search-console-ai-tracker-prompts/" },
  { date: "Sep 7", method: "Scrunch", title: "Which mortgage tools did AI name most often?",
    finding: "HomeCalc led the citation table in this sample. Ratehub and WOWA both earned more brand mentions.",
    href: "/blog/homecalc-scrunch-citation-mention-gap/" },
  { date: "Aug 31", method: "Otterly.AI", title: "Who shows up when Canadians ask about AI consultants?",
    finding: "Otterly counted 188 citations to this site but recorded my name on only one of 39 prompts.",
    href: "/blog/hamitahm-ai-visibility-benchmark/" },
  { date: "Aug 31", method: "Otterly.AI", title: "How did HomeCalc compare with Canadian banks?",
    finding: "In a panel of 50 calculator questions, HomeCalc ranked sixth among the brands Otterly tracked.",
    href: "/blog/homecalc-ai-search-mortgage-ranking/" },
  { date: "Jul 27", method: "Bing Webmaster Tools", title: "How did two sites earn " + STUDY.totalCitations + " citations?",
    finding: "One essay drew most of this site’s citations. HomeCalc earned citations across " + SITES.homecalc.pagesCited + " pages in the same three months.",
    href: "#citation-study", csv: RESEARCH.csvPath },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://hamitahm.com/research/#hub",
      url: "https://hamitahm.com/research/",
      name: "AI Visibility Research Hub",
      description: META_DESCRIPTION,
      author: { "@id": "https://hamitahm.com/#hami-tahm" },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: studies.length,
        itemListElement: studies.map((study, i) => ({
          "@type": "ListItem", position: i + 1, name: study.title,
          url: new URL(study.href, "https://hamitahm.com/research/").href,
        })),
      },
    },
    {
      "@type": "Dataset",
      "@id": `https://hamitahm.com/research/#${decemberId}-data`,
      name: decemberTitle,
      description: "Twenty observations from ten Canadian mortgage broker and real estate agent questions. HomeCalc brand mentions and links to two calculator sites were counted separately.",
      url: `https://hamitahm.com/research/#${decemberId}`,
      creator: { "@id": "https://hamitahm.com/#hami-tahm" },
      license: RESEARCH.licenseUrl,
      isAccessibleForFree: true,
      temporalCoverage: "2026-12-18",
      spatialCoverage: "Canada",
      distribution: {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: `https://hamitahm.com${decemberCsv}`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `https://hamitahm.com${SLUG}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://hamitahm.com/" },
        { "@type": "ListItem", position: 2, name: "Research & Data", item: `https://hamitahm.com${SLUG}` },
      ],
    },
    {
      "@type": "Dataset",
      "@id": `https://hamitahm.com${SLUG}#dataset`,
      name: RESEARCH.title,
      description:
        "Citation counts, most-cited pages, and query-level citation share for two websites under common ownership, measured over the same three-month window in Bing Webmaster Tools' AI Performance report (Microsoft Copilot and partners). Includes a file comparing citations against actual Google clicks.",
      url: `https://hamitahm.com${SLUG}`,
      creator: { "@id": "https://hamitahm.com/#hami-tahm" },
      license: RESEARCH.licenseUrl,
      isAccessibleForFree: true,
      version: RESEARCH.version,
      temporalCoverage: "2026-04-25/2026-07-25",
      spatialCoverage: "Canada",
      measurementTechnique:
        "Bing Webmaster Tools AI Performance report (first-party citation counts); Google Search Console (clicks, impressions, average position)",
      variableMeasured: [
        "AI citations",
        "Pages earning citations",
        "Citation share per query",
        "Organic clicks",
      ],
      // Only claim an identifier once one actually exists.
      ...(isPublished ? { identifier: `https://doi.org/${RESEARCH.doi}`, sameAs: RESEARCH.zenodoUrl } : {}),
      distribution: [
        {
          "@type": "DataDownload",
          encodingFormat: "text/csv",
          contentUrl: `https://hamitahm.com${RESEARCH.csvPath}`,
        },
      ],
    },
    {
      "@type": "Dataset",
      "@id": `https://hamitahm.com${SLUG}#ai-answer-benchmark`,
      name: "AI answer benchmark: HomeCalc.ca across two AI APIs, October 13, 2026",
      description:
        "Ten questions about website calculators for Canadian mortgage brokers and realtors, each sent 15 times to the Perplexity Agent API and the OpenAI API with web search. One row per attempt, failed attempts included, with whether HomeCalc was named and whether homecalc.ca was cited.",
      url: `https://hamitahm.com${SLUG}#ai-answer-benchmark`,
      creator: { "@id": "https://hamitahm.com/#hami-tahm" },
      license: RESEARCH.licenseUrl,
      isAccessibleForFree: true,
      temporalCoverage: "2026-10-13",
      spatialCoverage: "Canada",
      variableMeasured: ["Brand named in answer", "Brand domain cited", "Cited domains"],
      distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `https://hamitahm.com${AB.csv}` }],
    },
  ],
};

export default function ResearchPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className={`wrap ${styles.intro}`}>
        <div style={eyebrow}><span style={eyebrowLine} />Hami Tahm · Toronto</div>
        <h1>AI Visibility <em>Research Hub</em></h1>
        <p>I study which sources AI systems cite and which businesses they recommend.
          I’m <Link href="/hami-tahm/">Hami Tahm</Link>, an independent AI visibility consultant
          and researcher serving Canada and the United States.</p>
        <div className={styles.links}>
          <a href="#studies" className="btn btn-primary">Browse the studies ↓</a>
          <Link className="btn btn-ghost" href={RESEARCH.methodologyPath}>How I measure visibility</Link>
        </div>
      </header>

      <section id="studies" aria-labelledby="index-title" className={`wrap ${styles.index}`}>
        <h2 id="index-title">Original studies <span>2026</span></h2>
        <p>Each study has its own sample and method. I own HomeCalc and HamiTahm.com
          and co-founded Houmse. A citation does not establish a recommendation or a booking.</p>
        <ol>
          {studies.map((study) => (
            <li key={study.href}>
              <div className={styles.label}>{study.date}<span>{study.method}</span></div>
              <div>
                <h3><Link href={study.href}>{study.title} <span aria-hidden="true">→</span></Link></h3>
                <p>{study.finding}</p>
                {study.csv && <a className={styles.csv} href={study.csv} download
                  aria-label={`Download CSV for ${study.title}`}>
                  {study.csv === RESEARCH.csvPath ? "Sample CSV" : "Download CSV"} ↓
                </a>}
              </div>
            </li>
          ))}
        </ol>
        <aside className={styles.press}>
          <h2>For journalists and researchers</h2>
          <p>Link to the individual study and include its date, sample size and source.
            The two-site dataset has a <a href="#dataset-record">permanent identifier and licence</a>.
            For a chart, interview or correction, email <a href={`mailto:${RESEARCH.contactEmail}`}>{RESEARCH.contactEmail}</a>.</p>
          <Link href="/media-kit/">Media kit →</Link>
        </aside>
      </section>

      <section aria-labelledby="bot-log-study" style={{ padding: "32px 0" }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div style={eyebrow}><span style={eyebrowLine} />Toronto · December 28, 2026</div>
          <h2 id="bot-log-study" style={{ ...h2Style, scrollMarginTop: 110 }}>Which pages did AI bots visit, and which did Copilot cite?</h2>
          <p style={pStyle}>I compared 17,574 AI bot requests on my site with citations reported by Microsoft Clarity. The eight most requested pages received no recorded citations from Copilot and its partners. All 726 recorded citations in the November 9 to December 28 window went to one essay. The newest days may be incomplete.</p>
          <p style={pStyle}>This compares all AI bot operators with one citation network on a single site. It cannot establish what caused a citation.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
            <Link href="/blog/ai-bot-activity-vs-citations/" style={linkStyle}>Study and methods →</Link>
            <a download href="/research/bot-citations-pages-2026-12-28.csv" style={linkStyle}>Page data (CSV)</a>
            <a download href="/research/bot-citations-weeks-2026-12-28.csv" style={linkStyle}>Weekly data (CSV)</a>
          </div>
          <figure style={{ marginTop: 26 }}>
            <ZoomableImage
              src={BOT_CHART.png}
              alt={BOT_CHART.alt}
              width={2400}
              height={1350}
              style={{ width: "100%", height: "auto", border: "1px solid var(--line)", borderRadius: 10 }}
            />
            <figcaption style={{ marginTop: 12, fontSize: 15, color: "var(--muted)", lineHeight: 1.6 }}>
              Free to republish with credit. Suggested source line: {BOT_CHART.credit}
              <span style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 8 }}>
                <a download href={BOT_CHART.png} style={linkStyle}>Download chart (PNG)</a>
                <a download href={BOT_CHART.svg} style={linkStyle}>Download chart (SVG)</a>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby={decemberId} style={{ padding: "32px 0 56px" }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div style={eyebrow}><span style={eyebrowLine} />Canada · December 18, 2026</div>
          <h2 id={decemberId} style={{ ...h2Style, scrollMarginTop: 110 }}>{decemberTitle}</h2>
          <p style={pStyle}>
            I asked ten questions that a Canadian mortgage broker or real estate agent
            might ask when choosing tools for a website. Google showed an AI Overview
            for all ten. Eight linked to Canadian Mortgage App. ChatGPT linked to
            that site in five answers. I own HomeCalc.ca, which received links in
            three ChatGPT answers, all on broker questions. Google’s overviews gave
            HomeCalc no links in this run.
          </p>
          <div style={{ overflowX: "auto", margin: "24px 0" }}>
            <table style={{ width: "100%", textAlign: "left", borderCollapse: "collapse", fontSize: 15, lineHeight: 1.55 }}>
              <caption style={{ textAlign: "left", marginBottom: 12, color: "var(--muted)" }}>
                Answers containing a link to each domain, out of five per group
              </caption>
              <thead><tr>
                {["Question group", "HomeCalc.ca", "Canadian Mortgage App"].map(label =>
                  <th key={label} scope="col" style={{ padding: "10px 8px" }}>{label}</th>)}
              </tr></thead>
              <tbody>
                {[
                  ["Brokers · ChatGPT", "3/5", "4/5"],
                  ["Brokers · Google AI Overviews", "0/5", "5/5"],
                  ["Real estate agents · ChatGPT", "0/5", "1/5"],
                  ["Real estate agents · Google AI Overviews", "0/5", "3/5"],
                ].map(([label, homecalc, other]) => (
                  <tr key={label} style={{ borderTop: "1px solid var(--line)" }}>
                    <th scope="row" style={{ padding: "12px 8px", fontWeight: 500 }}>{label}</th>
                    <td style={{ padding: 8 }}>{homecalc}</td><td style={{ padding: 8 }}>{other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 style={{ fontSize: 23, lineHeight: 1.3 }}>Would a broker see the brand name?</h3>
          <p style={pStyle}>
            Only two ChatGPT answers named HomeCalc in the text. Both questions
            asked about branding a calculator. On the third, “{AB.prompts[3].text}”,
            ChatGPT linked to the HomeCalc page for realtor websites through a
            source card. A reader could follow that link, but the advice itself
            didn’t name HomeCalc. For a broker evaluating a vendor, those are two
            different kinds of exposure.
          </p>
          <p style={pStyle}>
            I ran the same ten English prompts once each in fresh ChatGPT Instant
            temporary chats with automatic search and once in personalized Google
            Search from Toronto. I counted a domain once per answer if a visible
            link or source card led to it. I excluded regular Google results and
            counted brand names only in the answer text. The two domains were
            selected for comparison after review. The file includes example links
            and my observations. It contains no full transcripts.
          </p>
          <p style={pStyle}>
            This is a single-day sample. It cannot establish market share, traffic
            or a change since the <a href="#ai-answer-benchmark" style={linkStyle}>October API study</a>,
            which used different systems and repeated each question. See how I
            apply the same distinction in a <Link href="/ai-visibility/ai-visibility-for-mortgage-brokers/" style={linkStyle}>brokerage audit</Link>.
          </p>
          <a href={decemberCsv} download className="btn btn-ghost" style={{ marginTop: 20 }}>
            Download all 20 observations (CSV) <span className="arr">&darr;</span>
          </a>
        </div>
      </section>

      {/* 01. The headline numbers */}
      <section id="citation-study" style={{ padding: "40px 0", scrollMarginTop: 100 }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <RevealSection>
            <SectionLabel number="01" text="Two sites · April 25 to July 25, 2026" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <h2 style={h2Style}>Same owner, same window, opposite outcomes.</h2>
            <p style={pStyle}>
              I recorded {STUDY.totalCitations} citations across my two sites in Bing Webmaster
              Tools over the same three months. <Link href={RESEARCH.writeUpPath} style={linkStyle}>Read the full study →</Link>
            </p>
          </RevealSection>

          <div style={{ display: "grid", gap: 16, marginTop: 26 }}>
            {[SITES.homecalc, SITES.hamitahm].map((s, i) => (
              <RevealSection key={s.name} delay={0.04 * i}>
                <div style={card}>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "baseline" }}>
                    <span style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)" }}>
                      {s.name}
                    </span>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 12.5, color: "var(--accent)" }}>
                      {s.citations} citations &middot; {s.pagesCited} pages
                    </span>
                  </div>
                  <p style={{ fontSize: 14.5, color: "var(--muted)", lineHeight: 1.6, marginTop: 8 }}>
                    {s.what} {s.ageAtStart.charAt(0).toUpperCase() + s.ageAtStart.slice(1)} at
                    the start of the window. Curve: {s.curve}.
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>

          <RevealSection delay={0.12}>
            <p style={pStyle}>
              HomeCalc earned about twice as many citations as HamiTahm.com and
              grew across the window, with citations across{" "}
              {SITES.homecalc.pagesCited} pages. HamiTahm.com stayed flat, with
              most of its citations going to a single page.{" "}
              <b style={bStyle}>
                A citation total, on its own, tells you almost nothing.
              </b>
            </p>
          </RevealSection>
        </div>
      </section>

      {/* 02. AI answer benchmark (added 2026-12-12): findings in open HTML so they can be quoted */}
      <section id="ai-answer-benchmark" style={{ padding: "40px 0", scrollMarginTop: 90 }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <RevealSection>
            <SectionLabel number="02" text="Second dataset: AI answer benchmark, October 13, 2026" />
          </RevealSection>
          <RevealSection delay={0.06}>
            <h2 style={h2Style}>Cited is not named, and two AI engines disagree completely.</h2>
            <p style={pStyle}>
              Ten questions a Canadian mortgage broker or realtor would ask about website calculators,
              each sent {AB.prompts[0].perplexity.valid} times to two AI APIs on one day, about my own
              product, HomeCalc.ca. Perplexity cited homecalc.ca in{" "}
              <b style={bStyle}>{AB.engines.perplexity.cited} of {AB.engines.perplexity.valid}</b> answers
              but named HomeCalc in only{" "}
              <b style={bStyle}>{AB.engines.perplexity.named}</b>. The OpenAI API, with web search, did
              neither: <b style={bStyle}>{AB.engines.openai.cited} of {AB.engines.openai.valid}</b>.
            </p>
          </RevealSection>

          <RevealSection delay={0.08}>
            <div style={{ overflowX: "auto", marginTop: 22 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14.5 }}>
                <caption style={capTop}>Results by engine</caption>
                <thead>
                  <tr>
                    {["Engine", "Attempts", "Valid answers", "Attempt errors", "Named HomeCalc", "Cited homecalc.ca"].map((h) => (
                      <th key={h} style={th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {([
                    ["Perplexity Agent API", AB.engines.perplexity],
                    ["OpenAI API, web search", AB.engines.openai],
                  ] as const).map(([name, e]) => (
                    <tr key={name}>
                      <td style={td}>{name}</td>
                      <td style={tdNum}>{e.attempts}</td>
                      <td style={tdNum}>{e.valid}</td>
                      <td style={tdNum}>{e.errors}</td>
                      <td style={tdNum}>{e.named} of {e.valid}</td>
                      <td style={tdNum}>{e.cited} of {e.valid}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={recorded}>{RECORDED}</p>
          </RevealSection>

          <RevealSection delay={0.06}>
            <h3 style={h3Style}>The exact questions</h3>
            <div style={{ overflowX: "auto", marginTop: 10 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <caption style={capTop}>Named / cited, out of {AB.prompts[0].perplexity.valid} valid answers per engine</caption>
                <thead>
                  <tr>
                    {["#", "Question, verbatim", "Perplexity named", "Perplexity cited", "OpenAI named", "OpenAI cited"].map((h) => (
                      <th key={h} style={th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {AB.prompts.map((p) => (
                    <tr key={p.id}>
                      <td style={tdNum}>{p.id}</td>
                      <td style={{ ...td, color: "var(--ink)" }}>{p.text}</td>
                      <td style={tdNum}>{p.perplexity.named}</td>
                      <td style={tdNum}>{p.perplexity.cited}</td>
                      <td style={tdNum}>{p.openai.named}</td>
                      <td style={tdNum}>{p.openai.cited}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={recorded}>{RECORDED}</p>
          </RevealSection>

          <RevealSection delay={0.06}>
            <h3 style={h3Style}>Where the engines disagree</h3>
            <div style={{ overflowX: "auto", marginTop: 10 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <caption style={capTop}>Most-cited domains, number of valid answers citing each (out of {AB.engines.perplexity.valid} per engine)</caption>
                <thead>
                  <tr>
                    {["Rank", "Perplexity Agent API", "OpenAI API, web search"].map((h) => (
                      <th key={h} style={th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {AB.topDomains.perplexity.map((d, i) => (
                    <tr key={d.domain}>
                      <td style={tdNum}>{i + 1}</td>
                      <td style={td}>{d.domain} ({d.answers})</td>
                      <td style={td}>{AB.topDomains.openai[i].domain} ({AB.topDomains.openai[i].answers})</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={recorded}>{RECORDED}</p>
            <p style={pStyle}>
              homecalc.ca URLs the answers cited most:{" "}
              {AB.topUrls.map((u, i) => (
                <span key={u.path}>
                  {i > 0 && ", "}
                  <span style={{ fontFamily: "var(--mono)", fontSize: 13 }}>{u.path}</span> ({u.answers})
                </span>
              ))}
              , and {AB.urlsAt15} more at 15 answers each. Every run, with its cited URLs, is in the{" "}
              <a href={AB.csv} download style={linkStyle}>CSV ({AB.totals.attempts} rows, failed attempts included)</a>.
            </p>
          </RevealSection>

          <RevealSection delay={0.06}>
            <div style={{ ...card, borderLeftColor: "var(--accent)", marginTop: 26 }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)" }}>
                What this changes for a mortgage broker&rsquo;s website
              </span>
              <p style={{ fontSize: 14.5, color: "var(--muted)", lineHeight: 1.65, marginTop: 8 }}>
                Question {AB.example.promptId} (&ldquo;{AB.prompts[AB.example.promptId - 1].text}&rdquo;) shows the
                pattern. Perplexity used two homecalc.ca pages as sources in {AB.example.cited} of {AB.example.runs} answers and
                named the brand in {AB.example.named}. A broker who sees that on their own site should not write another
                article: they should put their name inside the passage the engine already lifts, then re-run the same
                questions to check. And because the OpenAI API cited a different set of sites entirely, a result from one
                engine cannot be used to plan for the other.
              </p>
              <div style={{ marginTop: 14, display: "flex", gap: 14, flexWrap: "wrap" }}>
                <Link {...cta("research", "agencies", "benchmark")} href="/for-agencies/" className="btn btn-primary">
                  Run this benchmark for one client <span className="arr">&rarr;</span>
                </Link>
                <Link {...cta("research", "methodology", "benchmark")} href={RESEARCH.methodologyPath} className="btn btn-ghost">
                  How the checks are run
                </Link>
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={0.06}>
            <p style={{ ...pStyle, fontSize: 14 }}>
              Limits: one day, ten questions, two APIs. API answers are not the same as the consumer ChatGPT
              or Perplexity apps. OpenAI requests carried an approximate Toronto location; the Perplexity Agent API
              accepted none. {AB.totals.errors} OpenAI attempts failed (rate limit) and were retried; they are kept in
              the CSV and excluded from every rate. HomeCalc.ca is my own product.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* 03. Files */}
      <section id="dataset-record" style={{ padding: "40px 0", scrollMarginTop: 100 }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <RevealSection>
            <SectionLabel number="03" text="Two-site citation study · Files and licence" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <div style={{ overflowX: "auto", marginTop: 8 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14.5 }}>
                <thead>
                  <tr>
                    {["File", "What it holds"].map((h) => (
                      <th key={h} style={th}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {RESEARCH_FILES.map((f) => (
                    <tr key={f.name}>
                      <td style={{ ...td, fontFamily: "var(--mono)", fontSize: 12.5, color: "var(--ink)", whiteSpace: "nowrap" }}>
                        {f.name}
                      </td>
                      <td style={td}>{f.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </RevealSection>

          <RevealSection delay={0.1}>
            <p style={pStyle}>
              <a href={RESEARCH.csvPath} download style={linkStyle}>Download the sample CSV</a>.
              For the full page export or the original console screenshots, email{" "}
              <a href={`mailto:${RESEARCH.contactEmail}`} style={linkStyle}>
                {RESEARCH.contactEmail}
              </a>.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* 03. How to cite (only when a real identifier exists) */}
      {isPublished && (
        <section style={{ padding: "40px 0" }}>
          <div className="wrap" style={{ maxWidth: 820 }}>
            <RevealSection>
              <SectionLabel number="04" text="How to cite" />
            </RevealSection>
            <RevealSection delay={0.06}>
              <div style={{ ...card, borderLeftColor: "var(--accent)" }}>
                <p style={{ fontSize: 15, color: "var(--ink)", lineHeight: 1.7, margin: 0 }}>
                  Tahm, H. (2026). <i>{RESEARCH.title}</i> [Data set]. Zenodo.{" "}
                  <a href={`https://doi.org/${RESEARCH.doi}`} style={{ ...linkStyle, overflowWrap: "anywhere" }}>
                    https://doi.org/{RESEARCH.doi}
                  </a>
                </p>
              </div>
              <p style={pStyle}>
                Archived copy:{" "}
                <a href={RESEARCH.zenodoUrl!} style={linkStyle}>
                  Zenodo record
                </a>
                {RESEARCH.githubUrl && (
                  <>
                    {" "}
                    &middot; mirror:{" "}
                    <a href={RESEARCH.githubUrl} style={linkStyle}>
                      GitHub
                    </a>
                  </>
                )}
                {" "}&middot; dataset on{" "}
                <a href={RESEARCH.kaggleUrl} style={linkStyle}>
                  Kaggle
                </a>
                .
              </p>
            </RevealSection>
          </div>
        </section>
      )}

      {/* ── Provenance ── */}
      <section style={{ padding: "40px 0" }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <RevealSection>
            <SectionLabel number={isPublished ? "05" : "04"} text="Where the numbers come from" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <h2 style={h2Style}>Every figure was read off a console screen.</h2>
            <p style={pStyle}>
              Source: {STUDY.source}. Window: {STUDY.windowStart} &ndash;{" "}
              {STUDY.windowEnd}. Pulled: {STUDY.pulledOn}. Click and position data
              comes from Google Search Console over the same window. Nothing here is
              modelled, projected, or rounded upward.
            </p>
            <p style={pStyle}>
              Where the console displayed its own rounded figure (&ldquo;1.7K&rdquo;
              rather than an exact integer), the dataset publishes that same
              rounded string, so it never implies more precision than the source
              gave. The full measurement method, including how prompts and conditions
              are recorded for the non-Copilot engines, is on the{" "}
              <Link href={RESEARCH.methodologyPath} style={linkStyle}>
                methodology page
              </Link>
              .
            </p>
          </RevealSection>
        </div>
      </section>

      {/* ── Limitations ── */}
      <section style={{ padding: "40px 0" }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <RevealSection>
            <SectionLabel number={isPublished ? "06" : "05"} text="What this does not prove" />
          </RevealSection>

          <RevealSection delay={0.06}>
            <h2 style={h2Style}>Stated up front, not buried in a footnote.</h2>
          </RevealSection>

          <div style={{ display: "grid", gap: 16, marginTop: 26 }}>
            {RESEARCH_LIMITS.map((l, i) => (
              <RevealSection key={l.head} delay={0.03 * i}>
                <div style={card}>
                  <span style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)" }}>
                    {l.head}
                  </span>
                  <p style={{ fontSize: 14.5, color: "var(--muted)", lineHeight: 1.6, marginTop: 8 }}>
                    {l.body}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Re-use ── */}
      <section style={{ padding: "40px 0 20px" }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <RevealSection>
            <div
              style={{
                border: "1px solid var(--line)",
                borderLeft: "2px solid var(--accent)",
                background: "var(--accent-soft)",
                borderRadius: 4,
                padding: "22px 24px",
                fontSize: 15.5,
                lineHeight: 1.65,
              }}
            >
              <p style={{ marginTop: 0, marginBottom: 10 }}>
                The two-site citation dataset is available under{" "}
                <a href={RESEARCH.licenseUrl} style={linkStyle}>
                  {RESEARCH.license}
                </a>. Please credit the source and describe any changes.
              </p>
              <p style={{ margin: 0, color: "var(--muted)" }}>
                Credit &ldquo;Hami Tahm&rdquo; and link back to this page so readers can
                check the source themselves.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "40px 0 80px" }}>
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
                Want this run on your own site?
              </h2>
              <p
                style={{
                  marginTop: 16,
                  fontSize: 16,
                  color: "var(--muted)",
                  maxWidth: "52ch",
                  marginLeft: "auto",
                  marginRight: "auto",
                  lineHeight: 1.6,
                  position: "relative",
                }}
              >
                The same measurement, on your queries and your competitors,
                dated, attributed, and honest about what it can&rsquo;t tell you.
              </p>
              <div
                style={{
                  marginTop: 30,
                  display: "flex",
                  gap: 14,
                  justifyContent: "center",
                  flexWrap: "wrap",
                  position: "relative",
                }}
              >
                <Link href="/ai-visibility/ai-visibility-checker/" className="btn btn-primary">
                  Run the free check <span className="arr">&rarr;</span>
                </Link>
                <Link href={RESEARCH.caseStudyPath} className="btn btn-ghost">
                  Read the case study
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}

/* ── shared bits ─────────────────────────────────────────────────────── */

const RECORDED = `Recorded by Hami Tahm · October 13, 2026, 15:07 to 18:58 UTC · ${AB.totals.planned} planned checks (10 questions × 2 engines × 15 runs), ${AB.totals.attempts} attempts, ${AB.totals.valid} valid answers · named = "HomeCalc" in the answer text; cited = a homecalc.ca source URL · hamitahm.com/research/`;
const capTop: React.CSSProperties = { captionSide: "top", textAlign: "left", fontFamily: "var(--mono)", fontSize: 12, color: "var(--faint)", paddingBottom: 8 };
const recorded: React.CSSProperties = { fontFamily: "var(--mono)", fontSize: 11.5, color: "var(--faint)", lineHeight: 1.6, marginTop: 8 };
const h3Style: React.CSSProperties = { fontFamily: "var(--serif)", fontWeight: 500, fontSize: 22, color: "var(--ink)", marginTop: 34 };

const h2Style: React.CSSProperties = {
  fontFamily: "var(--serif)",
  fontWeight: 500,
  fontSize: "clamp(24px, 3.4vw, 34px)",
  lineHeight: 1.14,
  letterSpacing: "-.015em",
};
const pStyle: React.CSSProperties = {
  marginTop: 18,
  fontSize: "clamp(16px, 1.9vw, 18px)",
  color: "var(--muted)",
  lineHeight: 1.7,
};
const bStyle: React.CSSProperties = { color: "var(--ink)", fontWeight: 500 };
const linkStyle: React.CSSProperties = { color: "var(--accent)", fontWeight: 500 };

const card: React.CSSProperties = {
  border: "1px solid var(--line)",
  borderLeft: "2px solid var(--accent)",
  borderRadius: 6,
  padding: "18px 22px",
  background: "var(--panel)",
};

const th: React.CSSProperties = {
  textAlign: "left",
  padding: "10px 12px 10px 0",
  borderBottom: "1px solid var(--line-strong)",
  fontFamily: "var(--mono)",
  fontSize: 11,
  letterSpacing: ".06em",
  textTransform: "uppercase",
  color: "var(--faint)",
  fontWeight: 400,
};
const td: React.CSSProperties = {
  padding: "12px 12px 12px 0",
  borderBottom: "1px solid var(--line)",
  color: "var(--muted)",
  verticalAlign: "top",
};
const tdNum: React.CSSProperties = { ...td, fontFamily: "var(--mono)", fontSize: 13, whiteSpace: "nowrap" };

const eyebrow: React.CSSProperties = {
  fontFamily: "var(--mono)",
  fontSize: "12.5px",
  letterSpacing: ".18em",
  color: "var(--accent)",
  textTransform: "uppercase",
  display: "flex",
  alignItems: "center",
  gap: 12,
};
const eyebrowLine: React.CSSProperties = {
  width: 34,
  height: 1,
  background: "var(--accent)",
  display: "inline-block",
};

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
      {number}. {text}
      <span style={{ flex: 1, height: 1, background: "var(--line)" }} />
    </div>
  );
}
