import { CANONICAL_DESCRIPTOR } from "@/lib/identity";
import type { Metadata } from "next";
import Link from "next/link";
import { RevealSection } from "@/components/Reveal";
import { EngineRotator } from "@/components/EngineRotator";
import { latestWritingPosts } from "@/lib/writing-posts";
import { HOMECALC_LATEST } from "@/lib/homecalc-proof";
import FreeCheckFunnel from "@/components/FreeCheckFunnel";
import { cta } from "@/lib/cta";

export const metadata: Metadata = {
  title: { absolute: "Hami Tahm | AI Visibility Consultant for Canada & the US" },
  description: CANONICAL_DESCRIPTOR,
  alternates: {
    canonical: "https://hamitahm.com/",
  },
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <header style={{ padding: "108px 0 86px" }}>
        <div className="wrap">
          <RevealSection>
            <h1
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 500,
                fontSize: "clamp(40px, 6.4vw, 76px)",
                lineHeight: 1.02,
                letterSpacing: "-.032em",
              }}
            >
              Does <EngineRotator />{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
                recommend you
              </em>{" "}
              to buyers?
            </h1>
          </RevealSection>

          <RevealSection delay={0.1}>
            <p
              style={{
                marginTop: 22,
                fontSize: "clamp(16px, 2vw, 19px)",
                color: "var(--muted)",
                maxWidth: "50ch",
                lineHeight: 1.6,
              }}
            >
              I’m Hami Tahm, an independent{" "}
              <Link href="/ai-visibility/ai-visibility-consultant-canada/" style={{ color: "var(--accent)" }}>
                AI visibility consultant in Canada
              </Link>, based in Toronto. I test what AI search tells buyers in Canada and the{" "}
              <Link href="/ai-visibility/ai-visibility-consultant-us/" style={{ color: "var(--accent)" }}>United States</Link>.
              You see which competitors get recommended, the sources behind each answer and what to fix first.
            </p>
          </RevealSection>

          <RevealSection delay={0.18}>
            <div style={{ marginTop: 30, maxWidth: 760 }}>
              <FreeCheckFunnel booking={false} ctaPage="home" ctaPosition="hero" />
            </div>
          </RevealSection>
        </div>
      </header>

      {/* WHO I AM (moved down from hero 2026-08-30) */}
      <section id="who" style={{ padding: "80px 0" }}>
        <div className="wrap">
          <RevealSection>
            <SectionLabel number="01" text="Who I am" />
          </RevealSection>
          <RevealSection delay={0.04}>
            <div style={{ fontFamily: "var(--mono)", fontSize: "12.5px", letterSpacing: ".18em", color: "var(--accent)", textTransform: "uppercase", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 34, height: 1, background: "var(--accent)", display: "inline-block" }} />
              AI Visibility Consultant &middot; Toronto, Canada
            </div>
            <p
              style={{
                fontSize: "clamp(17px, 2vw, 20px)",
                color: "var(--muted)",
                maxWidth: "56ch",
                lineHeight: 1.65,
              }}
            >
              I run each audit myself. Businesses get a plan their team can implement.
              Agencies can present the findings under their own brand.
            </p>
            <p style={{ display: "flex", flexWrap: "wrap", gap: "12px 24px", marginTop: 18, color: "var(--accent)" }}>
              <Link {...cta("home", "sample-report", "proof")} href="/ai-visibility/sample-report/">See a sample report →</Link>
              <Link {...cta("home", "audit", "proof")} href="/ai-visibility/ai-visibility-audit/">Explore the AI visibility audit →</Link>
              <Link {...cta("home", "agencies", "proof")} href="/for-agencies/">White-label audits for agencies →</Link>
            </p>
            {/* Stat moved after the identity statement so it reads as proof
                of the claim above, not a number interrupting it (2026-09-08). */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap", marginTop: 22 }}>
              <span style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: "clamp(36px, 4.6vw, 52px)", letterSpacing: "-.01em", color: "var(--ink)" }}>
                {HOMECALC_LATEST.citations}
              </span>
              <span style={{ fontFamily: "var(--mono)", fontSize: "12.5px", letterSpacing: ".06em", color: "var(--muted)", textTransform: "uppercase" }}>
                Microsoft Copilot citations in 3 months ({HOMECALC_LATEST.window}), on my own site, HomeCalc.ca
              </span>
            </div>
            <Link
              href="/blog/hamitahm-ai-visibility-benchmark/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                marginTop: 18,
                fontFamily: "var(--sans)",
                fontSize: 14,
                fontWeight: 600,
                color: "var(--accent)",
              }}
            >
              188 citations, one answer naming Hami Tahm. Read the 39-question study <span>&rarr;</span>
            </Link>
          </RevealSection>
        </div>
      </section>

      {/* AI VISIBILITY */}
      <section id="ai" style={{ padding: "80px 0" }}>
        <div className="wrap">
          <RevealSection>
            <SectionLabel number="02" text="What problem do I solve" />
          </RevealSection>
          <RevealSection delay={0.06}>
            <h2 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: "clamp(26px, 3.4vw, 38px)", lineHeight: 1.12, letterSpacing: "-.01em", maxWidth: "20ch", marginBottom: 30 }}>
              Most businesses are invisible the moment people stop Googling and start asking AI.
            </h2>
          </RevealSection>
          <RevealSection delay={0.1}>
            <div className="problem-cards" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
              <ProblemCard
                title="Visibility"
                text="Buyers ask ChatGPT, Perplexity, and Google's AI Overviews instead of Googling. If you're not in the answer, you don't exist to them."
              />
              <ProblemCard
                title="Authority"
                text="AI engines cite sources they trust. If they can't verify who you are, they won't recommend you over a competitor."
              />
              <ProblemCard
                title="Competitor gaps"
                text="Rivals are already showing up in the answers you're missing, using the same system I built and proved on my own products."
              />
            </div>
            <Link {...cta("home", "checker", "proof")}
              href="/ai-visibility/ai-visibility-checker/"
              className="btn btn-primary"
              style={{ marginTop: 36 }}
            >
              Get your free AI visibility check <span className="arr">&rarr;</span>
            </Link>
          </RevealSection>
        </div>
      </section>

      {/* WORK */}
      <section id="work" style={{ padding: "80px 0" }}>
        <div className="wrap">
          <RevealSection>
            <SectionLabel number="03" text="Currently building" />
          </RevealSection>
          <RevealSection delay={0.06}>
            <div>
              <WorkItem href="https://homecalc.ca" external live="LIVE" dates="2026 → now" title="HomeCalc.ca" desc="A suite of real-estate calculators for Ontario buyers and investors, built solo, ranking, and earning AI citations." cta="homecalc.ca ↗" />
              <WorkItem href="/ai-visibility" live="NEW" dates="2026 → now" title="AI Visibility Practice" desc="AI search audits and action plans for businesses and agencies across Canada and the United States." cta="Learn more ↗" />
              <WorkItem href="/hami-tahm" dates="2014 → now" title="A decade of ventures" desc="Marketplaces, service platforms, diet & health apps, and marketing tools across two markets. Some scaled, some sunset; all sharpened the system." cta="The full story ↗" />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* WRITING */}
      <section id="writing" style={{ padding: "80px 0" }}>
        <div className="wrap">
          <RevealSection>
            <SectionLabel number="04" text="Writing" />
          </RevealSection>
          <RevealSection delay={0.06}>
            <div>
              {latestWritingPosts.map((post) => (
                <PostLink
                  key={post.slug}
                  href={post.slug}
                  cat={post.cat}
                  title={post.title}
                  date={post.date}
                />
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "80px 0" }}>
        <div className="wrap about-grid">
          <RevealSection>
            <div>
              <SectionLabel number="05" text="How I work" />
              <h2 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: "clamp(26px, 3.4vw, 40px)", lineHeight: 1.12, letterSpacing: "-.02em" }}>
                When AI names a competitor,{" "}
                <em style={{ fontStyle: "italic", color: "var(--accent)" }}>what can you change?</em>
              </h2>
              <p style={{ marginTop: 22, fontSize: 16, color: "var(--muted)", maxWidth: "54ch", lineHeight: 1.65 }}>
                I compare the answers buyers see with the sources those answers cite. You get the original questions and a list of changes ordered by priority.
              </p>
              <p style={{ marginTop: 20, color: "var(--accent)" }}>
                <Link {...cta("home", "contact", "final")} href="/contact/">Discuss your market with me →</Link>
              </p>
            </div>
          </RevealSection>
          <RevealSection delay={0.06}>
            <div>
              <Principle n="01" bold="Choose a market." text="Start with the location and questions that matter to your buyers." />
              <Principle n="02" bold="Compare the answers." text="See which competitors get mentioned, cited or recommended." />
              <Principle n="03" bold="Check the sources." text="Trace the claims back to the pages AI links to." />
              <Principle n="04" bold="Plan the edits." text="Give your team the first pages to change and the questions to retest." />
            </div>
          </RevealSection>
        </div>
      </section>

    </>
  );
}

