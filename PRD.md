# JanSaathi (જનસાથી) — Product Requirements Document

Status: MVP specification  
Initial launch: Gujarat, India  
Expansion: Other Indian states through reviewed data and translations

## 1. Purpose and positioning

JanSaathi is an independent citizen assistance and emergency helpline directory. It helps people find official helplines and relevant nearby organizations quickly, understand coverage and source information, and take practical next steps.

Tagline: “By your side, when you need help.”  
Gujarati: “જરૂરિયાતની દરેક ક્ષણે, તમારી સાથે.”

The platform is not a government service, emergency dispatch system, or rescue provider. It must not imply government affiliation, guarantee a response, or present a Google listing as officially verified. Display an independent-platform disclaimer in the footer and relevant assistance contexts.

## 2. Goals and users

- Help residents, visitors, caregivers and bystanders locate appropriate assistance without registration.
- Prioritize official helplines, with transparent sources, coverage and verification dates.
- Support English, Gujarati and Hindi, including romanized search terms.
- Keep official contact discovery functional when Google Places fails or is unavailable.
- Establish reusable data, translations, API contracts and business logic for a later React Native + Expo app.

MVP success is measured by completion of the acceptance criteria below, accessible contact discovery, and reliable static-directory availability. Any operational measurement must avoid raw queries, exact coordinates, contact details and other sensitive user information.

## 3. Approved architecture

- Next.js App Router, with a root `app/` directory and no `src/` directory.
- TypeScript for application code, data contracts and shared logic.
- Next.js Route Handlers for Google Places requests and server-side request controls.
- Static JSON for official helplines, category definitions and state/district/city locations.
- Google Places API (New), using Text Search and Place Details; connectivity has already been tested in Postman. Integration still requires production validation.
- No separate Express backend, initial database dependency, authentication or NGO Darpan integration.
- React Native + Expo is a future client, not an MVP deliverable.

Keep framework-independent search normalization, category query construction, validation, coverage matching and distance calculations separate from Next.js components and handlers. Share versioned API contracts, translations, data and existing design tokens with the future mobile client. UI components may be platform-specific; shared logic must not depend on the DOM or Next.js runtime.

## 4. MVP page inventory

| Page | Required behavior |
| --- | --- |
| Home | Header/navigation, emergency banner with 112, global search, assistance categories, important official helplines, nearby assistance entry point, awareness guides, trust/reporting and independent disclaimer. Publish contact facts only after source review. |
| Category directory | Browse all categories with localized labels and concise descriptions. |
| Individual category | Show coverage-appropriate official helplines first; offer explicit nearby search when the category supports Places. Clearly separate data sources. |
| Official helpline details | Show sourced contact number, purpose, coverage, source URL, verification date and supported actions. Unknown hours or toll-free status remain unspecified. |
| Nearby organizations | Location controls, category-specific search, relevance ordering, optional distance ordering and pages of 10 results. |
| Organization details | Fetch Place Details on demand; show only available fields with Google Maps attribution and applicable actions. |
| Global search | Search local multilingual data and exact helpline numbers; provide an explicit action to search nearby organizations. |
| Location selection | Manual state/district/city selection and an optional GPS action, with clear scope and persistence controls. |
| Awareness guides | Localized, sourced informational content and guide details; no unsupported emergency or medical claims. |

Every page must define loading, empty, error and offline states. Errors must explain recovery without hiding already available official helplines. Offline behavior must accurately distinguish content already available locally from content requiring connectivity; do not promise offline access on a first visit.

## 5. Categories and data modes

Support all 16 categories: police, medical, fire, women's safety, child protection, mental health, bird rescue, animal rescue, cybercrime, senior citizens, disaster assistance, roadside assistance, wildlife rescue, veterinary care, blood banks and public utilities.

Each category has a stable ID, localized labels/descriptions, multilingual and romanized aliases, a mode, and reviewed query configuration where applicable.

- **Static:** Official JSON records only; no Google request is needed.
- **Google Places:** Nearby organization discovery through an explicit search.
- **Hybrid:** Official JSON records first, followed by separately labeled Places discovery.

Mode assignments must reflect available reviewed data and relevant search coverage. A category must not gain invented official records to satisfy a mode. Queries must be category-specific, including meaningful distinctions between animal rescue, wildlife rescue, bird rescue and veterinary care. Before launch, document and validate the assignment and query configuration for every category.

