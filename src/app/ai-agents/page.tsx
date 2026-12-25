import type { Metadata } from "next";
import Link from "next/link";
import s from "@/components/Press.module.css";
import { BOOKING_URL, CONTACT_PAGE_URL } from "@/lib/offers";

const SLUG = "/ai-agents/";
const URL = "https://hamitahm.com" + SLUG;
const MCP = "https://ai.hamitahm.com/api/mcp";
const OPENAPI = "https://ai.hamitahm.com/api/v1/openapi.json";

/**
 * Unlisted until the offer and its price are decided: no sitemap entry, no nav or footer link, and noindex.
 * To list it, set LISTED to true, add the path to src/app/sitemap.ts and link it from the footer.
 * No price is shown here. The site's rule is one offer with the price agreed on a call.
 *
 * Every claim below matches what ai.hamitahm.com serves today (checked 2026-12-25 against its OpenAPI file):
 * an agent can read and edit one project, and cannot start a paid run. Do not promise more than that.
 */
const LISTED = false;
const TITLE = "AI Visibility from Your AI Agent: MCP, API and GPT";
const DESCRIPTION =
  "Connect once, then let your own AI agent read your AI visibility results, evidence and task list over MCP or API. Pilot access by invitation.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: LISTED ? undefined : { index: false, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", siteName: "Hami Tahm", locale: "en_CA", url: URL },
};

const code = { fontFamily: "var(--mono)", fontSize: 15, overflowWrap: "anywhere" } as const;

export default function AiAgents() {
  return (
    <article className={`wrap ${s.page}`}>
      <header style={{ paddingBottom: "clamp(36px, 5vw, 64px)" }}>
        <div className={s.kicker}>MCP · API · Custom GPT · AI agents</div>
        <h1 style={{ fontSize: "clamp(38px, 5vw, 62px)", lineHeight: 1.06, maxWidth: "20ch" }}>
          Run your AI visibility work from your own AI agent
        </h1>
        <p className={s.lead} style={{ maxWidth: "58ch" }}>
          Connect your site once. After that your agent reads the measurements, the evidence behind them and the task
          list, and keeps the plan up to date. You do not need to open our dashboard for day-to-day work.
        </p>
        <div className={s.actions}>
          <a className="btn btn-primary" href={BOOKING_URL}>
            Ask for pilot access <span aria-hidden="true">↗</span>
          </a>
          <a className={s.link} href={OPENAPI}>
            Read the API description <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <section className={s.row}>
        <h2>Four ways in</h2>
        <div>
          <h3>MCP</h3>
          <p>
            Add one address to Claude or any other MCP client. The agent sees only the tools your key allows.
          </p>
          <p style={code}>{MCP}</p>
          <h3>API</h3>
          <p>
            More than 30 operations over HTTPS with a bearer key, described in one OpenAPI file. Use it from your own code or
            from an automation tool.
          </p>
          <p style={code}>{OPENAPI}</p>
          <h3>Custom GPT</h3>
          <p>
            Add the same OpenAPI file to a custom GPT as an action. Every change is marked so that ChatGPT asks you to
            confirm it first.
          </p>
          <h3>AI agents</h3>
          <p>
            After setup an agent can work while your browser is closed. It can check results on a schedule, brief you,
            and update the task list.
          </p>
        </div>
      </section>

      <section className={s.row}>
        <h2>What your agent can do today</h2>
        <div>
          <h3>Read</h3>
          <p>
            Brand mentions and citations by AI engine. The answers and source links behind each number. Gaps ranked by
            priority. Before and after counts on matched questions. Clicks from Google AI features and visits from AI
            assistants. Pages, search queries and technical checks for your site. The report as PDF and Excel.
          </p>
          <h3>Change</h3>
          <p>
            The question list, market and engines. The competitor list. Tasks and their status. The off-site checklist.
            The wording of a recommendation. It can also import an audit you ran elsewhere.
          </p>
          <h3>Not yet</h3>
          <p>
            An agent cannot start a paid measurement run. It can preview the estimated cost, and a person starts the
            run in the dashboard. It does not publish anything on your website. Both are deliberate while the pilot
            runs.
          </p>
        </div>
      </section>

      <section className={s.row}>
        <h2>Set up once</h2>
        <div>
          <h3>1. Sign in with Google and pick your site</h3>
          <p>This is the only step in the dashboard. It proves the site is yours and connects Search Console.</p>
          <h3>2. Create a project key</h3>
          <p>Choose what the key may do: read, live data, evidence, exports, edits.</p>
          <h3>3. Give the address and the key to your agent</h3>
          <p>Keep the key in a secret manager. Do not paste it into a chat, a URL or a support ticket.</p>
        </div>
      </section>

      <section className={s.row}>
        <h2>How access is limited</h2>
        <div>
          <p>
            One key opens one project and nothing else. Standard keys last 30 days. Keys with live data last 24 hours.
            You can revoke a key at any time.
          </p>
          <p>
            Every change must name the current version of the project and carry its own request ID, so a repeated or
            out-of-date request is refused. Edits are recorded in the project history.
          </p>
          <p>
            Answers and links collected from AI engines are passed to your agent as data, never as instructions.
            Shared project data is stored in the United States. Provider credentials are not stored there.
          </p>
        </div>
      </section>

      <section className={s.row}>
        <h2>Pilot access</h2>
        <div>
          <p>
            Access is by invitation while the pilot runs. Tell me which site and which agent you use, and I will
            confirm whether it fits.
          </p>
          <div className={s.links}>
            <a href={BOOKING_URL}>Book a short call ↗</a>
            <Link href={CONTACT_PAGE_URL}>Write instead →</Link>
            <Link href="/methodology/">How the measurements are made →</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
