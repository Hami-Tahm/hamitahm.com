import type { Metadata } from "next";
import Link from "next/link";
import { API_BENCHMARK } from "@/lib/ai-answer-benchmark-2026-10";
import { cta } from "@/lib/cta";
import styles from "@/app/ai-visibility/ai-visibility-consultant-us/us.module.css";

const title = "How to evaluate a white-label AI visibility report";
const description = "Compare a dashboard, a report export and a managed GEO audit. Test a real sample with six checks before you put your agency’s name on it.";
const url = "https://hamitahm.com/for-agencies/white-label-report-checklist/";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { type: "article", title, description, url },
};
const finding = API_BENCHMARK.prompts.find(p => p.id === API_BENCHMARK.example.promptId)!;
const checks = [
  ["01   Reproduce a question", "Can your analyst find the exact wording, date, market, platform and test method? A country in a prompt and a device in that country are different settings."],
  ["02   Rebuild the count", "Pick one percentage and ask for its numerator and denominator. A failed request should appear in the coverage notes. Counting it as a missing brand changes the result."],
  ["03   Inspect the source", "Open a cited URL. Highlight the passage that supports the claim. If the answer only links to a generic guide, keep that separate from an endorsement."],
  ["04   Check the advice", "Ask which page the team would change first, what fact is missing and who can verify it. Keep the proposed change distinct from anything the test actually measured."],
  ["05   Agree on the retest", "Keep the question and market fixed. Decide who will repeat the check, when it will run and whether it costs extra. Record model changes alongside the result."],
  ["06   Review the handoff", "Open the client copy, including its footer, file properties and links. Confirm whose branding appears, who may contact the client and which evidence stays in the analyst’s working file."],
];

export default function WhiteLabelChecklist() {
  return (
    <article className={`wrap ${styles.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context": "https://schema.org", "@type":"Article", headline:title, description, url,
        datePublished: "2026-12-29", dateModified: "2026-12-29",
        author: { "@id":"https://hamitahm.com/#hami-tahm" },
        mainEntityOfPage: url,
      })}} />
      <nav aria-label="Breadcrumb"><Link href="/for-agencies/">For agencies</Link> / Report checklist</nav>
      <header className={styles.hero}>
        <div>
          <h1>{title}</h1>
          <small>By <Link href="/hami-tahm/">Hami Tahm</Link> · <time dateTime="2026-12-29">December 29, 2026</time></small>
          <p>Before you put your logo on an AI search audit, pick one finding and try to explain it to a client. Can you show what the buyer asked, where the number came from and what your team would do next?</p>
          <div className={styles.actions}>
            <a className="btn btn-primary" href="#checks">Use the six checks ↓</a>
            <a className="btn btn-ghost" href="/samples/white-label-review.csv" download>Download the worksheet</a>
          </div>
        </div>
        <aside className={styles.example}>
          <span>One question · October 13, 2026</span>
          <blockquote>Two links in each answer. How many answers cited the site?</blockquote>
          <p>The Perplexity Agent API cited HomeCalc, a site I own, in {finding.perplexity.cited} of {finding.perplexity.valid} answers. Each answer linked to two HomeCalc pages. Counting every link would double the number of answers.</p>
          <a {...cta("agency-guide","sample-report","hero")} href="/samples/white-label-ai-visibility-summary.pdf">Inspect the one-page sample (PDF) →</a>
        </aside>
      </header>
      <section>
        <h2>Do you need a dashboard, a branded report or an audit?</h2>
        <ol className={styles.steps}>
          <li><h3>A dashboard</h3><p>Choose this if your analyst owns recurring monitoring. Check who manages prompts, client access and the explanation when a score drops.</p></li>
          <li><h3>A branded export</h3><p>Useful when the analysis is already yours. Ask for the actual file and test the links outside your agency account before the client meeting.</p></li>
          <li><h3>A managed audit</h3><p>Useful for a single client when you need someone to run the checks, inspect sources and prioritize fixes. Agree on who presents and who implements.</p></li>
        </ol>
      </section>
      <section id="checks">
        <h2>Six checks before client delivery</h2>
        <p>Give each reviewer the same sample. Mark each check as verified, missing or unclear and record a link or page number. Resolve any unsupported client claim before delivery.</p>
        <dl className={styles.trail}>{checks.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
      </section>
      <section>
        <h2>How I would explain one real finding</h2>
        <p>“{finding.text}”</p>
        <p>I tested this on HomeCalc, a Canadian site I own. In the Perplexity Agent API, {finding.perplexity.cited} of {finding.perplexity.valid} valid answers cited the site and {finding.perplexity.named} named it. The OpenAI API with web search cited it in {finding.openai.cited} of {finding.openai.valid} answers. These are API tests on one date. I did not score recommendations.</p>
        <p>The two pages were <a href={API_BENCHMARK.example.urls[0][0]}>the broker lead guide</a> and <a href={API_BENCHMARK.example.urls[1][0]}>the calculator product page</a>. I’d ask the writer to add a concrete broker example naming the calculator in the relevant passage, then rerun the same question and count mentions alongside citations.</p>
        <p><a href={API_BENCHMARK.csv}>Download the original test data</a> · <Link href="/research/#ai-answer-benchmark">Read the method and limitations</Link></p>
      </section>
      <section>
        <h2>Start with one client</h2>
        <p>For a side-by-side look at public samples, see <Link href="/blog/ai-visibility-consultant-vs-agency-vs-tool/#compare-audits">how to compare audit services</Link>.</p>
        <p>I’m Hami Tahm, an independent consultant based in Toronto. For US and Canadian agencies I offer a managed audit under your brand. You own the relationship, billing and implementation. We agree on scope, timing and price on a free call. There is no subscription required to start.</p>
        <Link {...cta("agency-guide","agencies","final")} className="btn btn-primary" href="/for-agencies/">See the white-label pilot →</Link>
      </section>
    </article>
  );
}
