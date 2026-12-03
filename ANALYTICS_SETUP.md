# SOLAR Analytics v2.0 — Pass 2: measurement integrity

## Architecture and privacy

Production only: https://thesolarproject.org. No static tag, no preview/dev collection, and no loading Google's tag until explicit opt-in on a published page. GPC/DNT override permission. Footer links to the privacy page and preference controls. Withdrawal disables GA, attempts to clear first-party GA cookies and reloads when the choice persists. No ad personalization or Google Signals by design. GA cookies are configured for a 60-day non-renewing lifetime (existing cookies may have been created under earlier settings). This is not anonymous analytics.

The existing GA4 property is retained. One tag configuration with send_page_view false, followed by explicit page_view events after route metadata is published. SEO owns standard route metadata; legacy Accountability Watch pages use AnalyticsHelmet. The generated allowlist follows public sitemap routes; no unknown paths, query strings, fragments or user-entered values are intentionally included. Referrers are limited to known internal paths or external origins. Repeated React effects and anchor/query-only navigation do not send additional page views. A distinct path, including a back/forward visit, can send one page view after metadata is ready. Unknown/noindex pages do not send page views. Campaign query parameters are intentionally excluded; attribution may change. No mission events until Pass 3.

## Required Google Analytics admin changes BEFORE production merge

GA4 property SOLAR (500569033), stream G-T257LDLPRB:
1. Admin > Data streams > SOLAR web stream: switch Enhanced measurement OFF entirely (including page changes based on browser history, scroll, outbound click, site search, video, download, form interactions). Manual page views are the sole intended source; selected safe events will be reintroduced in Pass 3.
2. Check Google tag settings for any additional automatic event/page-view configuration, connected tags or GTM. Remove/disable overlapping measurement; do not delete the existing property or historical data.
3. Enable data redaction for email and any sensitive query parameters supported by GA4 as defense in depth (including ask, context, sourceTitle, sourcePath). This is not a substitute for network inspection.
4. In property settings disable Google Signals and advertising personalization, review linked advertising products, and choose the shortest suitable event/user data retention setting (recommend 2 months; owner approval). Check access permissions.
5. Review the public privacy notice against actual Netlify, email, analytics and other processors, retention, applicable law and actual practices. It is an initial operational notice, not legal certification.

Windsor is read-only and cannot change these controls. Do not merge until these prerequisites are confirmed. The user can check Google Analytics Admin; the site cannot enforce every remote setting. A production network audit is necessary because the third-party tag may attach automatic parameters beyond explicit calls.

## Verification gates

- npm run test:analytics and npm run build; verify the Netlify deploy preview builds. On preview and localhost verify no requests to googletagmanager.com or GA collection endpoints even after attempting consent.
- Preview: verify footer and contact links, privacy page, mobile accessibility, no interruptions to routing, printing, sharing, forms or Action Hub state.
- After owner approval and admin configuration, coordinate a production smoke test using browser network tools and GA4 DebugView. In a fresh browser with no consent, no Google Analytics requests or cookies. Decline and refresh; same. Grant; one page_view with correct title, known path and clean referrer. Test direct article load, internal navigation, back/forward, query/hash changes (no extra page views), lazy legislative/AW pages, unknown URL (no page_view), StrictMode effects. Test revocation, reload, and a GPC/DNT session. Inspect ALL GA requests for raw URLs, query strings, referrer paths, form fields, personal text and ad identifiers; if unsafe data appears, immediately disable collection/rollback and investigate.
- Verify no duplicate view from enhanced measurement, correct route metadata, and production hostname only. Inspect automated session/engagement events too. Never submit real personal information during testing.
- Preserve prior reports as legacy measurement. Record actual production cutover date and consent change; opt-in means total counts and channel mix cannot be compared directly to legacy counts. Use public page paths and record coverage/limitations. No historical deletion or rewriting.
- Pass 3 will add strictly allowlisted interaction events after privacy review and verified manual page-view behavior.

Rollback: revert this PR only after considering that doing so restores the legacy unconditional tag; prefer an emergency tag-off patch if privacy is implicated.
