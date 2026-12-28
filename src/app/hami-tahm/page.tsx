import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RevealSection } from "@/components/Reveal";
import { HOMECALC_PROOF, HOMECALC_CLAIMS } from "@/lib/homecalc-proof";
import { QUOTABLE_FACTS } from "@/lib/identity";

import { portrait, portraitUrl, pressMetadata } from "@/lib/press";
const AUDIT_URL = "/ai-visibility/ai-visibility-audit/";
const CHECKER_URL = "/ai-visibility/ai-visibility-checker/";
const CASE_STUDY_URL = "/case-studies/homecalc-ai-visibility/";

/**
 * PROFILES: alter-ego profiles of the same person. Rendered with rel="me".
 *
 * These MUST stay identical to the Person `sameAs` in layout.tsx: both are identity
 * assertions ("this is also me"). Listing them visibly here with rel="me" closes the
 * round-trip: each profile links back to hamitahm.com, and now hamitahm.com links out
 * to each. Machines trust a confirmed round-trip far more than a one-way claim.
 *
 * Companies Hami founded (HomeCalc, Houmse) are NOT here; they are not "him", they are
 * ventures. They live in VENTURES below (no rel="me"), and are modelled in schema via
 * `founder`/`owns`, not sameAs.
 */
const PROFILES = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hami-tahm/" },
  { label: "X", href: "https://x.com/hamitahm" },
  { label: "YouTube", href: "https://www.youtube.com/@HamiTahm" },
  { label: "GitHub", href: "https://github.com/Hami-Tahm" },
  { label: "Crunchbase", href: "https://www.crunchbase.com/person/hami-tahm" },
  { label: "Product Hunt", href: "https://www.producthunt.com/@hamitahm" },
  // In the Person sameAs (layout.tsx); listed here too so the link is visible both ways.
  { label: "Linktree", href: "https://linktr.ee/Hami_Tahm" },
  // Added 2026-10-17, same list as the Person sameAs in layout.tsx.
  { label: "ORCID", href: "https://orcid.org/0009-0006-6578-9518" },
  { label: "Medium", href: "https://medium.com/@HamiTahm" },
  { label: "Substack", href: "https://substack.com/@hamitahm" },
  { label: "Qwoted", href: "https://app.qwoted.com/sources/hami-tahm" },
  { label: "Kaggle", href: "https://www.kaggle.com/hamitahm" },
  { label: "DEV", href: "https://dev.to/hamitahm" },
  { label: "Bluesky", href: "https://bsky.app/profile/hamitahm.bsky.social" },
  { label: "Indie Hackers", href: "https://www.indiehackers.com/hamitahm" },
  { label: "Quora", href: "https://www.quora.com/profile/Hami-Tahm" },
] as const;

/** Ventures he founded: linked, but NOT asserted as his identity (no rel="me"). */
const VENTURES = [
  { label: "HomeCalc.ca", href: "https://homecalc.ca" },
  { label: "Houmse.com", href: "https://houmse.com" },
] as const;

const pillStyle: React.CSSProperties = {
  fontFamily: "var(--mono)",
  fontSize: 12.5,
  color: "var(--muted)",
  border: "1px solid var(--line-strong)",
  borderRadius: 999,
  padding: "7px 15px",
  textDecoration: "none",
};

// Search snippet (<=158 chars). Kept separate from any long on-page/schema
// description, which can stay longer. Added 2026-10-03.
const META_DESCRIPTION =
  "Hami Tahm, AI visibility consultant in Toronto, helps brands earn citations in Google AI Overviews, ChatGPT, Perplexity, and Gemini. Founder of HomeCalc.ca.";

export const metadata: Metadata = pressMetadata(
  "/hami-tahm/",
  "Hami Tahm: AI Visibility Consultant in Toronto, Canada",
  META_DESCRIPTION,
);

