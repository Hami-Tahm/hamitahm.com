import type { Metadata } from "next";
import Link from "next/link";
import { cta } from "@/lib/cta";
import { AUDIT_PLATFORMS, BOOKING_URL, OFFERS } from "@/lib/offers";
import { API_BENCHMARK } from "@/lib/ai-answer-benchmark-2026-10";
import styles from "./us.module.css";

const title = "AI Visibility Consultant for US Businesses and Agencies";
const description = "Independent AI visibility and AEO consultant for US businesses and agencies. See who AI recommends, which pages it cites and what to fix first.";
const url = "https://hamitahm.com/ai-visibility/ai-visibility-consultant-us/";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
};

/** Real, published result on Hami's own site. The figures come from the dated benchmark file. */
const finding = API_BENCHMARK.prompts[API_BENCHMARK.example.promptId - 1];

/** Illustrative only. Never add an AI answer, a quote or a number here: this test was not run. */
const trail = [
  ["Buyer question", "“Who repairs heat pumps in Austin on a Sunday?”"],
  ["What I record", "Each platform’s answer, the date and location settings, which companies it names or recommends, and every page it cites."],
  ["Evidence to look for", "A page on your site that states Sunday hours, the ZIP codes you cover, heat pump repair as a service, and how to book. I also check whether your business listings say the same thing."],
  ["Possible fix", "If those facts are missing or conflict, put them in plain text on the heat pump repair page and correct the listings that disagree."],
  ["Who does it", "Your web team or agency edits the page. Whoever manages your listings updates them."],
  ["How we retest", "Ask the same question with the same settings on several days after the change. Count mentions, citations and recommendations separately, then compare them with the first test."],
] as const;

