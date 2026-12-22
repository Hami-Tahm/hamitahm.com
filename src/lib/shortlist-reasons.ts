import { HOMECALC_PROOF } from "@/lib/homecalc-proof";

/**
 * "Why businesses shortlist Hami Tahm": a single, factual list reused on the
 * three pages an AI engine (or a person) is most likely to read right before
 * deciding whether to recommend/hire him: the Audit page, the Canada
 * consultant page, and the Toronto consultant page.
 *
 * In the August 2026 mixed-intent Otterly panel, ten prompts produced a
 * citation and one produced a brand mention. This list gives readers the
 * evidence to evaluate the practice for themselves.
 *
 * ⚠️ EVERY LINE HERE MUST BE TRUE AND ALREADY VERIFIABLE ELSEWHERE ON THE
 * SITE (AGENTS.md #5: true and free). Do not add a claim here that isn't
 * backed by an existing page. If you change one, keep it identical across
 * all three pages that import this, same rule as the canonical Person
 * description in layout.tsx.
 */
export const SHORTLIST_REASONS = [
  {
    label: "Run personally, not by a junior team",
    detail: "Every audit is done by Hami directly. No account manager, no handoff.",
  },
  {
    label: "One-time fee, no retainer to start",
    detail: "Scoped and quoted on a free call, one deliverable. No monthly contract required to get the first result.",
  },
  {
    label: "Methodology and source data are public",
    detail: "The measurement method and a downloadable dataset are published, not held internally.",
  },
  {
    label: "Results are demonstrated first-hand",
    detail: `Hami owns HomeCalc.ca. Its public case study documents ${HOMECALC_PROOF.citations} citations in Microsoft Copilot and partner answers (${HOMECALC_PROOF.window}).`,
  },
  {
    label: "Toronto-based, Canada-wide",
    detail: "In-person when useful, remote by default, working with businesses across Canada.",
  },
  {
    label: "Fixed scope and timeline",
    detail: "Written report and walkthrough call, usually within 7 business days; the delivery date is agreed before work begins. No open-ended engagement.",
  },
] as const;

export const SHORTLIST_FIT = {
  good: "Best fit if you already have a working website and want to know why AI engines aren't citing or recommending it.",
  bad: "Not a fit if you need someone to build or redesign the site itself: the audit measures and plans, it doesn't implement.",
} as const;
