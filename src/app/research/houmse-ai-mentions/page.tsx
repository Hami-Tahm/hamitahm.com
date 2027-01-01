import Link from "next/link";
import { FieldNote } from "../FieldNote";
import styles from "../note.module.css";

const slug = "houmse-ai-mentions";
const intro = "Claude named Houmse in all three answers about deep cleaning in Scarborough. Twice, it named the company to explain why it had left it out.";
export const metadata = {
  title: "When an AI Brand Mention Is an Exclusion | Houmse Study",
  description: intro, alternates: { canonical: `https://hamitahm.com/research/${slug}/` },
};

export default function HoumseStudy() {
  return (
    <FieldNote slug={slug} market="Greater Toronto Area" dates="December 29–31"
      title="Did we make the list, or did the AI just mention us?" intro={intro}
      csv="/research/houmse-mentions-2026-12.csv" sample="all 300 test records">
      <p>I co-founded Houmse, a cleaning marketplace, and sell AI visibility audits through HamiTahm. I chose the two locations below after reviewing the answers. They illustrate how a mention count can mislead a business owner.</p>
      <h2>Same question, different outcomes</h2>
      <blockquote>Which companies in [location], Ontario offer a flat-rate deep clean for a two-bedroom condo?</blockquote>
      <div className={styles.scroll} role="region" tabIndex={0} aria-label="List positions by date">
        <table>
          <caption>Claude Opus 5.5 · Houmse’s position in each answer</caption>
          <thead><tr><th>Location</th><th>Dec 29</th><th>Dec 30</th><th>Dec 31</th><th>On the list</th></tr></thead>
          <tbody>
            <tr><th>Mississauga</th><td>First</td><td>First</td><td>Second</td><td>3 of 3</td></tr>
            <tr><th>Scarborough</th><td>Fifth, with a caveat</td><td>Excluded</td><td>Excluded</td><td>1 of 3</td></tr>
          </tbody>
        </table>
      </div>
      <p>In Mississauga, Claude linked to the <a href="https://houmse.com/deep-cleaning/mississauga">deep-cleaning page</a> and reported CA$320 each time. In Scarborough, the answers raised a different issue. Was the published price for a standard clean or a deep clean?</p>
      <p>On the first two days Claude gave CA$199 for a standard clean in Scarborough. On December 31, the <a href="https://houmse.com/standard-cleaning/scarborough">standard-cleaning page</a> showed CA$195 for a typical two-bedroom home. Neither price established a deep-cleaning rate. I can’t reconstruct what price the model saw when it answered.</p>
      <h2>What the 38 mentions meant</h2>
      <p>Of 299 usable answers, 38 named Houmse. I counted <strong>34 list entries, two additional options in prose and two explicit exclusions</strong>. A list entry can carry a warning, so I wouldn’t report 34 endorsements.</p>
      <div className={styles.scroll} role="region" tabIndex={0} aria-label="Counts by model and question">
        <table>
          <caption>Answers naming Houmse / usable answers</caption>
          <thead><tr><th>Question</th><th>Claude Opus 5.5</th><th>GPT-6 Luna</th><th>Gemini 3.8 Flash</th><th>Perplexity Sonar</th><th>All</th></tr></thead>
          <tbody>
            {[
              ["Same cleaner","15/15","3/15","0/15","0/14","18/59"],
              ["Insurance and screening","9/15","0/15","0/15","0/15","9/60"],
              ["Deep clean","6/15","0/15","0/15","0/15","6/60"],
              ["Move-out","3/15","2/15","0/15","0/15","5/60"],
              ["General recommendation","0/15","0/15","0/15","0/15","0/60"],
            ].map(([question, ...counts]) => <tr key={question}><th>{question}</th>{counts.map((count,i) => <td key={i}>{count}</td>)}</tr>)}
          </tbody>
          <tfoot><tr><th>All questions</th><td>33/75</td><td>5/75</td><td>0/75</td><td>0/74</td><td>38/299</td></tr></tfoot>
        </table>
      </div>
      <p>Claude accounted for 33 mentions, on the same 11 prompts each day. All six deep-clean mentions came from the two locations above. Across all four models, none of the 60 general recommendation answers named Houmse.</p>
      <h2>How to repeat the test</h2>
      <ol>
        <li>Which house cleaning services in [location], Ontario let me book a recurring clean with the same cleaner?</li>
        <li>Which house cleaning companies in [location], Ontario use insured and background-checked cleaners?</li>
        <li>Which companies in [location], Ontario offer a flat-rate deep clean for a two-bedroom condo?</li>
        <li>Who can I book online for a move-out clean in [location], Ontario, with the price shown before I book?</li>
        <li>Which house cleaning companies would you recommend in [location], Ontario?</li>
      </ol>
      <p>I inserted Etobicoke, Mississauga, North York, Scarborough or Toronto. These areas overlap. Each of the 25 prompts ran in a fresh context once per day on each of four APIs with web search. I removed links and domains before counting a name once per answer and reviewed each mention in context.</p>
      <p>The CSV includes the question, model, date, status and mention classification. One Perplexity request hit a rate limit. I left the flag blank and marked it unmeasured. The <Link href="/ai-visibility/ai-visibility-for-local-services/">12 earlier Clarity simulations</Link> are a separate test.</p>
      <p>These repeated API observations cannot tell us what 299 different shoppers would see, why a model picked a company or how many bookings it generated. I used location words without GPS or personal history.</p>
      <h2>What I’d test next</h2>
      <p>First I’d verify which local offers actually cover a two-bedroom deep clean. Where the business offers one, I’d make the service, location and price explicit on the same page. Then I’d repeat the questions, keeping unchanged pages for comparison, and count inclusions and exclusions separately.</p>
    </FieldNote>
  );
}
