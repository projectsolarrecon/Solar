# SOLAR 2.0 — P1A Technical & Visual Audit

**Version:** 1.0 · December 12, 2026  
**Status:** Preliminary read-only audit complete; execution baseline (P1B) pending  
**Companion:** SOLAR 2.0 Master Project Specification v1.0  
**Repository:** [projectsolarrecon/Solar](https://github.com/projectsolarrecon/Solar)  
**Main branch commit reported by GitHub at final audit check:** `a6ddfed524fedab16ff6fc3545f2186ea90f2ae6` ([commit](https://github.com/projectsolarrecon/Solar/commit/a6ddfed524fedab16ff6fc3545f2186ea90f2ae6)). Earlier source reads used main, not an independently pinned checkout. Reconcile this snapshot before execution.

## 1. Executive finding

SOLAR has matured into an independent editorial publication, public reference library, reporting platform and advocacy tool. Its content and newer components are substantially more mature than its original organizational landing-page design. Option B remains the appropriate scope: improve discovery, accessibility, consistency and publishing efficiency without a framework rewrite, bulk content conversion or URL migration.

All 13 requested visual areas have been reviewed through owner-supplied Android screenshots. Desktop-mode screenshots are useful responsive-design evidence but are not true desktop viewport tests. The audit covers representative portions rather than every page or interaction. Source review used the existing GitHub connector. No source files were modified; no deployment or merge was initiated. No Work or Codex assignment was launched for this audit. Actual account allowance consumption is not available.

The strongest functional finding is the inadequate site-wide search catalog. The strongest apparent accessibility defect is dark text on dark Registry Hub section bands. The greatest structural risk is the coupling of routing, sitemap generation, indexing tests and the analytics allowlist. The strongest opportunity for recurring savings is reducing repeated publishing edits. Preserve the newer content patterns, not just the content itself.

## 2. Repository baseline

| Item | Observed baseline | Interpretation |
|---|---:|---|
| Tracked files | 402 | Not all application logic |
| Blog directory files | 96 | Includes more than published metadata |
| Resource directory files | 100 | Includes dated reports and other files |
| Explicit JSX route declarations | 141 | Dynamic routes not individually counted |
| App.tsx imports | 145 | Maintenance and potential loading concern |
| Committed sitemap distinct URLs | 229 | Not proof of live indexing or rendered correctness |
| Blog metadata paths | 89 distinct | No duplicate paths in inspected metadata |
| Site search records | 12 distinct | Only 5.2% of sitemap count; not a measured coverage rate |
| Home.tsx | 732 lines | Presentation, data and carousel logic intertwined |
| Resources.tsx | 669 lines | Embedded catalog; 59 literal link fields, including placeholders and repeated destinations |
| State directory | 50 states displayed as live | Guide availability is not proof of legal currency |

React 19, Vite 6, TypeScript, Tailwind 3 and React Router remain the recommended stack. Shared Header, Footer, Layout, SEO, BlogLayout, BlogTemplate, GuideLayout and SOLAR primitives exist. Blog collection definitions distinguish topics, curated pathways and formal series; dated reports and state pages already have dynamic discovery. Reuse these.

### Source references

- [Agent rules](https://github.com/projectsolarrecon/Solar/blob/main/AGENTS.md), [package.json](https://github.com/projectsolarrecon/Solar/blob/main/package.json), [router](https://github.com/projectsolarrecon/Solar/blob/main/src/App.tsx), [layout](https://github.com/projectsolarrecon/Solar/blob/main/src/components/Layout.tsx), [header](https://github.com/projectsolarrecon/Solar/blob/main/src/components/Header.tsx), [Tailwind configuration](https://github.com/projectsolarrecon/Solar/blob/main/tailwind.config.js).
- [Homepage](https://github.com/projectsolarrecon/Solar/blob/main/src/pages/Home.tsx), [resources](https://github.com/projectsolarrecon/Solar/blob/main/src/pages/Resources.tsx), [blog metadata](https://github.com/projectsolarrecon/Solar/blob/main/src/data/blogPosts.ts), [blog collection standard](https://github.com/projectsolarrecon/Solar/blob/main/docs/gpt-config/blog/shared/BLOG-ARCHITECTURE-DRAFT.md), [archive](https://github.com/projectsolarrecon/Solar/blob/main/src/pages/BlogArchive.tsx).
- [BlogLayout](https://github.com/projectsolarrecon/Solar/blob/main/src/components/layouts/BlogLayout.tsx), [BlogTemplate](https://github.com/projectsolarrecon/Solar/blob/main/src/components/BlogTemplate.tsx), [GuideLayout](https://github.com/projectsolarrecon/Solar/blob/main/src/components/layouts/GuideLayout.tsx), [ShareBar](https://github.com/projectsolarrecon/Solar/blob/main/src/components/solar/ShareBar.tsx).
- [State hub list](https://github.com/projectsolarrecon/Solar/blob/main/src/components/solar/StateRegistryHubList.tsx), [state route](https://github.com/projectsolarrecon/Solar/blob/main/src/pages/resources/state-registry/states/state.tsx), [V2 preview](https://github.com/projectsolarrecon/Solar/blob/main/src/components/solar/StateRegistryTemplateV2Preview.tsx), [Legislative metadata](https://github.com/projectsolarrecon/Solar/blob/main/src/data/legislativeUpdates.ts), [Accountability metadata](https://github.com/projectsolarrecon/Solar/blob/main/src/data/accountabilityWatch.ts), [dated loader](https://github.com/projectsolarrecon/Solar/blob/main/src/pages/resources/accountability-watch/Weekly.tsx).
- [Search catalog](https://github.com/projectsolarrecon/Solar/blob/main/src/data/searchData.ts), [search hook](https://github.com/projectsolarrecon/Solar/blob/main/src/hooks/useSearch.ts), [sitemap generator](https://github.com/projectsolarrecon/Solar/blob/main/scripts/generate-sitemap.mjs), [indexing checks](https://github.com/projectsolarrecon/Solar/blob/main/scripts/check-indexing-config.mjs), [redirects](https://github.com/projectsolarrecon/Solar/blob/main/public/_redirects), [SEO](https://github.com/projectsolarrecon/Solar/blob/main/src/components/SEO.tsx), [analytics policy](https://github.com/projectsolarrecon/Solar/blob/main/src/utils/analyticsPolicy.ts), [analytics events](https://github.com/projectsolarrecon/Solar/blob/main/src/utils/analyticsEvents.ts), [CI workflow](https://github.com/projectsolarrecon/Solar/blob/main/.github/workflows/analytics-validation.yml).

## 3. Visual evidence and decisions by area

All items below are reviewed, not certified. Screenshot filenames refer to the captures provided in the conversation; images are not embedded in this lightweight report. Some scrolling captures contain seams or clipping; do not mistake those for verified rendering bugs.

| Area | Captures | Finding / recommended treatment |
|---|---|---|
| Mobile homepage | 7889, 7891, 7893, 7895 | Full-height hero, six competing calls to action, repeated mission blocks, single-item carousels and placeholder impact metrics. Replace with compact task-led home; show three flagship tools and multiple recent items. |
| Desktop-mode homepage | 7902, 7903 | Oversized hero and wasted space; compressed search/navigation in portrait desktop mode. Use width for parallel content discovery; test real desktop widths. |
| Expanded mobile menu | Screenshot_20261212-135852_Chrome | Clear active state, generous links and close button. Preserve interaction; prioritize Articles, Library, Advocacy, three core tools; retain About, Contact and accessible home link. |
| Articles landing | 7906, 7908 | Ten collection cards precede four recent articles on desktop; mobile collections scroll horizontally. Preserve topic/series/pathway distinctions, lead with latest, offer compact navigation and increase initial list. Retain crawlable complete archive. |
| Individual article | 7910, 7912 | Results Don't Speak for Themselves demonstrates strong summary, evidence graphic, inline citations and comparisons. Refine shell and typography; preserve full text and bespoke visuals. |
| Resource library | 7914, 7916 | Long nested category/card list and Coming Soon placeholders. Add task-oriented category navigation and resource search; preserve all live links; transfer backlog rather than delete plans. |
| Individual guide | 7920, 7922 | Talking With Children guide shows effective start-here, immediate actions, scripts, checklists and semantic colors. Reuse these patterns; simplify nesting, add compact relevant toolbar. |
| Registry hub | 7924, 7926, 7928, 7930 | State picker delayed by share row and contents; repetitive LIVE labels and dated reviews; dark headings on dark bands. Put state search first, retain all national guidance, fix contrast. |
| Individual state guide | 7932 | Tennessee V1 shows consistent sections, source links, practical interpretation and watch-outs. Add evidence-backed quick answers and scenario navigation without removing full reference. |
| Legislative Tracker | 7934, 7936 | Mature report format: scope, dashboard, throughline, developments, factual/analytical separation, action paths. Refine common shell and archive; apparent duplicated Michigan panel may be screenshot seam, verify. |
| Accountability Watch | 7938, 7940 | Mature report format; preserve pattern-recognition purpose, procedural distinctions, source links and registry-status qualifications. Make product name prominent; search/archive improvements. |
| Advocacy / Action Hub | 7942, 7944, 7946 | Nine foundational positions, evidence links, RECON, five-step message generator. Preserve content and logic. Refine cards and styling; wizard optional, separate functional testing. |
| Site search | Screenshot_20261212-143138_Chrome | Housing returns one older article; dedicated housing guides absent from shown results. Prioritize catalog coverage/relevance; refine truncation, labels and results view. |

## 4. Risk and defect register

Severity is proposed, not a formal accessibility or security certification.

| ID | Priority | Finding and evidence | Owner phase / disposition |
|---|---|---|---|
| S01 | High | 12 handcrafted search records; observed housing query returns one result, not dedicated housing guide. | P9; consider early coverage repair after metadata validation; no duplicate index |
| A01 | High | Dark text on dark state hub section bands visible on mobile/desktop-mode captures. | P1B measure computed contrast, P2 or separate small approved patch; audit shared components |
| L01 | High | State review labels commonly October 2025; state loader uses current date when review timestamp absent. | P6 fix missing-date semantics; separate substantive legal review backlog |
| I01 | High regression risk | Sitemap script parses literal Route elements and collects dated/state routes; same script writes analytics path allowlist; indexing checker tests literal routes. | P8 atomic change with canonical/alias/noindex/analytics parity |
| H01 | High usability | Home hero and carousels suppress real content discovery. | P3 task-led layout; keep approved mission, flagship tools and URLs |
| R01 | High usability | Long resource list and unpublished placeholders impede discovery; catalog embedded in presentation. | P5 typed canonical catalog; retain backlog; links/SEO fixtures |
| E01 | Medium credibility | Homepage visible claims of legal expert review, professional authorship and thousands of advocates require substantiation. Placeholder impact panel lacks results. | P3 verify or replace with accurate language; do not invent credentials/metrics |
| D01 | Medium reliability | CI installs Bun dependencies with --no-frozen-lockfile; workflow comment notes stale lock. | P10 isolated reproducibility work, no unrelated upgrades |
| B01 | Medium | Older/newer article and guide layouts coexist. | P4/P5 inventory template usage; compatibility before migration |
| M01 | Medium | Mobile keyboard shortcut shown; desktop-mode search compressed; menu destinations under-prioritize tools. | P2 preserve menu/accessibility; actual viewport and keyboard checks |
| O01 | Medium | Footer FAQ/terms links and newsletter submission not verified; contact form attempt tracking is not delivery confirmation. | P1B inspect targets/forms; P3 improve only with authorization |
| G01 | Medium | Shared structured data/logo alt includes older mission language. | P2/P3 reconcile to approved wording; no rebrand |
| T01 | Investigation | Apparent partial/duplicate panel in scrolling tracker screenshot. | P1B inspect real DOM/source; do not assume bug |

## 5. Design direction and non-negotiables

Proposed: paper/ink/slate/blue foundation with restrained gold accent from the logo and advocacy pages. Serif editorial headlines are a hypothesis to test in P2/P4, not an approved type system. Semantic callout colors remain useful; use labels/icons as well as color. Use fewer full-height heroes, heavy gradients, decorative cards and repeated promotional sections. Preserve the existing logo and sunrise as supporting identity if practical. Optimize Android first without sacrificing desktop usability or keyboard accessibility.

Five presentation standards: articles are read; practical guides are used; state guides are consulted; reports are monitored; advocacy tools enable action. Homepage is for discovery. Do not impose one layout on all five.

Protect all approved mission acronyms and RECON (Register Every Convict Or None); all published content, deep citations, dates, URLs, archive and series/pathway membership; legal qualifications, sources and review date truthfulness; print/share/TOC/script/checklist functions; current contact/analytics privacy and consent behavior; evidence-based reporting distinctions; Action Hub recipients, primary plus optional supporting issue, recommendations, all five formats, evidence option, optional fields, draft logic, caution and copy/print. Never capture raw queries, personal drafts or form details in analytics. No external search provider, CMS, login, comparative legal database, bill/case database or state map required for initial scope.

## 6. Publishing and discovery architecture

Current blog: page + route + metadata (plus deliberate collection decisions where necessary). Current guide: page + route + card embedded in Resources. Target: page + canonical metadata record, with a validated route mapping and generated downstream inventory. Preserve existing state JSON/TS and dated report discovery. Do not silently switch live GPT publishing instructions before compatible migration and testing.

P5 first extracts resource metadata; P8 resolves route identity and canonical inventory; P9 derives search from that inventory. An early search improvement is possible only if it reuses current canonical inputs, does not create parallel manual data, and is approved as a small isolated change. Ranking should prioritize title and intent, then category/tags/approved summaries; support state names and postal abbreviations, word variants and type filters. Provide a dedicated results view if needed, accessible keyboard/touch interaction, clear empty state and canonical links. Avoid sensitive query retention. Full text indexing is optional and requires privacy/performance review. Public preview/draft routes stay excluded.

Search acceptance fixtures (proposed; confirm exact route inventory at baseline): housing → Housing Search Guide and Tenant Rights Survival Guide; Oregon / OR → Oregon registry guide; employment → job search resources; federal process → Federal Sex-Crime Process Guide; legislative tracker → tracker hub; accountability watch → report hub; exact article title → matching article. All eligible canonical published items searchable by title; relevant known result in top five for curated fixtures; preview codes and 2099 scaffolds absent; no raw query analytics. Check case-insensitivity, partial terms, no results, keyboard, back navigation and small-screen overflow.

## 7. Phase adjustments and acceptance gates

This report supplements, rather than supersedes, Master Specification v1.0. Owner approval required for new scope.

| Phase | Updated emphasis | Gate |
|---|---|---|
| P1B | Bounded baseline execution only | Fresh build/test/CI results, route fixtures and actual viewport/performance/contrast evidence or explicit blockers; no code edits |
| P2 | Shell pilot: header, footer, design tokens; contrast patch only if separately agreed | All nav links, menu/focus, mobile and desktop preview, search behavior unchanged, build pass; owner reviews |
| P3 | Home, About, Advocacy, Contact; remove unsubstantiated promotion and placeholders | Three core tools prominent; mission/RECON preserved; existing forms unchanged and verified where permitted |
| P4 | Latest-first article landing; preserve editorial collections and archive | All 89 baseline metadata paths (plus new publications) accessible, no lost content, citations, dates or series navigation |
| P5 | Typed resource catalog and guide primitives | All live guides discoverable, placeholders tracked separately, print/scripts/checklists/TOC preserved |
| P6 | State hub and V1/V2 comparison | 50 real state links; no preview leakage; unknown review dates explicit; source/section parity; no unverified quick answers |
| P7 | Harmonize reporting siblings, not rewrite | Dates/statuses/evidence/analysis/actions intact; searchable archive improvements using actual metadata |
| P8 | Simplify route and metadata publishing | Exact canonical/alias parity and two-edit test publications; indexing and analytics allowlist validated together |
| P9 | Replace handcrafted search index | Coverage and fixture relevance above; privacy and accessibility checks |
| P10 | Operational documentation, GPT handoff and isolated lockfile work | Reproducible build and validated publishing fixtures; deployment steps clearly distinguished |
| P11 | Full release regression and owner approval | All protected features verified; before/after comparable metrics; no new high severity defect; rollback plan |

Action Hub: treat as separate P3 subtask if interaction changes are contemplated. First improve shared styling; a wizard is optional and must preserve every choice and generated output. Optional new features should not consume initial allowance without explicit approval.

## 8. P1A versus remaining execution evidence

**Complete:** representative visual review (13/13); repository architecture and selected source inspection; search defect reproduction via screenshot; preliminary design recommendations; risk register; baseline counts; publishing coupling identified; mobile-only review workflow; bounded P2 scope.

**Not complete:** exhaustive route/alias/preview and source-link fixture export; fresh dependency installation/build, lint, analytics tests; current CI/link-health run status; rendered DOM, production prerender, performance metrics, true desktop viewport testing; measured contrast/keyboard/accessibility; V2 output parity and deployed availability; functional forms, draft generation, sharing, print, scripts and checklists; actual legal currency. GitHub branch read succeeded; attempted workflow-run list endpoints for analytics and evidence link health were rejected by the connector. No run result can be inferred. Owner reported prerender enabled previously, but output remains independently unverified. No claim of test pass or complete P1 acceptance is made.

## 9. Ready-to-use P1B assignment (read-only)

Use the SOLAR 2.0 Master Specification and P1A audit. Do not repeat the visual/design analysis. In an isolated cloud checkout of current main, record commit SHA and reconcile against the audit snapshot. Run established dependency install and build, including indexing, analytics and TypeScript checks; report lint separately. Obtain CI and link-health evidence if accessible. Export canonical, alias and excluded preview route fixtures; record any discrepancy. Run representative browser smoke tests at 320, 360, 390, 768 and 1440 CSS pixels; measure Registry Hub heading contrast, keyboard/focus/overflow, verify actual rendered metadata and production prerender output if accessible, collect comparable lab performance baseline. Test search, state picker and non-submitting form/Action Hub behavior using synthetic input; do not send messages or submit real forms. No production code edits, no dependency upgrades, no commits, no deploy, no merges. Report commands, results, screenshots, limitations and proposed P2 test gates. Stop at first persistent environment blocker or after two failed approaches and disclose it rather than consuming open-ended usage. Owner records meter before and after; no quota claims.

## 10. P2 pilot after baseline approval

Keep P2 small: shared tokens, header, footer, navigation, accessible search entry and necessary Layout/CSS changes only. Do not replace search catalog, home body, routes, article or guide templates, dependencies, forms, analytics, legal data or deployment settings in this pilot. Preserve existing layout outlets and destinations. Test touch/keyboard navigation, deep page, desktop/mobile widths, build and privacy-safe interactions. Produce one reviewable PR and Netlify preview if available, before/after captures, test report, changed files and rollback instructions. No merge without owner approval.

Mobile-only workflow is mandatory: all setup, review and approvals must be possible from Android without a local terminal. Prefer ordinary chat/GitHub for remaining read-only investigation when feasible; use cloud execution only for missing capabilities. Confirm cloud environment setup feasibility from mobile. The owner may approve each PR through preview and connector-assisted review. No need to acquire a computer.

Allowance: original 13.1 pilot-equivalent weights are hypotheses. P1A has no separately launched Work/Codex task; exact metered consumption unknown. Measure P1B separately, then P2 as implementation calibration. Use actual displayed allowance differences, avoiding resets or unrelated usage. Retain proposed 30% contingency and at most 40–50% long-window allocation pending owner approval. No extra credits or plan upgrade recommended before calibration. Re-estimate after P4 and P8. The audit's qualitative redesign rankings are not cost forecasts.
