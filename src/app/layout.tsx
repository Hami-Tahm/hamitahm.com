import type { Metadata } from "next";
import { Newsreader, JetBrains_Mono, Hanken_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { AttributionCapture } from "@/components/AttributionCapture";
import { CtaTracker } from "@/components/CtaTracker";
import { CalBookingEmbed } from "@/components/CalBookingEmbed";
import { StickyCheckerCta } from "@/components/StickyCheckerCta";
import { CANONICAL_DESCRIPTOR } from "@/lib/identity";


const GTM_ID = "GTM-P3HNG5HQ";
const GOOGLE_ADS_ID = "AW-18546533331";
/*
 * ⚠️ MICROSOFT CLARITY IS NOT LOADED FROM THIS FILE. DO NOT RE-ADD IT HERE.
 *
 * It lives in the GTM container (GTM-P3HNG5HQ) as the tag "Microsoft Clarity -
 * Official", firing on All Pages, project id y5ek0m5t31.
 *
 * ── HISTORY, so this doesn't get reverted ──
 * 2026-08-16 it WAS added here, deliberately, on the reasoning that this file
 * should own every tag and that routing it through GTM would make analytics
 * depend on container state outside the repo. That reasoning was fine in
 * isolation and wrong in fact: Clarity's own dashboard had ALSO been connected
 * to the GTM account, which installed its official tag in the container. From
 * that point the script was on every page twice.
 *
 * Removed from here rather than from GTM on 2026-08-22, because the two installs
 * are NOT equivalent. The GTM tag passes {{Analytics Client ID}} and
 * {{Analytics Session ID}} into Clarity, which is what stitches a Clarity
 * recording to a GA4 session: the whole point of the Clarity↔GA4 link that is
 * live in Clarity's settings. The inline snippet passed neither. Deleting the
 * GTM tag would have removed the capability and kept the weaker copy.
 *
 * ⚠️ STILL TRUE EVEN THOUGH THE TAG MOVED, do not "clean these up":
 *   - next.config.ts CSP must allow www.clarity.ms and *.clarity.ms in BOTH
 *     script-src and connect-src. The script is still loaded on every page; only
 *     the thing injecting it changed. Removing either directive drops sessions
 *     silently: an empty dashboard with no error anyone would think to look for.
 *   - src/lib/legal.ts and /privacy/ must keep the Clarity third-party entry and
 *     the session-replay disclosure. Under PIPEDA the obligation follows the
 *     recording, not the injection method.
 */

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// Hanken Grotesk is the body/UI font (--sans). It used to load via a
// render-blocking <link> to fonts.googleapis.com, which cost a DNS + TLS +
// stylesheet round trip before first paint (~1.6s of render-blocking on
// mobile). next/font self-hosts it from our own origin at build time, so the
// blocking third-party request (and both preconnects) are gone.
const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Site-wide entity schema: establishes Hami Tahm + HamiTahm.com as canonical
// entities across every page. Page-level schema references these via @id.
const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    // THE canonical Person. Defined here ONCE and referenced everywhere else by @id.
    // (/hami-tahm/ used to redefine this same @id with a conflicting sameAs list;
    // removed 2026-07-14. Add new properties HERE, never in a page.)
    {
      "@type": "Person",
      "@id": "https://hamitahm.com/#hami-tahm",
      name: "Hami Tahm",
      // Added 2026-08-31: real name variants this person is referred to and
      // tracked under (e.g. the Otterly.AI brand-tracking tool logs this
      // practice as the single word "HamiTahm"). Not aliases invented for
      // SEO: both are already in real use; declaring them helps a model
      // resolve "HamiTahm" and "Hami Tahm" as the same @id instead of two
      // separate, weaker signals.
      alternateName: ["HamiTahm", "Hami Tahm AI Visibility"],
      url: "https://hamitahm.com/hami-tahm/",
      jobTitle: "AI Visibility Consultant",
      // CANONICAL DESCRIPTOR, from src/lib/identity.ts. On-site surfaces now read
      // the same constant so they cannot drift apart again. Off-site profiles (X,
      // LinkedIn, Linktree, Clutch, Semrush) are still manual: when the constant
      // changes, those have to be updated by hand or the entity fragments again.
      description: CANONICAL_DESCRIPTOR,
      image: "https://hamitahm.com/images/hami-tahm/hami-tahm-portrait.png",
      worksFor: { "@id": "https://hamitahm.com/#organization" },
      /*
       * WHERE THE ADDRESS LIVES: moved to #organization on 2026-08-16.
       *
       * It used to be declared here, on the Person. That was valid (Person accepts
       * `address`) but it was the wrong home, because the coordinates that belong
       * WITH it are not valid on a Person. Splitting a location across two nodes
       * (street address on one, coordinates nowhere) is how the geo property ended up
       * homeless through three separate edits.
       *
       * So the whole location now sits on the business node below, which is typed
       * `ProfessionalService` and can legally carry address AND geo together. This
       * Person points at it with `workLocation`, which is valid because
       * ProfessionalService inherits from Place.
       *
       * The invariant is unchanged and still matters: the address is declared in
       * exactly ONE place. That place is now #organization, not here.
       */
      workLocation: { "@id": "https://hamitahm.com/#organization" },
      knowsAbout: [
        "AI Visibility",
        "Answer Engine Optimization",
        "Generative Engine Optimization",
        "AI Search Optimization",
        "SEO",
        "Real estate technology",
        "Canadian mortgage market",
      ],
      // Every URL below was opened and confirmed to resolve (2026-07-14).
      // The previous LinkedIn entry was a dead URL and had been declared site-wide,
      // in both schema and footer. VERIFY ANY URL BEFORE ADDING IT HERE: a broken
      // sameAs is worse than no sameAs.
      //
      // This list is deliberately SCOPED to the professional English-language entity.
      // sameAs is an identity assertion, not a link: everything listed here is being
      // declared, to every crawler and every model, as "this is the same person."
      // So only list properties that belong to this practice. Personal, other-language
      // and unrelated-venture properties are intentionally NOT declared, not hidden,
      // just not asserted as part of this professional identity.
      // sameAs holds ALTER-EGO PROFILES only: other places that ARE this same person.
      // homecalc.ca and houmse.com were removed 2026-07-14: they are companies Hami
      // FOUNDED, not alternate identities of the person, so they do not belong here.
      // That call was right; the `owns` array it originally pointed to was not, and is
      // gone as of 2026-08-16 (see the note below it). The founder relationship now
      // lives where it is valid: `founder` on each Organization node, pointing back
      // at this Person.
      sameAs: [
        "https://www.linkedin.com/in/hami-tahm/",
        "https://x.com/hamitahm",
        "https://www.youtube.com/@HamiTahm",
        "https://linktr.ee/Hami_Tahm",
        "https://www.crunchbase.com/person/hami-tahm",
        "https://github.com/Hami-Tahm",
        "https://www.producthunt.com/@hamitahm",
        // Added 2026-10-17. Each one checked live that day: profile name "Hami Tahm"
        // and the locked bio (CANONICAL_DESCRIPTOR_PROFILE) or, for ORCID, a link to
        // HamiTahm.com. Deliberately NOT listed: the Reddit and Gravatar accounts
        // (usernames unrelated to the name, so not a clean identity assertion) and
        // Contra (profile still mostly empty). Add them only if that changes.
        "https://orcid.org/0009-0006-6578-9518",
        "https://medium.com/@HamiTahm",
        "https://substack.com/@hamitahm",
        "https://app.qwoted.com/sources/hami-tahm",
        "https://www.kaggle.com/hamitahm",
        "https://dev.to/hamitahm",
        "https://bsky.app/profile/hamitahm.bsky.social",
        "https://www.indiehackers.com/hamitahm",
        "https://www.quora.com/profile/Hami-Tahm",
      ],
      /*
       * `owns` WAS HERE AND WAS INVALID: removed 2026-08-16. Do not re-add it.
       *
       * Ahrefs flagged this on all 69 crawled pages: "Unexpected type for owns.
       * Expected types: OwnershipInfo, Product." schema.org's `owns` does not accept
       * an Organization, so pointing it at homecalc.ca and houmse.com was never valid;
       * the note that used to sit here claimed it was the schema.org-correct
       * modelling, and that claim was simply wrong.
       *
       * Nothing is lost by deleting it. The relationship is ALREADY expressed, and
       * expressed validly, by `founder` on each Organization node below pointing back
       * at this Person. That is the canonical direction for this link.
       *
       * Note for AGENTS.md §5: this removal does not contradict the rule. §5 protects
       * markup that is TRUE and FREE. Invalid markup is not free: a validator error
       * can cost the parse of the whole node, which is a real price, unlike "Google
       * says it doesn't use this".
       */
    },
    /*
     * THE BUSINESS. Typed `ProfessionalService` as of 2026-08-16.
     *
     * WHY THE TYPE CHANGED. ProfessionalService is a subtype of LocalBusiness, which
     * inherits from BOTH Organization and Place. That inheritance is the entire point:
     * it is what makes `address`, `geo` and `priceRange` valid on this node. A plain
     * Organization accepts none of them, and a Person accepts only `address`, which
     * is why the coordinates had no legal home anywhere in this graph until now.
     *
     * ⚠️ THIS DOES NOT REOPEN THE 2026-08-11 BUG. That bug was three SERVICE PAGES
     * each minting their own business entity, which fragmented the identity graph.
     * The fix was one entity, declared once. This is that one entity, declared once,
     * in the one file where the graph is defined. The service pages stay `Service`
     * with `provider` pointing here, and must never declare a business type again.
     *
     * WHAT THIS DOES NOT BUY. Map and local-pack results come from Google Business
     * Profile, not from markup. No GBP listing is being pursued, deliberately: GBP
     * wants permanent signage in the business's own name, and the signage at the
     * incubator is the incubator's. So expect no local rich result from this. Per
     * AGENTS.md §5 that is not a reason to leave true, free, valid markup out.
     *
     * ⚠️ `openingHours` IS DELIBERATELY ABSENT. It is valid on this type, so it will
     * look like an omission to the next person. It is not. Published hours are a
     * promise that someone can show up and find you, and the arrangement here is a
     * desk in an incubator with clients received BY APPOINTMENT. Declaring hours
     * would be the one thing on this node that isn't true. Do not add it unless the
     * hours become real and reliable: §5 protects true markup, not all markup.
     */
    {
      "@type": "ProfessionalService",
      "@id": "https://hamitahm.com/#organization",
      name: "HamiTahm.com",
      // Added 2026-08-31, same rationale as the Person node's alternateName
      // above: "HamiTahm" and "Hami Tahm" are real, already-in-use variants
      // of this same business (again, Otterly.AI's own brand tracker logs
      // the practice as "HamiTahm"), not new names invented for this markup.
      alternateName: ["HamiTahm", "Hami Tahm"],
      url: "https://hamitahm.com/",
      // The business's own listings (not the person's). Clutch lists the practice
      // under the name HamiTahm.com. Added 2026-10-17.
      sameAs: ["https://clutch.co/profile/hamitahmcom"],
      // Real, publicly published contact channel (footer, /contact/, every
      // service page): true and free under AGENTS.md #5. No `telephone`
      // still, per the note above, because none is published.
      email: "hami@hamitahm.com",
      contactPoint: {
        "@type": "ContactPoint",
        email: "hami@hamitahm.com",
        contactType: "sales",
        areaServed: ["CA", "US"],
      },
      // Mirrors the Person node's knowsAbout: same practice, same expertise,
      // worth declaring on both nodes since a consumer may only read one.
      knowsAbout: [
        "AI Visibility",
        "Answer Engine Optimization",
        "Generative Engine Optimization",
        "AI Search Optimization",
        "SEO",
        "Real estate technology",
        "Canadian mortgage market",
      ],
      /*
       * Added 2026-08-30: Google's Rich Results Test flagged this node with
       * "Missing field 'image' (optional)" (non-critical, LocalBusiness type).
       * Reusing the same portrait already declared, verified real, on the Person
       * node above; not a new asset or a new claim, so this is free under §5.
       *
       * `telephone` was flagged too and is DELIBERATELY still absent: there is no
       * public phone number for the practice to publish truthfully. Do not add a
       * placeholder or a personal number just to clear the warning; add it only
       * if a real one exists.
       */
      image: "https://hamitahm.com/images/hami-tahm/hami-tahm-portrait.png",
      founder: { "@id": "https://hamitahm.com/#hami-tahm" },
      areaServed: ["Canada", "United States"].map(name => ({ "@type": "Country", name })),
      foundingDate: "2024",
      /*
       * The working space is a dedicated desk in an incubator at this address. Hami
       * is there during stated hours and clients CAN be received, by appointment, so
       * the address and the coordinates are both true.
       *
       * `geo` history, because it has been off, on, and off again: removed 08-11 on
       * the bad reasoning that markup without a rich result is worth deleting;
       * restored 08-16 under AGENTS.md §5; removed again the same day because Ahrefs
       * reported "Unexpected property for Person": true coordinates on a node that
       * could not carry them. It is back now, on a node that can.
       */
      address: {
        "@type": "PostalAddress",
        streetAddress: "111 Peter Street, 9th Floor, Suite 902",
        addressLocality: "Toronto",
        addressRegion: "ON",
        postalCode: "M5V 2H1",
        addressCountry: "CA",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 43.6469,
        longitude: -79.3924,
      },
    },
    // Companies Hami founded: declared as first-class entities with a founder link
    // back to the Person, which is the schema.org-correct way to connect them.
    {
      "@type": "Organization",
      "@id": "https://homecalc.ca/#organization",
      name: "HomeCalc.ca",
      url: "https://homecalc.ca/",
      description:
        "Canadian real-estate and personal-finance calculators. A live case study in AI citation growth.",
      founder: { "@id": "https://hamitahm.com/#hami-tahm" },
    },
    {
      "@type": "Organization",
      "@id": "https://houmse.com/#organization",
      name: "Houmse",
      url: "https://houmse.com/",
      description: "Home services marketplace serving Toronto and the GTA.",
      founder: { "@id": "https://hamitahm.com/#hami-tahm" },
    },
    {
      "@type": "WebSite",
      "@id": "https://hamitahm.com/#website",
      name: "Hami Tahm",
      url: "https://hamitahm.com/",
      publisher: { "@id": "https://hamitahm.com/#organization" },
      inLanguage: "en-CA",
    },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Hami Tahm: AI Visibility Consultant in Canada",
    template: "%s | Hami Tahm",
  },
  description:
    CANONICAL_DESCRIPTOR,
  metadataBase: new URL("https://hamitahm.com"),
  // SELF-REFERENCING CANONICAL FOR EVERY PAGE, from one place.
  // Next resolves a relative `alternates.canonical` against metadataBase + the current
  // route, so "./" yields the page's own URL. Previously only ~24 of 63 pages set a
  // canonical explicitly; the other 39 had none. Pages that declare their own absolute
  // canonical still override this. trailingSlash:true keeps the slash consistent.
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: "Hami Tahm",
    /*
     * ⚠️ THIS MUST STAY RELATIVE. It was "https://hamitahm.com/" until 2026-08-16,
     * with a comment claiming Next resolved it per page. It does not: an ABSOLUTE
     * url here is inherited literally, so all 37 crawled pages emitted
     * og:url = the homepage. Ahrefs reported it as "Open Graph URL not matching
     * canonical" and I confirmed it live on /blog/peec-vs-profound-vs-airops/.
     *
     * "./" is resolved against metadataBase plus the current route, exactly the way
     * alternates.canonical above already works, so each page now declares itself.
     * That matters here more than on most sites: og:url is one of the signals a
     * social or AI crawler uses to decide which URL a share belongs to.
     */
    url: "./",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hamitahm",
    creator: "@hamitahm",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-CA"
      className={`${newsreader.variable} ${jetbrainsMono.variable} ${hankenGrotesk.variable}`}
    >
      <head>
        {/* Google Tag Manager.
            lazyOnload (was afterInteractive): GTM pulls ~158KiB and was the main
            source of long tasks / TBT on mobile. Deferring it until the browser is
            idle keeps it off the critical path. Trade-off: tags fire a beat later,
            so a visitor who bounces in well under a second may go uncounted. */}
        {/* GA4 bot guard (2026-11-15). A crawler hit /blog/how-to-check-ai-visibility
            ~5x a day from Oct 18 (168 sessions in 28 days): Chrome on "iOS 27.0.1",
            google / organic referrer, every session a new user, 0s engagement, 0
            events, while Search Console showed 0 clicks for that page. It made the
            page look like the site's top organic landing page. GTM (and so GA4 and
            Clarity) is not loaded for that exact fingerprint on that exact page.
            Narrow on purpose: any other page, OS version or browser is untouched.
            Remove once the pattern stops showing in GA4 (OS with version report). */}
        <Script id="gtm-init" strategy="lazyOnload">
          {`if(!(navigator.userAgent.indexOf('CriOS/')>-1&&navigator.userAgent.indexOf('OS 27_0_1 ')>-1&&location.pathname.indexOf('/blog/how-to-check-ai-visibility')===0))(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {/* Google Ads conversion tracking. The Ads account and GTM container live
            under different Google logins, so the Ads destination is registered
            directly here. gtag shares the existing dataLayer and queues conversion
            commands until its library has loaded. */}
        <Script
          id="google-ads-library"
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config','${GOOGLE_ADS_ID}');`}
        </Script>
        {/* GA4 and Microsoft Clarity both fire via GTM: no standalone gtag or
            clarity snippet here. See the Clarity note at the top of this file
            before adding either back. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteStructuredData),
          }}
        />
      </head>
      <body>
        {/* GTM noscript fallback */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* Single delegated listener: the only source of `cta_click` (CIT-05). */}
        <CtaTracker />
        <AttributionCapture />
        {/* Booking CTAs open Cal.com as an on-site pop-up so the booking conversion can fire. */}
        <CalBookingEmbed />
        <Nav />
        <main>{children}</main>
        <Footer />
        <StickyCheckerCta />
      </body>
    </html>
  );
}
