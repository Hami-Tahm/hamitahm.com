import { BOOKING_URL } from "@/lib/offers";
import type { Metadata } from "next";
import Link from "next/link";
import { RevealSection } from "@/components/Reveal";
import ContactLeadForm from "@/components/ContactLeadForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Toronto-based Hami Tahm about an AI visibility audit or a white-label report for a client in Canada or the United States.",
};

const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://hamitahm.com/contact/#page",
      url: "https://hamitahm.com/contact/",
      name: "Contact Hami Tahm",
      inLanguage: "en-CA",
      mainEntity: { "@id": "https://hamitahm.com/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://hamitahm.com/" },
        { "@type": "ListItem", position: 2, name: "Contact", item: "https://hamitahm.com/contact/" },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <section style={{ padding: "80px 0", minHeight: "calc(100vh - 200px)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <div className="wrap">
        <div className="contact-grid">
          {/* Left column */}
          <div>
            <RevealSection>
              <div
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "12.5px",
                  letterSpacing: ".18em",
                  color: "var(--accent)",
                  textTransform: "uppercase",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span
                  style={{
                    width: 34,
                    height: 1,
                    background: "var(--accent)",
                    display: "inline-block",
                  }}
                />
                Contact
              </div>
            </RevealSection>

            <RevealSection delay={0.06}>
              <h1
                style={{
                  fontFamily: "var(--serif)",
                  fontWeight: 500,
                  fontSize: "clamp(38px, 5.4vw, 60px)",
                  lineHeight: 1.03,
                  letterSpacing: "-.03em",
                  marginTop: 24,
                }}
              >
                What do buyers see in{" "}
                <em style={{ color: "var(--accent)" }}>AI search?</em>
              </h1>
            </RevealSection>

            <RevealSection delay={0.12}>
              <p
                style={{
                  fontSize: "18.5px",
                  color: "var(--muted)",
                  maxWidth: "42ch",
                  lineHeight: 1.65,
                  marginTop: 22,
                }}
              >
                Send your website, target market and one question a buyer might ask. I work from Toronto with companies and agencies in Canada and the United States.{" "}
                <b style={{ color: "var(--ink)", fontWeight: 500 }}>
                  I read every message.
                </b>
              </p>
            </RevealSection>

            <RevealSection delay={0.18}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                  marginTop: 34,
                }}
              >
                <div className="fit-row">
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "13px",
                      color: "var(--accent)",
                    }}
                  >
                    &rarr;
                  </span>
                  <span
                    style={{
                      fontSize: "15.5px",
                      color: "var(--muted)",
                      lineHeight: 1.55,
                    }}
                  >
                    <b style={{ color: "var(--ink)", fontWeight: 600 }}>
                      <Link href="/ai-visibility/ai-visibility-audit/">For your business</Link>
                    </b>{" "}
                    See where competitors appear and what your team can improve.
                  </span>
                </div>

                <div className="fit-row">
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "13px",
                      color: "var(--accent)",
                    }}
                  >
                    &rarr;
                  </span>
                  <span
                    style={{
                      fontSize: "15.5px",
                      color: "var(--muted)",
                      lineHeight: 1.55,
                    }}
                  >
                    <b style={{ color: "var(--ink)", fontWeight: 600 }}>
                      <Link href="/for-agencies/">For your agency</Link>
                    </b>{" "}
                    Start with one client and present the audit under your brand.
                  </span>
                </div>

                <div className="fit-row">
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "13px",
                      color: "var(--accent)",
                    }}
                  >
                    &rarr;
                  </span>
                  <span
                    style={{
                      fontSize: "15.5px",
                      color: "var(--muted)",
                      lineHeight: 1.55,
                    }}
                  >
                    <b style={{ color: "var(--ink)", fontWeight: 600 }}>
                      <Link href="/ai-visibility/sample-report/">See a sample report</Link>
                    </b>{" "}
                    Review a finding and its evidence before we talk.
                  </span>
                </div>
              </div>
              <a href={BOOKING_URL} className="btn btn-primary" style={{marginTop: 24}}>Book a free 20-minute call →</a>
            </RevealSection>
          </div>

          {/* ── Right column ── */}
          <RevealSection delay={0.14}>
            <div className="card" id="contact-form" style={{ marginBottom: 20 }}>
              <div
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "11.5px",
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                  color: "var(--faint)",
                  marginBottom: 20,
                }}
              >
                Tell me about your business
              </div>
              <ContactLeadForm />
            </div>
            <div className="card">
              <div
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "11.5px",
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                  color: "var(--faint)",
                  marginBottom: 20,
                }}
              >
                Reach me directly
              </div>

              {/* Email */}
              <a href="mailto:hami@hamitahm.com" className="channel">
                <span className="ch-ic">@</span>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: "16px",
                      fontWeight: 600,
                      color: "var(--ink)",
                    }}
                  >
                    Email
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "12.5px",
                      color: "var(--muted)",
                      marginTop: 2,
                    }}
                  >
                    hami@hamitahm.com
                  </div>
                </div>
              </a>

              {/* LinkedIn: /in/hami-tahm is the real profile; /in/hamitahm 404s.
                  Same dead URL was already fixed in Footer.tsx + layout.tsx sameAs. */}
              <a
                href="https://www.linkedin.com/in/hami-tahm/"
                target="_blank"
                rel="noopener"
                className="channel"
              >
                <span className="ch-ic">in</span>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: "16px",
                      fontWeight: 600,
                      color: "var(--ink)",
                    }}
                  >
                    LinkedIn
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "12.5px",
                      color: "var(--muted)",
                      marginTop: 2,
                    }}
                  >
                    Best for work inquiries
                  </div>
                </div>
              </a>

              {/* X / Twitter */}
              <a
                href="https://x.com/hamitahm"
                target="_blank"
                rel="noopener"
                className="channel"
              >
                <span className="ch-ic">X</span>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: "16px",
                      fontWeight: 600,
                      color: "var(--ink)",
                    }}
                  >
                    X / Twitter
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "12.5px",
                      color: "var(--muted)",
                      marginTop: 2,
                    }}
                  >
                    DMs open
                  </div>
                </div>
              </a>

              {/* Office address */}
              <a
                href="https://maps.google.com/?q=111+Peter+Street+9th+Floor+Suite+902+Toronto+ON+M5V+2H1"
                target="_blank"
                rel="noopener"
                className="channel"
              >
                <span className="ch-ic">&#9678;</span>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: "16px",
                      fontWeight: 600,
                      color: "var(--ink)",
                    }}
                  >
                    Office
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "12.5px",
                      color: "var(--muted)",
                      marginTop: 2,
                      lineHeight: 1.5,
                    }}
                  >
                    111 Peter Street, 9th Floor, Suite 902
                    <br />
                    Toronto, ON M5V 2H1 &middot; Canada
                    <br />
                    Visits by appointment
                  </div>
                </div>
              </a>

              {/* CTA */}
              <Link
                href="/ai-visibility/ai-visibility-audit/"
                style={{
                  display: "block",
                  textAlign: "center",
                  background: "var(--accent)",
                  color: "#fff",
                  fontSize: "15px",
                  fontWeight: 600,
                  padding: "15px",
                  borderRadius: "999px",
                  marginTop: 26,
                  transition: "transform .2s, box-shadow .2s",
                }}
              >
                Get Your AI Visibility Audit &rarr;
              </Link>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
