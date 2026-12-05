# SOLAR Analytics v2.0 — Pass 3 event catalog

Purpose: maximize actionable audience insight without sending free text or personal details to Google. Existing Pass 2 region/consent gate, clean metadata, page-view deduplication and production-only origin remain in force. Events do not queue/replay actions before eligibility or after opt-out. No automatic Enhanced Measurement reactivation.

| Event | Meaning | Parameters |
| --- | --- | --- |
| solar_search | Settled search after 900 ms; no individual keystrokes | search_surface, search_topic, result_band, optional state_code |
| solar_search_select | Site search result clicked | search_surface, target_path |
| solar_resource_select | Click on a known public resource, article, state, tracker or Action Hub link | target_path |
| solar_outbound | Click on vetted employment link or approved public resource domain | resource_id or resource_domain |
| solar_share | Share control selected, or successful link copy | share_method |
| solar_read_depth | Long article scroll crosses 25/50/75/90% | depth |
| solar_form | Known form start, submission attempt, or HTTP result | form_type, form_stage |
| solar_advocacy | Contextual action clicked, draft available, successful copy, print request or reset | advocacy_action, policy_topic, recipient_type, message_format, optional source_path |
| solar_script_copy | Successful shared script copy (not message contents) | none |
| solar_print | Employment directory or empty Action Hub print requested | none |

Each uses Pass 2 page_location/page_title/page_referrer. No raw text, form values, recipient name, user perspective, search query, draft, email, phone, arbitrary URL, query string, or hash is intentionally emitted. Search topic classification occurs locally; other is a real category, not a missing value. Result bands reflect displayed/matched count, not exact counts; site search is capped at eight results. Search edits that settle are counted separately, so searches are not unique people. Clicks are intentions, not confirmed navigation, applications, messages sent, shares published, or actual reading. A scroll threshold is only a proxy. Contact form submission is an attempt, not confirmed delivery; resource request and newsletter success means an HTTP success response, not a confirmed human recipient. No file downloads tracked yet: no public static document assets were found; add explicit published download IDs when available. Individual bill and jurisdiction tracking deferred until a trusted published metadata catalog is available; never use raw Action Hub URL parameters. State codes reflect selected public topics, not visitor residence. No visitor identity or perspective dimension.

## GA4 reporting setup after deployment
Register event-scoped custom dimensions for search_surface, search_topic, result_band, state_code, target_path, resource_id, resource_domain, share_method, form_type, form_stage, advocacy_action, policy_topic, recipient_type, message_format, source_path, and a custom metric or dimension for depth if needed. Register only useful dimensions; check existing quotas and definitions first. Custom definitions are not retroactive. Keep Enhanced Measurement off. Consider key events only after real event counts are verified; do not classify draft generation or clicks as confirmed advocacy outcomes.

## Acceptance
- CI and Netlify preview build; preview must never send GA traffic.
- Owner approved regional default and confirmed production policy endpoint / privacy page. Pass 2 operationally complete; actual network/DebugView inspection is still outstanding. Do not merge this PR until review and a synthetic browser network test can verify actual requests, including automatic events and absence of raw query/text or advertising data.
- Test navigation, searches containing synthetic identifying text, zero results, approved/unknown external domains, share, copying, contact attempts, Netlify HTTP outcome, read milestones, Action Hub public selections, opt-out/reload, GPC/DNT, non-US and unknown-region policy. Do not submit real personal information or real advocacy messages in testing.
- Use event reports with custom dimensions after deployment; compare only with post-cutover baseline. Maintain event catalog as the source of truth. 
