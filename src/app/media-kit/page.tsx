import Link from "next/link";
import { PressHero } from "@/components/PressHero";
import s from "@/components/Press.module.css";
import { pressMetadata, shortBio, fullBio, hostIntro } from "@/lib/press";
import { BOT_CHART, RESEARCH } from "@/lib/research";

export const metadata = pressMetadata(
  "/media-kit/",
  "Hami Tahm Media Kit | AI Search Research and Biography",
  "Short and extended bios, interview topics, research data, photo requests and press contact for Hami Tahm, an AI visibility consultant in Toronto.",
);

const bios = "Short bio\n" + shortBio + "\n\nExtended bio\n" + fullBio + "\n\nHost introduction\n" + hostIntro +
  "\n\nContact\nhami@hamitahm.com\nhttps://hamitahm.com/media-kit/\n";

export default function MediaKit() {
  return (
    <article className={`wrap ${s.page}`}>
      <PressHero lead="I study what buyers see when they ask AI for a recommendation. I can walk you through the original questions, the answers and the evidence behind a story." />
      <section className={s.row}>
        <div>
          <h2>Biographies</h2>
          <a className={s.link} download="Hami-Tahm-bios.txt" href={"data:text/plain;charset=utf-8," + encodeURIComponent(bios)}>Download bios (.txt) ↓</a>
        </div>
        <div>
          <h3>Short bio</h3>
          <p>{shortBio}</p>
          <h3>Extended bio</h3>
          <p>{fullBio}</p>
          <Link className={s.link} href="/hami-tahm/">Background and official profiles →</Link>
        </div>
      </section>
      <section className={s.row}>
        <h2>Story ideas</h2>
        <div>
          <h3>What drove a 28% rise in AI bot traffic?</h3>
          <p>On my site, one operator accounted for the entire increase. I can show how splitting the logs by operator changed the conclusion.</p>
          <div className={s.links}>
            <Link href="/blog/ai-bot-activity-vs-citations/">Study and data</Link>
            <a href={BOT_CHART.png} download>Chart for publication (.png) ↓</a>
            <a href={BOT_CHART.svg} download>Chart (.svg) ↓</a>
          </div>
          <p>The chart compares requests and citations for eight busy pages and one essay. Suggested source line: {BOT_CHART.credit}</p>
          <h3>Can AI cite a company without naming it?</h3>
          <p>In a December 2026 test of five questions from Canadian mortgage brokers, ChatGPT linked to HomeCalc in three answers and named it in two. One link appeared on a source card alone. I own HomeCalc. This was a single day of testing.</p>
          <div className={s.links}>
            <Link href="/research/">Read the study</Link>
            <a href="/research/canada-calculator-visibility-2026-12-18.csv" download>Download the observations (.csv) ↓</a>
          </div>
          <h3>What happens after a citation?</h3>
          <p>I compared three months of citation data for two sites I own. I can show how to check a visibility claim against search traffic and explain why a citation count alone cannot tell you how many people became customers.</p>
          <div className={s.links}>
            <Link href="/blog/ai-citation-study/">Read the analysis</Link>
            {RESEARCH.doi && <a href={`https://doi.org/${RESEARCH.doi}`}>Archived dataset ↗</a>}
          </div>
        </div>
      </section>
      <section className={s.row}>
        <h2>Press enquiries</h2>
        <div>
          <h3>Interviews and photography</h3>
          <p>Send the publication name, topic and deadline. For a headshot, include the size and crop you need so I can confirm the file and credit for your piece.</p>
          <div className={s.links}>
            <a href="mailto:hami@hamitahm.com?subject=Press%20enquiry">hami@hamitahm.com ↗</a>
            <Link href="/speaker/">Talks and host introduction →</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
