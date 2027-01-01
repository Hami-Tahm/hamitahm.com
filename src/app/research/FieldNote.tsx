import Link from "next/link";
import { cta } from "@/lib/cta";
import styles from "./note.module.css";

export function FieldNote({ title, slug, intro, csv, sample, dates, market, children }: {
  title: string; slug: string; intro: string; csv: string; sample: string;
  dates: string; market: string; children: React.ReactNode;
}) {
  const url = "https://hamitahm.com/research/" + slug + "/";
  const schema = {
    "@context": "https://schema.org", "@type": "Article", headline: title, description: intro, url,
    author: { "@id": "https://hamitahm.com/#hami-tahm" }, inLanguage: "en",
    isPartOf: { "@id": "https://hamitahm.com/research/#hub" },
    hasPart: { "@type": "Dataset", name: sample, description: intro, url,
      distribution: { "@type": "DataDownload", contentUrl: "https://hamitahm.com" + csv, encodingFormat: "text/csv" } },
  };
  return (
    <article className={`wrap ${styles.note}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header>
        <nav aria-label="Breadcrumb"><Link href="/research/">Research Hub</Link> / {market}</nav>
        <h1>{title}</h1>
        <p>{intro}</p>
        <div className={styles.byline}>By <Link href="/hami-tahm/">Hami Tahm</Link> · Tested {dates}, 2026 · Web search via API</div>
        <a href={csv} download>Download {sample} (CSV) ↓</a>
      </header>
      {children}
      <aside>
        <h2>What do your buyers see?</h2>
        <p>Bring one question a customer asked before buying. I’ll show you how I check who made the list, which pages got cited and what your team can test next.</p>
        <Link {...cta(slug, "audit", "final")} className="btn btn-primary" href="/ai-visibility/ai-visibility-audit/">See the audit and book a free call →</Link>
      </aside>
    </article>
  );
}