function ProblemCard({ title, text }: { title: string; text: string }) {
  return (
    <div
      style={{
        border: "1px solid var(--line)",
        borderRadius: 12,
        padding: "22px 22px",
        background: "var(--panel)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--mono)",
          fontSize: 12,
          letterSpacing: ".08em",
          textTransform: "uppercase",
          color: "var(--accent)",
          marginBottom: 10,
        }}
      >
        {title}
      </div>
      <p style={{ color: "var(--muted)", fontSize: 14.5, lineHeight: 1.55, margin: 0 }}>
        {text}
      </p>
    </div>
  );
}

function SectionLabel({ number, text }: { number: string; text: string }) {
  return (
    <div style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: ".14em", color: "var(--faint)", textTransform: "uppercase", marginBottom: 34, display: "flex", alignItems: "center", gap: 14 }}>
      {number}: {text}
      <span style={{ flex: 1, height: 1, background: "var(--line)" }} />
    </div>
  );
}

function WorkItemStatic({
  live,
  dates,
  title,
  desc,
  cta,
}: {
  live?: string;
  dates: string;
  title: string;
  desc: string;
  cta: string;
}) {
  return (
    <div className="work-item-row" style={{ padding: "26px 0", borderTop: "1px solid var(--line)" }}>
      <div style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: ".04em", color: "var(--faint)" }}>
        {live && (
          <>
            <span style={{ color: "var(--accent)" }}>● {live}</span>
            <br />
          </>
        )}
        {dates}
      </div>
      <div className="wi-body">
        <div style={{ fontFamily: "var(--serif)", fontSize: 23, fontWeight: 500, letterSpacing: "-.01em" }}>
          {title}
        </div>
        <div style={{ color: "var(--muted)", fontSize: 15, marginTop: 5, maxWidth: "46ch" }}>{desc}</div>
      </div>
      <div className="wi-cta" style={{ fontFamily: "var(--mono)", fontSize: 13, color: "var(--muted)" }}>
        {cta}
      </div>
    </div>
  );
}