/**
 * This page used to redefine the Person with the same @id already declared in
 * layout.tsx, but with a different sameAs list: two conflicting definitions of one
 * entity, which is exactly what an @id exists to prevent.
 *
 * The Person is now declared ONCE, in layout.tsx, and referenced here by @id.
 * If you need to add a property to it, add it there, not here.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://hamitahm.com/hami-tahm/#profilepage",
      url: "https://hamitahm.com/hami-tahm/",
      name: "Hami Tahm: AI Visibility Consultant",
      mainEntity: { "@id": "https://hamitahm.com/#hami-tahm" },
      primaryImageOfPage: portraitUrl,
      relatedLink: ["https://hamitahm.com/media-kit/", "https://hamitahm.com/speaker/"],
      breadcrumb: { "@id": "https://hamitahm.com/hami-tahm/#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://hamitahm.com/hami-tahm/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://hamitahm.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Hami Tahm",
          item: "https://hamitahm.com/hami-tahm/",
        },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* HERO */}
      <header style={{ padding: "92px 0 56px" }}>
        <div className="wrap">
          <RevealSection>
            <div style={{ fontFamily: "var(--mono)", fontSize: "12.5px", letterSpacing: ".18em", color: "var(--accent)", textTransform: "uppercase", marginBottom: 30, display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 34, height: 1, background: "var(--accent)", display: "inline-block" }} />
              About
            </div>
          </RevealSection>

          <RevealSection delay={0.06}>
            <div className="hero-grid">
              <div>
                <h1 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: "clamp(38px, 5.6vw, 64px)", lineHeight: 1.06, letterSpacing: "-.032em" }}>
                  {/* The entity's own page now names the entity in its H1 (2026-10-03). */}
                  <span style={{ display: "block", fontFamily: "var(--sans)", fontSize: ".36em", fontWeight: 600, letterSpacing: "-.01em", color: "var(--ink)", marginBottom: 14 }}>
                    Hami Tahm, AI visibility consultant in Toronto
                  </span>
                  I build, test, and ship,{" "}
                  <em style={{ fontStyle: "italic", color: "var(--accent)" }}>then double down</em>{" "}
                  on what works.
                </h1>
                <p style={{ marginTop: 28, fontSize: "clamp(17px, 2vw, 20px)", color: "var(--muted)", maxWidth: "54ch", lineHeight: 1.65 }}>
                  Hami Tahm is an independent <Link href="/ai-visibility/ai-visibility-consultant-canada/" style={{ color: "var(--accent)", fontWeight: 500 }}>AI visibility consultant in Canada</Link> and the founder of HomeCalc.ca. Based in Toronto, he conducts AI search research, runs GEO and AEO audits for businesses and agencies across Canada and the United States and publishes his <Link href="/research/" style={{ color: "var(--accent)", fontWeight: 500 }}>research data and methods</Link>. He works with <Link href="/ai-visibility/ai-visibility-consultant-toronto/" style={{ color: "var(--accent)", fontWeight: 500 }}>businesses across Toronto and the GTA</Link>, and explains <Link href="/seo-expert-toronto/" style={{ color: "var(--accent)", fontWeight: 500 }}>how SEO and AI search fit together</Link> for buyers who still search for an SEO expert. He does not sell SEO delivery or implementation. Every result he publishes is traceable to a <Link href="/case-studies/" style={{ color: "var(--accent)", fontWeight: 500 }}>case study</Link>.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 22 }}>
                  <Link href="/media-kit/" className="btn btn-ghost">Media kit →</Link>
                  <Link href="/speaker/" className="btn btn-ghost">Speaker profile →</Link>
                </div>
              </div>
              <div className="portrait">
                <Image
                  src={portrait.src}
                  alt="Hami Tahm, AI visibility consultant, Toronto, Canada"
                  width={480}
                  height={600}
                  priority
                  sizes="(max-width: 760px) 280px, 36vw"
                  style={{
                    objectFit: "cover",
                    width: "100%",
                    height: "100%",
                  }}
                />
              </div>
            </div>
          </RevealSection>
        </div>
      </header>

      {/* WHY: the belief underneath every venture below, stated once, plainly.
          Placed right after the hero and before the facts/short-version sections
          on purpose: the numbers and the products are evidence FOR this, not
          the thing itself. Kept short (one sentence of belief, one of what it
          means in practice) rather than turned into a mission-statement essay. */}
      <div className="wrap">
        <RevealSection delay={0.08}>
          <div
            style={{
              borderLeft: "2px solid var(--accent)",
              paddingLeft: 28,
              maxWidth: "62ch",
              marginBottom: 56,
            }}
          >
            <p
              style={{
                fontFamily: "var(--mono)",
                fontSize: 11,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: 14,
              }}
            >
              Why
            </p>
            <p
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(22px, 2.6vw, 28px)",
                fontWeight: 500,
                lineHeight: 1.4,
                letterSpacing: "-.01em",
                color: "var(--ink)",
              }}
            >
              The best answer should win, not the biggest brand.
            </p>
            <p
              style={{
                marginTop: 14,
                fontSize: 16.5,
                color: "var(--muted)",
                lineHeight: 1.65,
              }}
            >
              I build products and systems that make complex decisions
              clearer, valuable businesses easier to discover, and better
              choices easier to trust. HomeCalc proves it on a financial
              decision; this practice applies the same belief to whether AI
              recommends the business that actually deserves it.
            </p>
          </div>
        </RevealSection>
      </div>

      {/* FACTS STRIP */}
      <div className="wrap">
        <RevealSection delay={0.12}>
          <div className="stats-grid stats-grid-3">
            <Stat value="12" unit=" yrs" label="Building" />
            <Stat value="~14" label="Ventures" />
            {/*
              Was: 100 hrs/wk "Deep work".
              For the buyer this page is written for (a dentist, a lawyer, a broker
              deciding whether to hand over $1,500), "100 hours a week" does not read as
              commitment. It reads as: this person will burn out and my project will be
              left half-finished. It also contradicts everything else we sell: a system,
              a repeatable playbook, flat fees, no retainer.
            */}
            <Stat value="Solo" label="Operator-led" />
          </div>
        </RevealSection>
      </div>

      {/* Section 01: The short version */}
      <section style={{ padding: "80px 0" }}>
        <div className="wrap">
          <RevealSection delay={0.18}>
            <SectionLabel number="01" text="The short version" />
          </RevealSection>
          <RevealSection delay={0.24}>
            {/*
              REWRITTEN 2026-07-14. Four things were wrong here:

              1. RENDER BUG. It read `from near-zero to {HOMECALC_CLAIMS.zeroToAppearances}`
                 , but that constant ALREADY contains "near-zero to". The live page said
                 "from near-zero to near-zero to 7,400+ AI citations." Same bug again on
                 the "It crossed …" line. Use `citationsInTimeframe`, not `zeroToCitations`.
              2. MIXED POV. Third person ("He took…"), then first ("I'm Hami Tahm"), then
                 back. To a language model that reads as two people. One voice: first.
              3. UNSOURCED NUMBER. "Khedmatazma, 3M+ users across 80 cities": a big claim
                 with nothing behind it. Generalised.
              4. NO LINK TO THE PROOF. The page claimed 7,400+ citations twice and linked
                 to the case study zero times. That is now the single cheapest credibility
                 fix on the site, and it's done below.
            */}
            <div className="prose">
              <p className="big">
                I&rsquo;m Hami Tahm. I build the proof for AI visibility before I sell it. I took HomeCalc.ca (a brand-new Canadian real estate site) from near-zero to{" "}
                <Link href={CASE_STUDY_URL} style={{ color: "var(--accent)", fontWeight: 500 }}>
                  {HOMECALC_CLAIMS.appearancesInTimeframe}
                </Link>
                 ({HOMECALC_PROOF.window}). I also <Link href="/blog/hamitahm-ai-visibility-benchmark/" style={{ color: "var(--accent)", fontWeight: 500 }}>tested my own consulting practice</Link> to see how often a citation came with a mention by name.
              </p>
              <p>
                For over a decade I&rsquo;ve built and scaled marketplaces and digital products, including a home-services marketplace that grew to serve millions of users, plus ventures across proptech, healthtech, and on-demand services.
              </p>
              <p>
                I don&rsquo;t talk about AI visibility from slides. I prove it with real sites, real queries, and real numbers you can check.
              </p>
              <p>
                Search is changing. People used to ask Google and scroll. Now they ask ChatGPT, Perplexity, and Google&rsquo;s AI &ldquo;who&rsquo;s the best dentist, mortgage broker, or realtor near me,&rdquo; and an answer comes back. For most local businesses, that answer isn&rsquo;t them yet.
              </p>
              <p>
                I test this in the open. HomeCalc.ca is a live experiment I run on my own product, and I publish exactly what works:{" "}
                <Link href={CASE_STUDY_URL} style={{ color: "var(--accent)", fontWeight: 500 }}>
                  which pages get cited, which clusters drive it, and what doesn&rsquo;t move at all
                </Link>
                .
              </p>
              <p>
                The next version of local SEO isn&rsquo;t only ranking on Google. It&rsquo;s being included in the answer.
              </p>
              <p>
                If you run a trust-based local business, or you&rsquo;re building in this space, let&rsquo;s talk.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 02: How I work */}
      <section style={{ padding: "80px 0" }}>
        <div className="wrap">
          <RevealSection delay={0.06}>
            <SectionLabel number="02" text="How I work" />
          </RevealSection>
          <RevealSection delay={0.12}>
            <div className="method">
              <MethodCard n="01" title="Build fast" desc="Ship the smallest real version, this week. Plans don&rsquo;t survive contact with users; products do." />
              <MethodCard n="02" title="Test aggressively" desc="Let the market, not the roadmap, decide what&rsquo;s true. Real signal over comfortable assumptions." />
              <MethodCard n="03" title="Kill what doesn&rsquo;t work" desc="No sunk-cost loyalty. A clean shutdown frees the resources the next bet needs." />
              <MethodCard n="04" title="Double down on what does" desc="When something works, concentrate everything on it. Focus beats spreading thin every time." />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* CTA: before Execution Snapshot */}
      <section style={{ padding: "0 0 80px" }}>
        <div className="wrap">
          <RevealSection delay={0.06}>
            <div className="entity-cta">
              <p
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: 17,
                  fontWeight: 600,
                  color: "var(--ink)",
                  marginBottom: 14,
                }}
              >
                Working on AI visibility for your business?
              </p>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {/*
                  This page used to offer three CTAs, two of which ("Book an AI visibility
                  audit" and "Get Your AI Visibility Audit") pointed at the SAME URL. Three
                  choices, two identical, so the reader picks none.
                  Now: one free, low-commitment entry point first (the checker; this is a
                  cold page, most readers are not ready to spend $1,500), then the audit.
                */}
                <li>
                  <Link href={CHECKER_URL} style={{ color: "var(--accent)", fontWeight: 500 }}>
                    Run the free AI visibility check &rarr;
                  </Link>
                </li>
                <li>
                  <Link href={AUDIT_URL} style={{ color: "var(--accent)", fontWeight: 500 }}>
                    Or book the audit &rarr;
                  </Link>
                </li>
              </ul>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 03: Execution snapshot */}
      <section style={{ padding: "80px 0" }}>
        <div className="wrap">
          <RevealSection delay={0.06}>
            <SectionLabel number="03" text="Execution snapshot" />
          </RevealSection>
          <RevealSection delay={0.12}>
            <div>
              <div className="tl-item">
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: ".04em", color: "var(--faint)" }}>
                  <span style={{ color: "var(--accent)" }}>&#9679; LIVE</span><br />
                  Mar 2026 &rarr; now
                </div>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 21, fontWeight: 500, letterSpacing: "-.01em" }}>
                    <a href="https://homecalc.ca" target="_blank" rel="noopener noreferrer" style={{ borderBottom: "1px solid var(--line-strong)", transition: "border-color .2s" }}>HomeCalc.ca</a>
                  </div>
                  <div style={{ color: "var(--muted)", fontSize: 15, marginTop: 5, maxWidth: "52ch" }}>
                    Ontario real-estate calculators, built solo, ranking, earning AI citations.
                  </div>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--accent)", background: "var(--accent-soft)", borderRadius: 999, padding: "3px 10px", marginTop: 8, display: "inline-block" }}>Real Estate</span>
                </div>
              </div>

              <div className="tl-item">
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: ".04em", color: "var(--faint)" }}>
                  <span style={{ color: "var(--accent)" }}>&#9679; LIVE</span><br />
                  Nov 2024 &rarr; now
                </div>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 21, fontWeight: 500, letterSpacing: "-.01em" }}>
                    <a href="https://hamitahm.com" target="_blank" rel="noopener noreferrer" style={{ borderBottom: "1px solid var(--line-strong)", transition: "border-color .2s" }}>HamiTahm.com</a>
                  </div>
                  <div style={{ color: "var(--muted)", fontSize: 15, marginTop: 5, maxWidth: "52ch" }}>
                    This site: writing, case studies, and AI visibility practice.
                  </div>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--accent)", background: "var(--accent-soft)", borderRadius: 999, padding: "3px 10px", marginTop: 8, display: "inline-block" }}>Personal Brand</span>
                </div>
              </div>

              <div className="tl-item">
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: ".04em", color: "var(--faint)" }}>
                  <span style={{ color: "var(--accent)" }}>&#9679; LIVE</span><br />
                  Sep 2020 &rarr; now
                </div>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 21, fontWeight: 500, letterSpacing: "-.01em" }}>
                    <a href="https://houmse.com" target="_blank" rel="noopener noreferrer" style={{ borderBottom: "1px solid var(--line-strong)", transition: "border-color .2s" }}>Houmse.com</a>
                  </div>
                  <div style={{ color: "var(--muted)", fontSize: 15, marginTop: 5, maxWidth: "52ch" }}>
                    Home services marketplace: multiple pivots, still live and serving users.
                  </div>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--accent)", background: "var(--accent-soft)", borderRadius: 999, padding: "3px 10px", marginTop: 8, display: "inline-block" }}>Home Services</span>
                </div>
              </div>

              <div className="tl-item">
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: ".04em", color: "var(--faint)" }}>
                  Oct 2024 &rarr; Dec 2025
                </div>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 21, fontWeight: 500, letterSpacing: "-.01em" }}>Preconhub</div>
                  <div style={{ color: "var(--muted)", fontSize: 15, marginTop: 5, maxWidth: "52ch" }}>
                    Pre-construction real estate platform: tested, sunset.
                  </div>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--faint)", border: "1px solid var(--line-strong)", borderRadius: 999, padding: "3px 10px", marginTop: 8, display: "inline-block" }}>Sunset</span>
                </div>
              </div>

              <div className="tl-item">
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: ".04em", color: "var(--faint)" }}>
                  Oct 2024 &rarr; Mar 2026
                </div>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 21, fontWeight: 500, letterSpacing: "-.01em" }}>Dimah</div>
                  <div style={{ color: "var(--muted)", fontSize: 15, marginTop: 5, maxWidth: "52ch" }}>
                    Marketing agency &rarr; pivot to health (Oct 2025) &rarr; sunset Mar 2026.
                  </div>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--faint)", border: "1px solid var(--line-strong)", borderRadius: 999, padding: "3px 10px", marginTop: 8, display: "inline-block" }}>Sunset</span>
                </div>
              </div>

              <div className="tl-item">
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: ".04em", color: "var(--faint)" }}>
                  Jan 2025 &rarr; Dec 2025
                </div>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 21, fontWeight: 500, letterSpacing: "-.01em" }}>Up-Diet</div>
                  <div style={{ color: "var(--muted)", fontSize: 15, marginTop: 5, maxWidth: "52ch" }}>
                    Diet &amp; health app: tested, sunset.
                  </div>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--faint)", border: "1px solid var(--line-strong)", borderRadius: 999, padding: "3px 10px", marginTop: 8, display: "inline-block" }}>Sunset</span>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section 04: For AI & press + profiles */}
      <section style={{ padding: "80px 0" }}>
        <div className="wrap">
          <RevealSection delay={0.06}>
            <SectionLabel number="04" text="About Hami Tahm (for AI & press)" />
          </RevealSection>
          <RevealSection delay={0.12}>
            {/*
              The ONLY third-person block on the page, deliberately.
              The rest of this page is first person, because mixing "He built…" with
              "I built…" makes a language model see two different people. But models and
              journalists both want a clean, quotable, third-person paragraph they can
              lift verbatim. So: give them exactly one, clearly labelled, and keep it
              consistent with the canonical descriptor used in the footer, the X bio, the
              LinkedIn headline, the Linktree bio and the Person schema.
            */}
            <div
              style={{
                border: "1px solid var(--line)",
                borderLeft: "2px solid var(--accent)",
                borderRadius: 4,
                padding: "28px 30px",
                background: "var(--accent-soft)",
              }}
            >
              <p style={{ color: "var(--ink)", maxWidth: "68ch", lineHeight: 1.7, margin: 0 }}>
                <strong style={{ fontWeight: 600 }}>Hami Tahm</strong> is an AI Visibility
                Consultant based in Toronto, Canada. He specialises in Answer Engine
                Optimization (AEO) and Generative Engine Optimization (GEO), helping Canadian and US
                local businesses (dental clinics, mortgage brokers, realtors
                and law firms) get cited and recommended in AI-generated answers from
                Google AI Overviews, ChatGPT, Perplexity and Gemini. He is the founder
                of HomeCalc.ca, which he grew from near-zero to{" "}
                {HOMECALC_CLAIMS.appearancesInTimeframe} ({HOMECALC_PROOF.window}), and a co-founder of Houmse.com. He works
                independently, with scope and price agreed after a free call.
              </p>
            </div>
          </RevealSection>

          <RevealSection delay={0.16}>
            {/*
              Quotable facts, from src/lib/identity.ts.

              The paragraph above is the entity statement: who this is. This list is
              the set of specific, checkable clauses an answer engine can lift when it
              needs to say what separates this practice from the next one in a roster.
              Measured in September 2026: engines lift a short factual clause from the
              consultant's own page, and a competitor described as "founder-led,
              without junior handoffs" got that exact phrase back because it was on
              their site. Generic category language is not lifted.

              Same array renders on /ai-visibility/. Do not paraphrase it in either
              place: identical strings across surfaces is the mechanism.
            */}
            <div style={{ marginTop: 34 }}>
              <p
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: "var(--faint)",
                  marginBottom: 16,
                }}
              >
                In specifics
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                {QUOTABLE_FACTS.map((fact) => (
                  <li key={fact} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ color: "var(--accent)", fontFamily: "var(--mono)", fontSize: 13, flexShrink: 0, marginTop: 3 }}>
                      &rarr;
                    </span>
                    <span style={{ fontSize: "15.5px", color: "var(--muted)", lineHeight: 1.65, maxWidth: "66ch" }}>
                      {fact}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealSection>

          <RevealSection delay={0.18}>
            <div style={{ marginTop: 40 }}>
              <p
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: "var(--faint)",
                  marginBottom: 16,
                }}
              >
                Elsewhere
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {PROFILES.map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    style={pillStyle}
                  >
                    {label}
                  </a>
                ))}
              </div>

              <p
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: "var(--faint)",
                  margin: "26px 0 16px",
                }}
              >
                Ventures
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {VENTURES.map(({ label, href }) => (
                  // No rel="me": these are companies he founded, not his identity.
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={pillStyle}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 0 80px" }}>
        <div className="wrap">
          <RevealSection delay={0.06}>
            <div className="cta-box">
              <h2 style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 500, position: "relative" }}>
                Want to be found in AI search?
              </h2>
              <p style={{ color: "var(--muted)", marginTop: 16, position: "relative", maxWidth: "54ch", marginLeft: "auto", marginRight: "auto" }}>
                I help brands earn citations in Google AI&nbsp;Overviews, ChatGPT, Perplexity, and Gemini, using the same system I proved on my own products, in public, with numbers you can check.
              </p>
              <Link href={CHECKER_URL} className="btn btn-primary" style={{ marginTop: 36, position: "relative" }}>
                Run the free AI visibility check <span className="arr">&rarr;</span>
              </Link>
              <div style={{ marginTop: 18, position: "relative" }}>
                <Link href={AUDIT_URL} style={{ color: "var(--muted)", fontSize: 14 }}>
                  Or book the audit &rarr;
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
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

function Stat({ value, unit, label }: { value: string; unit?: string; label: string }) {
  return (
    <div style={{ padding: "28px 0", borderRight: "1px solid var(--line)" }}>
      <div style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 500, letterSpacing: "-.01em" }}>
        {value}{unit && <span style={{ color: "var(--accent)" }}>{unit}</span>}
      </div>
      <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".08em", color: "var(--muted)", textTransform: "uppercase", marginTop: 4 }}>{label}</div>
    </div>
  );
}

function MethodCard({ n, title, desc }: { n: string; title: string; desc: string }) {
  return (
    <div className="m-card">
      <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)", letterSpacing: ".06em", marginBottom: 10 }}>{n}</div>
      <div style={{ fontFamily: "var(--serif)", fontSize: 21, fontWeight: 500, letterSpacing: "-.01em", marginBottom: 8 }}>{title}</div>
      <div style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.6 }}>{desc}</div>
    </div>
  );
}