## 6. Search requirements

- Search localized names, descriptions and curated aliases in English, Gujarati and Hindi. Support common romanized Gujarati and Hindi keywords through explicit aliases and normalization; do not require an AI service.
- Normalize whitespace, case where applicable, and equivalent digit forms. Preserve original display text.
- Exact normalized helpline-number matches rank first within official results. Do not treat a partial number as an exact match or confuse short emergency numbers with ordinary phone numbers.
- Rank applicable official contacts ahead of Google results. Clearly label contacts outside the selected coverage instead of suggesting they serve the user's location.
- Typing, page load, scrolling, changing language or granting GPS permission must not trigger Google calls. A submitted nearby search, explicit pagination action, or opening organization details may trigger the corresponding request.
- Use reviewed category-specific queries and selected location context. Google ordering defaults to relevance. Do not request, display or use ratings/reviews as product ranking features.
- Optional straight-line distance sorting requires an available reference coordinate and result coordinates. Label it as approximate straight-line distance, not travel distance or response time. Sort only the fetched result set and clearly communicate that scope.
- Present 10 results per page, with fewer allowed for the final page. Adapt provider pagination through the API layer without silently fetching more results. Keep the active query and location attached to pagination state.
- Avoid duplicate listings within a search using stable place identifiers. Load Place Details only when a user explicitly opens a listing; do not prefetch details for every card.

## 7. Location and privacy

Manual state → district → city selection is always available and must work without GPS permission. Dependent selections reset when a parent changes. Launch data covers Gujarat while retaining stable state/district/city IDs suitable for expansion.

GPS is optional and requested only after an explicit user action. Explain why it is needed, support denial/unavailability, and offer manual selection. Retain exact coordinates only in transient state for the current task; never persist them, track in the background, or include them in analytics or logs. Document which coordinates are transmitted to the provider when a user submits a nearby search.

City persistence is opt-in, disabled by default, and stores only the selected locality identifier. Search history is disabled by default; if enabled later, require explicit consent and a clear/delete control. Never store sensitive search history implicitly. Language preference may be persisted separately from location and history settings.

## 8. Data integrity and content governance

Official helpline JSON records require a stable ID, category IDs, localized name and purpose, exact dialable number and display value, geographic coverage, authoritative source URL, and last verification date. Optional fields include sourced hours, languages, website and toll-free status. Missing facts remain unknown; never invent contacts, hours, availability or toll-free claims.

Verification means a documented review against the stated official source, not a guarantee that a call will connect or help will arrive. Keep review evidence and review ownership in the content maintenance process. Recheck records before launch and on a defined maintenance schedule; overdue or disputed records must be reviewed and clearly qualified or removed as appropriate.

Location records maintain consistent parent relationships. Guide records include localized content, sources and review dates. Validate JSON structure, unique identifiers, references, URLs and required provenance fields before publishing.

Google records remain visibly distinct from official records. Never apply a JanSaathi “verified” claim solely because a listing exists on Google. Do not fabricate fallback organization data.

## 9. User actions and reporting

- **Call:** Use the exact available dialable number; no call availability guarantee.
- **Copy:** Copy the displayed contact value and announce success accessibly.
- **Share:** Use native sharing when available, with a copy-link fallback.
- **Website:** Open only a provided, validated website URL.
- **Directions:** Open an external directions link; no interactive map SDK.
- **Report incorrect information:** Provide a clear reporting entry point on contact and listing views, identifying the record and source.

Unavailable actions are omitted or explained. Choose and configure a monitored reporting destination before launch, without adding a database dependency. A prefilled email/reporting link is acceptable; do not claim that a report was submitted merely because an external application opened. Request minimal information, discourage sensitive disclosures, and explain that reporting is not an emergency contact channel. Reports lead to source review, not automatic data changes.

## 10. Google Places integration and compliance

