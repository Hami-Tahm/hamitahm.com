import type { Metadata } from "next";
import Link from "next/link";
import { cta } from "@/lib/cta";
import { AUDIT_PLATFORMS, BOOKING_URL, OFFERS } from "@/lib/offers";
import styles from "./us.module.css";

const title = "AI Visibility Consultant for US Businesses and Agencies";
const description = "Hami Tahm runs GEO and AEO audits for US businesses and agencies. See who AI recommends, which pages it cites and what your team can change first.";
const url = "https://hamitahm.com/ai-visibility/ai-visibility-consultant-us/";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
};

const questions = [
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
    a: "We agree on the questions, competitors and fee on a free discovery call. The standard audit usually takes seven business days, and we agree the delivery date before work begins. You can start with a single audit and decide later whether you want a detailed roadmap or ongoing monitoring.",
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
          <p>I’m <Link href="/hami-tahm/">Hami Tahm</Link>, an independent consultant based in Toronto. I work remotely with teams across the United States. I test the questions buyers ask, trace recommendations back to their sources and show your team what to fix first.</p>
          <div className={styles.actions}>
            <a {...cta("us", "contact", "hero")} href={BOOKING_URL} className="btn btn-primary">Book a free call →</a>
            <Link {...cta("us", "sample-report", "hero")} href="/ai-visibility/sample-report/" className="btn btn-ghost">Read a sample audit</Link>
          </div>
        </div>
        <aside className={styles.example}>
          <span>Example · Home services</span>
          <blockquote>“Who repairs heat pumps in Austin on a Sunday?”</blockquote>
          <p>A buyer needs a company that covers their ZIP code and takes weekend calls. An AI answer might cite your repair guide while recommending a competitor for the job.</p>
          <p><strong>First check</strong> — Can a visitor confirm coverage, Sunday hours and the next available appointment on the page the answer links to?</p>
          <small>This example illustrates the audit process.</small>
        </aside>
      </header>
      <section>
        <h2>What goes into a US GEO and AEO audit?</h2>
        <p>We start with buyer questions from your sales calls. For a local provider, I separate service areas. For a national software company, I compare use cases, integrations and the alternatives buyers ask about.</p>
        <ol className={styles.steps}>
          <li><h3>01 · Test the questions</h3><p>I record the date, market and answers across {AUDIT_PLATFORMS.join(", ")}. If Google shows no AI Overview, I record that separately.</p></li>
          <li><h3>02 · Follow the links</h3><p>I separate a brand mention, a link to your domain and an actual recommendation. You can see which competitors appear and open the sources for yourself.</p></li>
          <li><h3>03 · Pick the first fix</h3><p>The <Link {...cta("us", "audit", "steps")} href={OFFERS.audit.href}>audit</Link> ranks the opportunities. An optional <Link href={OFFERS.actionPlan.href}>action plan</Link> maps them to specific pages and tasks for your team to implement.</p></li>
        </ol>
      </section>
      <section>
        <h2>What the numbers can tell you</h2>
        <p>For one home services client, Google Search Console recorded <strong>156,000 impressions</strong> in Google’s AI features from August 15 to November 14, 2026. That measures exposure. To judge whether the work brought in business, I’d also check calls, forms and booked jobs.</p>
        <p><Link href="/case-studies/home-services-google-ai-features/">See the anonymized case study and its limits →</Link></p>
      </section>
      <section id="faq">
        <h2>Before we start</h2>
        {questions.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        <p><Link {...cta("us", "agencies", "faq")} href="/for-agencies/">Explore the white-label pilot</Link> or <Link {...cta("us", "checker", "faq")} href={OFFERS.checker.href}>request a free check for your US market</Link>.</p>
      </section>
      <section>
        <h2>Bring one question from a recent sales call.</h2>
        <p>Tell me what you sell, where you sell it and who else the buyer considered. We’ll use that question to decide what’s worth testing.</p>
        <a {...cta("us", "contact", "final")} href={BOOKING_URL} className="btn btn-primary">Talk with Hami →</a>
      </section>
    </article>
  );
}
