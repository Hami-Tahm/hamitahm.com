import Link from "next/link";
import { API_BENCHMARK as B } from "@/lib/ai-answer-benchmark-2026-10";

/**
 * One real AI-answer check, readable at a glance: question, engine, answer, cited URLs,
 * date, and the decision it leads to. Data comes from the generated benchmark file; the
 * only hand-written text is the one-line answer excerpt and the recommendation.
 * HomeCalc.ca is Hami's own product, shown as an owned property, never as a client.
 */
const EXCERPT = "Give visitors a useful estimate first, then make the next step easy and relevant.";

export default function AnswerEvidenceCard() {
  const ex = B.example;
  const prompt = B.prompts.find((p) => p.id === ex.promptId)!;
  const label: React.CSSProperties = {
    fontFamily: "var(--mono)",
    fontSize: 11,
    letterSpacing: ".08em",
    textTransform: "uppercase",
    color: "var(--faint)",
  };
  const row: React.CSSProperties = { display: "grid", gridTemplateColumns: "minmax(110px, 150px) 1fr", gap: 14, padding: "11px 0", borderTop: "1px solid var(--line)" };
  const val: React.CSSProperties = { fontSize: 15, color: "var(--ink)", lineHeight: 1.55 };
  const link: React.CSSProperties = { color: "var(--accent)", textDecoration: "underline", textUnderlineOffset: 3 };
  return (
    <figure style={{ margin: 0, border: "1px solid var(--line)", borderLeft: "2px solid var(--accent)", borderRadius: 4, padding: "20px 22px" }}>
      <div style={{ ...label, color: "var(--accent)", marginBottom: 6 }}>One real check</div>
      <div style={row}>
        <span style={label}>Buyer&rsquo;s question</span>
        <span style={val}>&ldquo;{prompt.text}&rdquo;</span>
      </div>
      <div style={row}>
        <span style={label}>Engine &amp; date</span>
        <span style={val}>Perplexity Agent API, 13 October 2026, {ex.runs} runs of the same question</span>
      </div>
      <div style={row}>
        <span style={label}>The answer</span>
        <span style={{ ...val, fontStyle: "italic" }}>&ldquo;{EXCERPT}&rdquo; (opening advice, first run)</span>
      </div>
      <div style={row}>
        <span style={label}>Cited URLs</span>
        <span style={val}>
          {ex.urls.map(([u, n], i) => (
            <span key={u}>
              {i > 0 && " and "}
              <span style={{ fontFamily: "var(--mono)", fontSize: 13.5 }}>{u.replace("https://", "")}</span> ({n} of {ex.runs})
            </span>
          ))}
        </span>
      </div>
      <div style={row}>
        <span style={label}>Brand named</span>
        <span style={val}>
          HomeCalc in <b>{ex.named} of {ex.runs}</b> answers. The OpenAI API cited it in {prompt.openai.cited} of {prompt.openai.valid}.
        </span>
      </div>
      <div style={{ ...row, borderBottom: "1px solid var(--line)" }}>
        <span style={label}>What it changes</span>
        <span style={val}>
          The page does the work and gets none of the credit. The next step is not more content: put the
          brand name inside the sentences the engine lifts from that page, then re-run the same {ex.runs} checks
          to see whether naming moves.
        </span>
      </div>
      <figcaption style={{ marginTop: 14, fontSize: 13.5, color: "var(--muted)", lineHeight: 1.6 }}>
        HomeCalc.ca is my own product, not a client. Recorded by Hami Tahm; every run is in the{" "}
        <Link href="/research/#ai-answer-benchmark" style={link}>public benchmark and CSV</Link>. How the checks are run:{" "}
        <Link href="/methodology/" style={link}>methodology</Link>. What a client receives:{" "}
        <Link href="/ai-visibility/sample-report/" style={link}>sample report</Link>.
      </figcaption>
    </figure>
  );
}