- Keep API keys and all Places calls server-side in Route Handlers; never expose keys in client bundles or public environment variables. Apply appropriate key restrictions and operational quotas.
- Specify explicit field masks per endpoint; prohibit wildcard masks. Text Search requests only fields needed for cards, stable identifiers, location/distance, attribution and pagination. Details requests only fields needed for the selected detail view and actions. Do not request ratings, reviews or photos.
- Validate query length, category, location inputs, pagination tokens and place identifiers. Construct bounded category queries rather than accepting arbitrary provider request payloads.
- Apply server-side rate limits, upstream timeouts, bounded retries where appropriate, and in-flight request deduplication. Dedupe keys include relevant query, location, language and pagination context. A single-process limiter is not sufficient for a multi-instance deployment; choose a compatible edge/platform control without introducing an application database requirement.
- Return clear invalid-request, rate-limited, unavailable and no-results states. Honor retry guidance and prevent automatic retry loops.
- Display mandatory Google Maps attribution and any required provider/third-party attributions in all applicable result and detail contexts. Validate current Google requirements before launch.
- Review storage, caching, retention and display rules against current Places terms before enabling any content persistence. Default to transient use of Google response content; allow identifiers or other exceptions only when documented as permitted. Do not copy Google listings into the official static dataset.
- Google-derived listing/search views must not be indexed: apply appropriate noindex controls, exclude them from sitemaps, and prevent structured-data or static-export leakage. Official and editorial content may be indexed when appropriate.
- Google outages, quota exhaustion or configuration errors must not prevent browsing/searching the static official directory or using its contact actions.

## 11. UX, accessibility and advertising

Use a minimal, trustworthy citizen-utility interface and existing approved design tokens. Support desktop, tablet and mobile layouts, accessible forms, keyboard operation, visible focus, readable Gujarati/Hindi typography, screen-reader labels, non-color status cues and WCAG 2.2 AA. Support 200% text resizing and reflow at 320px without losing content or actions.

Language switching preserves the current task and location. Translate navigation, category labels, forms, validation, status messages, disclaimers and action labels. Clearly identify any untranslated source content rather than inventing translations of official names or facts.

No ads on emergency, search or assistance pages, including category, helpline and organization discovery/detail views. No advertising integration is required for MVP. Future AdSense on suitable web informational content and AdMob on suitable mobile informational content require separate review and must not interfere with urgent assistance or introduce sensitive tracking.

## 12. Explicit exclusions

The MVP excludes ratings, reviews, organization photos, interactive map SDKs, AI chatbots, registration, authentication, donations, payments, live rescue tracking, chat, appointment booking, NGO Darpan integration, a separate Express backend and an initial database dependency.

## 13. Launch acceptance criteria

1. All nine page types work in English, Gujarati and Hindi with loading, empty, error and offline behavior appropriate to their data source.
2. All 16 categories exist with reviewed modes, aliases and any necessary category-specific queries.
3. Exact helpline-number tests, native-script searches and curated romanized keyword tests return the expected official records ahead of nearby listings.
4. Every published official number has an authoritative source URL, coverage and verification date. Unknown hours/toll-free status are never presented as facts.
5. Manual location selection works without GPS; denial and unavailable-location states recover cleanly. GPS is neither persisted nor logged.
6. Network inspection confirms no Places requests on initial render, typing, language changes or GPS permission alone. Explicit searches, pagination and detail opens request only the necessary data.
7. Pagination presents at most 10 results per page; details are on demand; optional distance ordering clearly states its approximate and fetched-results scope.
8. API keys remain server-side. Field masks, input validation, rate limits, deduplication and timeout/error handling are verified, including deployment-specific limiter behavior.
9. Simulated Google failure leaves official browsing, local search and contact actions available.
10. Google attribution, storage rules and noindex behavior pass a prelaunch compliance review; Google listings carry no false verification claims.
11. Call, copy, share, website, directions and reporting work where applicable; unavailable data never yields fabricated actions. Reporting reaches a configured monitored destination.
12. Keyboard, screen-reader, contrast, 200% resizing and 320px reflow checks pass for critical discovery and contact flows.
13. City persistence is off by default, search history is disabled by default, and logs exclude sensitive queries and precise location.
14. Emergency/search/assistance pages contain no ads. The independent-platform disclaimer is visible and no government affiliation is implied.
15. Shared contracts, JSON data, translations, tokens and core logic remain reusable without a dependency on web UI code.

## 14. Delivery boundaries and launch decisions

This document specifies the product only; it does not authorize application implementation or generated design screens. Before launch, finalize the reviewed official dataset, category-mode/query assignments, reporting destination and owner, review cadence, hosting rate-limit mechanism, explicit field masks and current Google compliance checklist. These decisions must preserve the approved stack and exclusions.

After the Gujarat MVP is validated, expand through reviewed state/location data and coverage-aware content. Develop the React Native + Expo client against the same shared contracts and logic. Advertising remains a separate future informational-content initiative.
