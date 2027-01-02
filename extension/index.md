# Skribly Extension

> Browser extension for local WCAG 2.2 audits, DOM SEO and Web Vitals checks, two-phase consent probing, guided manual checks, and unified report exports.

Skribly Extension (`skribly/extension`) runs local accessibility, performance, SEO, and consent checks directly in your browser without sending page data to external servers.

:::note[Not released yet]
The extension is in development and is in no browser store yet. This page describes how it will work.
:::

## Supported browsers and minimal permissions

- **Chrome, Edge, and Firefox:** built from one Manifest V3 codebase (`side_panel` on Chromium, `sidebar_action` on Firefox).
- **Minimal permissions:** the only required permissions are `activeTab`, `scripting`, `storage` (plus `sidePanel` on Chromium). Manifest linting rejects `<all_urls>`, required host permissions, and `unsafe-eval`.
- **Optional permissions:** when you choose to read cookie details, starting the check asks for `cookies` and access to the one site under check. The extension gives back the access it gained when the check ends. Without that access, the check still reads the cookies that scripts on the page can read.
- **Automatic redaction:** URLs and HTML snippets strip credentials, sensitive query parameters, form values, emails, and bearer tokens before anything is stored, exported, or sent to Skribly Tracker.

## Audit engines and guided checks

- **WCAG 2.2 A and AA:** runs unmodified bundled `axe-core` together with the shared Skribly WCAG rules (`focus-order`, `focus-visible`, `focus-not-obscured`, `target-size`).
- **Guided manual checks:** eight structured checks (keyboard-only navigation, skip link, visible focus, 200% zoom and 320 px reflow, alt text meaning, captions, error messages, reading order) wired directly into the side panel as `pass`, `fail`, or `not_applicable` and included in JSON, Markdown, and Print HTML exports.
- **Performance and SEO:** Core Web Vitals (`LCP`, `CLS`, `INP`, `TTFB`) and DOM SEO checks (`<title>`, meta description, canonical, viewport, `lang`, `<h1>`, crawlability) run automatically during every audit and display an impact-ordered list plus a 0–100 SEO score in the side panel.
- **Passive pre-consent and two-phase consent probe:** records third-party `<script src>` origins, beacons, cookie names, and `localStorage`/`sessionStorage` keys before consent (and after clicking Reject in the two-phase collector) using eTLD+1 matching, never recording cookie or storage values.

## Reports, trends, and optional local helper

- **Unified exports:** Markdown, JSON (`AuditReportV1`), and print-to-PDF HTML with engine versions, prioritised fixes, manual checks, and a mandatory non-compliance disclaimer at top and bottom.
- **Live trends and confirmation-gated Tracker handoff:** compares each run against the previous snapshot of the same URL (`Fixed`, `New`, `Regressed`) and lets signed-in users open redacted Tracker issues directly from WCAG finding cards after explicit confirmation.
- **Optional local AI helper:** disabled by default in Options; when enabled, connects strictly to `localhost` or `127.0.0.1` with an allowlisted model and adds an **Explain locally** button on WCAG finding cards that sends only redacted finding data.
