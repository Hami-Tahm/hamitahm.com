import Link from "next/link";

/**
 * Three pages, three different decisions. Shown under the hero of each so a reader (or an
 * answer engine) can tell which page answers their question without reading all three.
 */
const PAGES = [
  { key: "canada", href: "/ai-visibility/ai-visibility-consultant-canada/", name: "Canada", decision: "You run a Canadian business and want one person to measure and fix how AI engines describe it." },
  { key: "toronto", href: "/ai-visibility/ai-visibility-consultant-toronto/", name: "Toronto", decision: "You are in the GTA and want local context, or to meet at the Peter Street office." },
  { key: "agencies", href: "/for-agencies/", name: "For agencies", decision: "You are an agency and want this delivered under your brand for one client first." },
] as const;

export default function PageFit({ current }: { current: (typeof PAGES)[number]["key"] }) {
  return (
    <nav aria-label="Which page fits your decision" style={{ marginTop: 30, borderTop: "1px solid var(--line)", paddingTop: 16 }}>
      <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--faint)", marginBottom: 10 }}>
        Which page fits you
      </div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
        {PAGES.map((p) => (
          <li key={p.key} style={{ fontSize: 14.5, lineHeight: 1.55, color: "var(--muted)" }}>
            {p.key === current ? (
              <b style={{ color: "var(--ink)", fontWeight: 500 }}>{p.name} (this page):</b>
            ) : (
              <Link href={p.href} style={{ color: "var(--accent)", textDecoration: "underline", textUnderlineOffset: 3 }}>
                {p.name}:
              </Link>
            )}{" "}
            {p.decision}
          </li>
        ))}
      </ul>
    </nav>
  );
}
