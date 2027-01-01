import type { Metadata } from "next";
import Link from "next/link";
import { cta } from "@/lib/cta";
import { BOOKING_URL } from "@/lib/offers";
import styles from "../ai-visibility-consultant-us/us.module.css";

const url = "https://hamitahm.com/ai-visibility/ai-visibility-for-local-services/";
const title = "AI visibility audits for local service businesses";
const description = "See how often a Toronto cleaning company appeared as a source in 12 simulated answers. Compare four areas and download the questions and results.";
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
          <p>When someone asks for a cleaner in their neighbourhood, which businesses come up? I test the same buying questions across your service areas, review the sources available and check where your booking links take customers.</p>
          <div className={styles.actions}>
            <a {...cta("local-services","contact","hero")} className="btn btn-primary" href={BOOKING_URL}>Book a free call →</a>
            <a className="btn btn-ghost" href="#test">See all 12 results ↓</a>
          </div>
        </div>
        <aside className={styles.example}>
          <span>Toronto · Clarity simulation · December 29, 2026</span>
          <blockquote>“Who can I book online for a move-out clean in Etobicoke, Ontario, with the price shown before I book?”</blockquote>
          <p>Only the Toronto version of this question cited Houmse. The answers for Etobicoke, North York and Scarborough left houmse.com out of their sources.</p>
          <small>I co-founded <a href="https://houmse.com/">Houmse</a>. This is a test on my own business.</small>
        </aside>
      </header>
      <section id="test">
        <h2>Three cleaning questions across four areas</h2>
        <p>I used Microsoft Clarity Topic Insights to simulate one answer per question on December 29, 2026. Within each column, I changed only the place name. “Yes” means the answer cited houmse.com at least once.</p>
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
        <p><strong>Houmse appeared as a source in three of four answers about keeping the same cleaner, three of four about deep cleaning and one of four about move-out cleaning.</strong> I’d investigate the move-out booking path first.</p>
        <p><strong>What this test can tell us.</strong> Each cell records a single simulation. Another run could give a different answer. The locations came from the questions. I didn’t test from devices in those areas or compare consumer AI apps. A citation alone tells us nothing about which company the assistant recommended or whether anyone booked.</p>
      </section>
      <section>
        <h2>Would I create three more location pages?</h2>
        <p>In a separate <Link href="/research/houmse-ai-mentions/">three-day study of Houmse across four AI APIs</Link>, two answers named the company to explain why it was excluded. That is why I check the wording around each mention.</p>
        <p>I’d first check where customers land. On the test date, the <a href="https://houmse.com/move-in-out/toronto">Toronto move-out page</a> offered a written estimate. The equivalent Etobicoke and Scarborough URLs redirected to the <a href="https://houmse.com/move-in-out">general move-out page</a>. The test can’t tell us whether those redirects affected the answers.</p>
        <p>For example, the site earned citations for deep cleans in Etobicoke and North York even though neither had a dedicated deep-clean URL in the sitemap. Clarity reported the cited domain per question. I inspected the website separately and cannot tie a particular URL to each answer.</p>
        <p>I’d repeat the 12 questions on two more dates before changing anything. If the pattern holds, I’d test one change on the <a href="https://houmse.com/standard-cleaning/etobicoke">Etobicoke service page</a>. After confirming coverage with dispatch, I’d add a direct link to the move-out estimate and check that the form keeps Etobicoke selected. Once the updated page is indexed, I’d repeat the same questions and track confirmed bookings separately.</p>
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