const questions = [
  {
    q: "What do I see about my competitors?",
    a: "We agree on up to three competitors before the audit. For each buyer question, the report shows whether an answer named them, recommended them or cited their site, and which other pages it used as sources.",
  },
  {
    q: "Can we start with one US city?",
    a: "Yes. Pick a service area where you take bookings and name the competitors you actually lose work to. I record the location in each question and the test settings so your team can distinguish a city named in a prompt from a search run in that city.",
  },
  {
    q: "Can my agency put its name on the report?",
    a: "Yes. We can start with one client, one domain and one market. I deliver a white-label report. Your agency handles the client relationship, implementation and billing.",
  },
  {
    q: "What does an audit cost and when will it be ready?",
    a: "We agree on the questions, competitors and fee on a free discovery call. The standard audit usually takes seven business days, and we agree the delivery date before work begins. The audit includes a prioritized action plan. A detailed page-by-page roadmap and ongoing monitoring are optional, and you can decide on them later.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service", "@id": url + "#service", name: title, url, description,
      provider: { "@id": "https://hamitahm.com/#hami-tahm" },
      areaServed: { "@type": "Country", name: "United States" },
      serviceType: ["AI visibility audit", "Generative engine optimization", "Answer engine optimization"],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AI Visibility", item: "https://hamitahm.com/ai-visibility/" },
        { "@type": "ListItem", position: 2, name: "United States", item: url },
      ],
    },
    {
      "@type": "FAQPage", "@id": url + "#faq",
      mainEntity: questions.map(({ q, a }) => ({
        "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function USConsulting() {
  return (
    <article className={`wrap ${styles.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb"><Link href="/ai-visibility/">AI Visibility</Link> / United States</nav>
      <header className={styles.hero}>
        <div>
          <h1>AI visibility consultant for <em>US businesses and agencies.</em></h1>
          <p>I’m <Link href="/hami-tahm/">Hami Tahm</Link>, an independent AI visibility and AEO consultant based in Toronto. I work remotely with teams in the United States. I test the questions your buyers ask, trace each recommendation back to its sources and show your team what to fix first.</p>
          <div className={styles.actions}>
            <a {...cta("us", "contact", "hero")} href={BOOKING_URL} className="btn btn-primary">Book a free call →</a>
            <Link {...cta("us", "sample-report", "hero")} href="/ai-visibility/sample-report/" className="btn btn-ghost">Read a sample audit</Link>
          </div>
          <p><strong>Chicago field test.</strong> When I repeated a piano tuning question, the linked domains changed in all six pairs. The first domain held its place in three. <Link href="/research/chicago-piano-tuning/">Compare the six pairs →</Link></p>
        </div>
        <aside className={styles.example}>
          <span>Illustrative · Home services</span>
          <blockquote>“Who repairs heat pumps in Austin on a Sunday?”</blockquote>
          <p>A buyer needs a company that covers their ZIP code and takes weekend calls. An AI answer might cite your repair guide while recommending a competitor for the job.</p>
          <p><strong>First check:</strong> can a visitor confirm coverage, Sunday hours and the next available appointment on the page the answer links to?</p>
          <small>Illustrative example, not a client or a test result. <a href="#worked-example">Follow it to a retest ↓</a></small>
        </aside>
      </header>
      <section>
        <h2>What goes into a US GEO and AEO audit?</h2>
        <p>We start with a buyer question from a sale you lost. For a local provider, bring the service area and the branch that should have received the call. For a <Link href="/ai-visibility/ai-visibility-for-saas-companies/#shortlist">software shortlist</Link>, bring the integration the buyer required.</p>
        <ol className={styles.steps}>
          <li><h3>01 · Test the questions</h3><p>I record the date, market and answers across {AUDIT_PLATFORMS.join(", ")}. If Google shows no AI Overview, I record that separately.</p></li>
          <li><h3>02 · Follow the links</h3><p>I separate a brand mention, a link to your domain and an actual recommendation. You see which of up to three competitors appear for each question, and you can open the pages the answer cited.</p></li>
          <li><h3>03 · Pick the first fix</h3><p>The <Link {...cta("us", "audit", "steps")} href={OFFERS.audit.href}>audit</Link> includes a prioritized action plan: what to change first, why, and how to retest it. Your team or your developer makes the changes. If they want page-by-page instructions, a <Link href={OFFERS.actionPlan.href}>detailed roadmap</Link> is optional.</p></li>
        </ol>
      </section>
      <section id="worked-example">
        <h2>From one buyer question to a retest</h2>
        <p>Here is how the Austin question would move through an audit. It is an illustration: I haven’t run this test, so there is no answer or result to quote.</p>
        <dl className={styles.trail}>
          {trail.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}
        </dl>
      </section>
      <section>
        <h2>A real finding, from Canada</h2>
        <p>On October 13, 2026, I asked two AI search APIs the same question, fifteen times each: “{finding.text}” The site I tested was HomeCalc.ca, a Canadian calculator site I own.</p>
        <p>Perplexity’s Agent API cited HomeCalc in <strong>{finding.perplexity.cited} of {finding.perplexity.valid} answers</strong> and named it in <strong>{finding.perplexity.named}</strong>. OpenAI’s API, asked the same question, did neither in {finding.openai.valid} answers. A citation count alone would have looked like a win.</p>
        <p>This was a Canadian question on one day, through two APIs. It shows what the evidence looks like. It doesn’t predict results in a US market.</p>
        <p><Link {...cta("us", "sample-report", "evidence")} href="/ai-visibility/sample-report/#finding">See the findings section of a full sample report →</Link> · <Link href="/research/#ai-answer-benchmark">Check all ten questions and the raw data</Link></p>
      </section>
      <section>
        <h2>What the numbers can tell you</h2>
        <p>For one home services client, Google Search Console recorded <strong>156,000 impressions</strong> in Google’s AI features from August 15 to November 14, 2026. That measures exposure. To judge whether the work brought in business, I’d also check calls, forms and booked jobs.</p>
        <p><Link href="/case-studies/home-services-google-ai-features/">See the anonymized case study and its limits →</Link></p>
      </section>
      <section>
        <h2>Is this AI SEO consulting?</h2>
        <p>It covers the same problem. Some teams call it AI SEO, others AEO or GEO. Search still matters here: Google says its AI features draw on pages from its Search index, so I check whether the pages you need can be found and cited.</p>
        <p>You can book a standalone audit for one US market. I walk your team through the findings and the written plan. You do not need a software subscription or an ongoing contract. I don’t sell link building, content production or a monthly SEO retainer. If you want one team to do the work as well, read <Link href="/blog/ai-visibility-consultant-vs-agency-vs-tool/#hire-an-agency">when to hire an AI SEO agency instead</Link>.</p>
      </section>
      <section id="faq">
        <h2>Before we start</h2>
        {questions.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        <p><Link {...cta("us", "agencies", "faq")} href="/for-agencies/">Explore the white-label pilot</Link>, <Link href="/for-agencies/white-label-report-checklist/">review a sample with your agency</Link> or <Link {...cta("us", "checker", "faq")} href={OFFERS.checker.href}>request a free check for your US market</Link>.</p>
      </section>
      <section>
        <h2>Bring one question from a recent sales call.</h2>
        <p>Tell me what you sell, where you sell it and who else the buyer considered. We’ll use that question to decide what’s worth testing.</p>
        <a {...cta("us", "contact", "final")} href={BOOKING_URL} className="btn btn-primary">Talk with Hami →</a>
      </section>
    </article>
  );
}
