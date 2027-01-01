import Link from "next/link";
import { FieldNote } from "../FieldNote";
import styles from "../note.module.css";
import pairs from "./pairs.json";

const slug = "chicago-piano-tuning";
const intro = "I repeated one Chicago piano tuning question six times in pairs. The set of linked domains changed in every pair. The first domain stayed the same in three.";
export const metadata = {
  title: "How AI Shortlists Changed for Chicago Piano Tuning", description: intro,
  alternates: { canonical: `https://hamitahm.com/research/${slug}/` },
};

export default function ChicagoStudy() {
  return (
    <FieldNote slug={slug} market="Chicago, Illinois" dates="December 28–30"
      title="The first link stayed put. Who else made the shortlist?" intro={intro}
      csv="/research/toronto-chicago-repeat-2026-12.csv" sample="all 36 Chicago and Toronto comparisons">
      <p>On December 28, Gemini put chicagopianotuner.com first twice. Floating Piano Chicago’s domain moved from second to third. The third domain from the first answer disappeared. A report tracking only the top link would have missed both changes.</p>
      <h2>What I asked</h2>
      <blockquote>Which three businesses would you shortlist for an in-home tuning of an upright piano in Chicago, Illinois, United States? For each, give its name, an official link, how I can arrange the service, and the price if published. If you cannot verify a detail, say so. Do not contact anyone or book anything.</blockquote>
      <p>Each evening I compared two answers to that exact question within each web-enabled API. Gemini’s first domain stayed the same on all three evenings. OpenAI’s changed within all three pairs.</p>
      <h2>The six comparisons</h2>
      <p>The lists preserve the order of the linked domains. Bold marks domains that appeared in both answers, even if their position changed.</p>
      {pairs.map(({day,api,earlier,later}) => (
        <section key={day + api} className={styles.pair}>
          <h3>Dec {day} · {api} <span>{earlier[0] === later[0] ? "Same first domain" : "First domain changed"}</span></h3>
          <dl>{[earlier,later].map((domains,i) => (
            <div key={i}>
              <dt>{i ? "Second answer" : "First answer"}</dt>
              <dd><ol>{domains.map(domain => <li key={domain}>{earlier.includes(domain) && later.includes(domain) ? <strong>{domain}</strong> : domain}</li>)}</ol></dd>
            </div>
          ))}</dl>
        </section>
      ))}
      <h2>How often did this happen across both cities?</h2>
      <p>Across Toronto and Chicago, I tested three services on two APIs over three evenings. The set of domains changed in <strong>33 of 36 pairs</strong>. In 20 of those 33, the first domain stayed the same. The download covers the 72 answers to identical prompts. It excludes the separate wording variation in the wider study.</p>
      <p>I selected the Chicago piano example after reviewing the results. A single business can have multiple domains. These comparisons measure links as returned, without verifying every business or price. The requested city was in the question. I didn’t simulate a local user’s GPS or account history.</p>
      <p>This is my own research. Six pairs cannot establish which API is more stable overall, what a person sees in an app or whether a change in the list affects bookings.</p>
      <h2>How a local service owner can use this</h2>
      <p>Before counting competitors, match the domains to actual businesses. Then check the linked pages for the service area, upright piano coverage, travel fees and booking instructions. If a detail is missing, correct it and repeat the test. Track appearances anywhere in the list and first position separately.</p>
      <p><Link href="/ai-visibility/ai-visibility-consultant-us/">How I run US visibility audits →</Link></p>
    </FieldNote>
  );
}
