import type { Metadata } from "next";
import Link from "next/link";
import { cta } from "@/lib/cta";
import { BOOKING_URL } from "@/lib/offers";
import styles from "../ai-visibility-consultant-us/us.module.css";

const url = "https://hamitahm.com/ai-visibility/ai-visibility-for-local-services/";
const title = "AI visibility audits for local service businesses";
const description = "Compare where AI cites your service business across neighbourhoods. See 12 Toronto cleaning questions, the sources and a practical way to test one change.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "website" },
};

const results = [
  ["Toronto", "Yes", "Yes", "Yes"],
  ["Etobicoke", "Yes", "Yes", "No"],
  ["North York", "No", "Yes", "No"],
  ["Scarborough", "Yes", "No", "No"],
];

export default function LocalServices() {
  return (
    <article className={`wrap ${styles.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context":"https://schema.org", "@type":"Service", url, name:title, description,
        provider: { "@id":"https://hamitahm.com/#hami-tahm" },
        areaServed: ["Canada","United States"].map(name => ({ "@type":"Country", name })),
      }) }} />
      <nav aria-label="Breadcrumb"><Link href="/ai-visibility/">AI Visibility</Link> / Local services</nav>
      <header className={styles.hero}>
        <div>
          <h1>{title}</h1>
          <p>Where can a customer find your business when they ask for a specific service? I compare the areas your crews cover, inspect the sources behind each answer and check whether the booking link leads to the service the buyer asked for.</p>
          <div className={styles.actions}>
            <a {...cta("local-services","contact","hero")} className="btn btn-primary" href={BOOKING_URL}>Book a free call →</a>
            <a className="btn btn-ghost" href="#test">See all 12 results ↓</a>
          </div>
        </div>
        <aside className={styles.example}>
          <span>Toronto · December 29, 2026</span>
          <blockquote>“Who can I book online for a move-out clean in Etobicoke, Ontario, with the price shown before I book?”</blockquote>
          <p>The simulated answer cited Houmse when the question named Toronto. It did not cite the site for Etobicoke, North York or Scarborough.</p>
          <small>I co-founded <a href="https://houmse.com/">Houmse</a>. This is a test on my own business.</small>
        </aside>
      </header>
      <section id="test">
        <h2>Three cleaning questions across four areas</h2>
        <p>In Microsoft Clarity Topic Insights I tested three buying questions. Within each column I changed only the place name. Each cell represents one simulated answer. “Yes” means the answer cited houmse.com at least once.</p>
        <div role="region" aria-label="Citation results by service and area" tabIndex={0} style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", minWidth: 530, textAlign: "left", borderCollapse: "collapse" }}>
            <caption style={{ textAlign: "left", paddingBlock: 14 }}>Houmse citations · 7 of 12 answers · December 29, 2026</caption>
            <thead><tr>{["Area named", "Same cleaner", "Flat-rate deep clean", "Move-out quote"].map(col => <th scope="col" key={col} style={{ padding: 12, background: "var(--panel)" }}>{col}</th>)}</tr></thead>
            <tbody>{results.map(([area,...cells]) => <tr key={area} style={{ borderBottom: "1px solid var(--line)" }}>
              <th scope="row" style={{ padding: 12 }}>{area}</th>{cells.map((value,index) => <td key={index} style={{ padding: 12, color: value === "Yes" ? "var(--accent-dark)" : "var(--muted)" }}>{value}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
        <p><a href="/research/houmse-service-areas-2026-12-29.csv" download>Download the exact questions and citation results (CSV)</a></p>
        <p>Three of the four answers about keeping the same cleaner cited Houmse. So did three deep-clean answers. Just one move-out answer cited the site. These are small samples. The places were words in a prompt. The test did not verify the searcher’s location, measure recommendations or track bookings.</p>
      </section>
      <section>
        <h2>Would I create three more location pages?</h2>
        <p>I’d first check where customers land. On the test date, the <a href="https://houmse.com/move-in-out/toronto">Toronto move-out page</a> offered a written estimate. The equivalent Etobicoke and Scarborough URLs redirected to the <a href="https://houmse.com/move-in-out">general move-out page</a>. Those redirects are worth checking, but they cannot explain the result by themselves.</p>
        <p>For example, the site earned citations for deep cleans in Etobicoke and North York even though neither had a dedicated deep-clean URL in the sitemap. Clarity reported the cited domain per question. I inspected the website separately and cannot tie a particular URL to each answer.</p>
        <p>My first experiment would be to make the move-out estimate easier to find from the <a href="https://houmse.com/standard-cleaning/etobicoke">Etobicoke service page</a>. Verify coverage with dispatch, link to the matching service and check that the form preserves the area. Repeat the same questions across several dates before and after the edit. Track confirmed bookings separately.</p>
      </section>
      <section>
        <h2>Bring two areas and one service</h2>
        <p>I’m <Link href="/hami-tahm/">Hami Tahm</Link>, an independent consultant serving Canada and the US. For a <Link href="/ai-visibility/ai-visibility-audit/">one-time audit</Link>, we choose areas you actually serve and questions you hear on calls. I deliver a written comparison, source links where available and a prioritized plan. Your team implements the changes.</p>
        <p>We confirm pricing on a free call and agree on timing before work begins. A standard audit usually takes seven business days.</p>
        <a {...cta("local-services","contact","final")} className="btn btn-primary" href={BOOKING_URL}>Discuss your service area →</a>
      </section>
    </article>
  );
}