function WorkItem({ href, external, live, dates, title, desc, cta }: { href: string; external?: boolean; live?: string; dates: string; title: string; desc: string; cta: string }) {
  const Tag = external ? "a" : Link;
  const extraProps = external ? { target: "_blank" as const, rel: "noopener noreferrer" } : {};
  return (
    <Tag href={href} {...extraProps} className="work-item-row" style={{ padding: "26px 0", borderTop: "1px solid var(--line)", transition: "padding-left .25s" }}>
      <div style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: ".04em", color: "var(--faint)" }}>
        {live && <><span style={{ color: "var(--accent)" }}>● {live}</span><br /></>}{dates}
      </div>
      <div className="wi-body">
        <div style={{ fontFamily: "var(--serif)", fontSize: 23, fontWeight: 500, letterSpacing: "-.01em" }}>{title}</div>
        <div style={{ color: "var(--muted)", fontSize: 15, marginTop: 5, maxWidth: "46ch" }}>{desc}</div>
      </div>
      <div className="wi-cta" style={{ fontFamily: "var(--mono)", fontSize: 13, color: "var(--muted)" }}>{cta}</div>
    </Tag>
  );
}

function PostLink({ href, cat, title, date }: { href: string; cat: string; title: string; date: string }) {
  return (
    <Link href={href} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 24, padding: "20px 0", borderTop: "1px solid var(--line)" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent)" }}>{cat}</span>
        <span style={{ fontFamily: "var(--serif)", fontSize: 21, fontWeight: 500, letterSpacing: "-.01em" }}>{title}</span>
      </div>
      <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--faint)", whiteSpace: "nowrap" }}>{date}</span>
    </Link>
  );
}

function Principle({ n, bold, text }: { n: string; bold: string; text: string }) {
  return (
    <div style={{ display: "flex", gap: 16, padding: "16px 0", borderTop: "1px solid var(--line)", alignItems: "baseline" }}>
      <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent)" }}>{n}</span>
      <div><b style={{ fontWeight: 500 }}>{bold}</b>{" "}<span style={{ color: "var(--muted)", fontSize: "14.5px" }}>{text}</span></div>
    </div>
  );
}
