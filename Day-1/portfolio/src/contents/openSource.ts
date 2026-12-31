import { Contribution } from "@/types";

/** Merged pull requests outside Soumava's own and Team Shiksha's repositories. */
export const mergedPullsHref =
  "https://github.com/search?q=author%3ASoumava-221B+is%3Apr+is%3Amerged+-user%3ASoumava-221B+-org%3ATeamShiksha&type=pullrequests";

export const contributions: Contribution[] = [
  {
    project: "Kestra",
    stack: "Vue, TypeScript",
    summary:
      "Removed every explicit use of TypeScript’s “any” type from 22 design-system form components, made five of them generic over their value type, and fixed the type mismatches this exposed in calling code.",
    pulls: [
      { number: 20222, href: "https://github.com/kestra-io/kestra/pull/20222" },
    ],
  },
  {
    project: "DocsGPT",
    stack: "Python, React",
    summary:
      "Added Twelve Data as an OAuth-authenticated MCP connector, so agents can answer market-data questions. Includes contract tests, a duplicate-key guard and translations in seven languages.",
    pulls: [
      { number: 3071, href: "https://github.com/arc53/DocsGPT/pull/3071" },
    ],
  },
  {
    project: "Interledger Publisher Tools",
    stack: "React, TypeScript",
    summary:
      "Redesigned the content section shared by the Banner, Widget and Paywall builders, with one title input, a collapsible message card and an accessible toggle switch.",
    pulls: [
      {
        number: 893,
        href: "https://github.com/interledger/publisher-tools/pull/893",
      },
      {
        number: 890,
        href: "https://github.com/interledger/publisher-tools/pull/890",
      },
    ],
  },
  {
    project: "VocaPhone",
    stack: "Kotlin, Android",
    summary:
      "Designed and shipped the usage statistics page: lifetime totals, speaking speed, streaks and seven-day activity, with word counting that works across languages.",
    pulls: [
      { number: 267, href: "https://github.com/VocaHQ/vocaphone/pull/267" },
    ],
  },
];
