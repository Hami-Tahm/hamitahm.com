import Link from "next/link";
import { PressHero } from "@/components/PressHero";
import s from "@/components/Press.module.css";
import { pressMetadata, hostIntro } from "@/lib/press";

export const metadata = pressMetadata(
  "/speaker/",
  "Hami Tahm | AI Search Speaker for Podcasts and Events",
  "Explore talks on AI search, AEO and GEO with Toronto consultant Hami Tahm. Find a host introduction, audience takeaways and contact for speaking invitations.",
);

const talks = [
  {
    audience: "Marketing leaders and founders",
    title: "Your site got the citation. Who got the customer?",
    detail: "We read one AI answer three ways. Which business gets a link? Which one gets named? Which one does the answer tell a buyer to call? You’ll leave with a way to score all three in your own reports.",
    href: "/research/",
    link: "See the Canadian calculator study",
  },
  {
    audience: "Agency teams",
    title: "Why does ChatGPT recommend our competitor?",
    detail: "Bring a question a client actually asked. I’ll show how to compare answers across search tools, trace a claim back to its source and pick one change to test with the client’s team.",
    href: "/ai-visibility/sample-report/",
    link: "Explore a sample audit",
  },
  {
    audience: "Real estate and mortgage professionals",
    title: "What buyers ask before they call a broker",
    detail: "Using my own site, HomeCalc.ca, I’ll show how a question about closing costs can lead to a calculator, a lender or a local expert. We’ll build a short list of questions to recheck in your market.",
    href: "/case-studies/homecalc-ai-benchmark-canada/",
    link: "Read the HomeCalc case study",
  },
];

export default function SpeakerPage() {
  return (
    <article className={`wrap ${s.page}`}>
      <PressHero speaker lead="I’m a Toronto-based AI visibility consultant and researcher working with businesses in Canada and the United States. I founded HomeCalc.ca. In talks, workshops and podcast interviews, I show which businesses appear in AI answers and how to check the evidence behind a recommendation." />
      <section className={s.row}>
        <h2>Talks and workshops</h2>
        <div>
          {talks.map(talk => (
            <div className={s.talk} key={talk.title}>
              <div className={s.audience}>{talk.audience}</div>
              <h3>{talk.title}</h3>
              <p>{talk.detail}</p>
              <Link className={s.link} href={talk.href}>{talk.link} →</Link>
            </div>
          ))}
        </div>
      </section>
      <section className={s.row}>
        <h2>Host introduction</h2>
        <div>
          <blockquote>“{hostIntro}”</blockquote>
          <Link className={s.link} href="/media-kit/">Bios, research and photo requests →</Link>
        </div>
      </section>
      <section className={s.row}>
        <h2>Invite Hami</h2>
        <div>
          <p>Tell me who will be in the room, the question you want answered, your preferred date and time zone, and whether the session is online or in person.</p>
          <div className={s.links}>
            <a href="mailto:hami@hamitahm.com?subject=Speaking%20invitation">hami@hamitahm.com ↗</a>
            <Link href="/hami-tahm/">About Hami →</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
