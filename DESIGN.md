# JanSaathi / જનસાથી — Google Stitch design specification

Use this specification for the responsive Gujarat MVP. The primary task is to find an appropriate contact, understand whom it serves, and call it without registering. PRD.md governs behavior and content provenance. The five JSON files in design-system/tokens/ govern every token value. This document specifies the website and its interaction states.

## Identity and visual language

Use the English tagline “By your side, when you need help.” and the Gujarati tagline “જરૂરિયાતની દરેક ક્ષણે, તમારી સાથે.” Place the localized tagline in the footer so the first viewport stays focused on help.

The finalized Ji mark has a Cobalt rounded square, a white J, an orange i, a bilingual wordmark and an orange curved underline. The exact asset is pending. Until supplied, use plain text “JanSaathi / જનસાથી” in the brand slot. Never draw, typeset or generate a substitute mark. Use the supplied artwork intact at its intrinsic proportions once available.

Use Material Design 2 in a light theme. Set white surfaces on the light page background. Use headings, whitespace and alignment to group information. Give the most prominent action on a surface a filled button. Use outlined or text treatments for supporting actions. Exclude gradients, glassmorphism, decorative heroes, fake statistics, seals, government affiliation claims and ads. Keep imagery, ratings, reviews and maps out of organization cards.

## Token contract

Reference the JSON keys directly in design annotations. Do not introduce alternate palettes, alpha-derived colors, intermediate sizing scales or new breakpoints.

| Color tokens | Application |
| --- | --- |
| primary #304FFE · onPrimary #FFFFFF | Cobalt primary buttons, including search and ordinary contact calls. |
| primaryVariant #1A237E · primaryLight #E8EAFE | Dark link text, focus indicators and selected navigation on a light surface. Underline inline links. |
| secondary #FF9100 · onSecondary #171717 | Orange nearby discovery button with dark text and icon. Give outlined controls a contrast-tested boundary when needed. |
| secondaryVariant #E65100 · secondaryLight #FFF3E0 | Local discovery accents and tinted entry panels. Use onSurface for explanatory text. |
| error #B71C1C · onError #FFFFFF | Immediate emergency action. Reuse error for field-level errors with text and an icon. Reserve the red banner treatment for emergencies. |
| background #F7F8FC · onBackground #212121 | Page canvas and body text. |
| surface #FFFFFF · onSurface #212121 | Cards, forms, app bars, sheets and their text. |

Use spacing.json for px dimensions at default text size. The base is 4 and the layout grid is 8. The approved spacing scale is 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96. Use radius.button and radius.input (8), radius.card (12), and the named radii xs 4, sm 8, md 12, lg 16, xl 24 and full 9999 only where the shape calls for them. Use 48 minimum touch targets and 56 minimum emergency button height. Treat control and header heights as minima when text wraps.

| Responsive reference | Layout | Page padding / section gap / grid gap | Header height |
| --- | --- | --- | --- |
| Mobile 390px | Single reading column. Stack full-width form fields and contact cards. | 16 / 32 / 12 | 64 |
| Tablet 768px | Two card columns where content fits. Keep forms and detail prose in a single reading column. | 24 / 40 / 16 | 64 |
| Desktop 1440px | Center the content within maxContentWidth 1280. Use four category columns, up to three feature cards across, and a single ordered list for ranked results. | 32 / 48 / 24 | 72 |

Breakpoints are xs 0, sm 600, md 960, lg 1280 and xl 1920. Use mobile dimensions below sm, tablet from sm to below md and desktop from md. Reduce columns or wrap navigation when the content needs space. At lg and xl retain the centered content limit. Use the mobile type sizes on tablet because the approved type file defines two size sets.

| Typography style | Desktop / mobile size in px |
| --- | --- |
| display | 48 / 32 |
| h1 | 36 / 28 |
| h2 | 28 / 24 |
| h3 | 24 / 20 |
| h4 | 20 / 18 |
| subtitle | 18 / 16 |
| body | 16 / 16 |
| small | 14 / 14 |
| caption | 12 / 12 |
| button | 14 / 14, semibold |
| emergencyNumber | 40 / 32 |

Use Inter for English, Noto Sans Gujarati for ગુજરાતી and Noto Sans Devanagari for हिन्दी. Use regular 400 for prose, medium 500 for labels, semibold 600 for buttons and headings, and bold 700 for emphasis. Heading leading is 1.3. Body leading is 1.5 in English and 1.7 in Gujarati and Hindi. Allow 1.7 for Indic headings and controls where marks need clearance. Render type in scalable units. Use body or small for coverage, verification and instructions. Keep caption for supplemental metadata.

## Navigation and responsive shell

Desktop header order is brand/home link, Home, Helplines, Nearby help, Guides, language selector and location selector. Helplines opens the category directory. Show the active destination with text emphasis, an indicator and programmatic current-page state. At tablet widths, move the four destinations to the compact navigation when the full row no longer fits.

On mobile, keep the brand and accessible language and location controls in the compact header. Anchor Home, Helplines, Nearby help and Guides in a four-item bottom bar with Lucide icons and visible localized labels. Allow labels to wrap. On contact details, pin the available primary contact action just above the bar. Keep all actions available in document flow. Reserve the actual occupied height plus device safe-area insets and scroll padding. When zoom or the software keyboard leaves too little space, return sticky actions and navigation to flow.

Use a labeled dialog on wider screens and a bottom sheet on narrow screens for language, location and overflow actions. Give sheets a heading, visible close control, safe-area padding and internal vertical scrolling. Move focus inside on open, contain it, support Escape and return focus to the trigger. Keep the location selection page independently reachable.

## Home composition

Follow this reading and focus order at every width.

1. **Header and navigation.** Use the shared shell and a skip link to main content.
2. **Emergency banner.** Lead with “Immediate emergency?” and an explicit “Call 112” action with a Phone icon. Set 112 in emergencyNumber. On desktop align the prompt and action in one row. On mobile let the button occupy its own row. Use the exact dialable number and publish the contact after source review.
3. **Global search.** Give the page its H1, “Find assistance”, and a labeled search field with a Cobalt Search button. The hint can mention names, categories and helpline numbers. Keep this local search independent of GPS.
4. **Assistance categories.** Show localized icon-and-label tiles with a route to the complete directory. Keep names readable, including long translations.
5. **Important official helplines.** Use reviewed contacts applicable to the selected coverage. Each card exposes the number, coverage, call action and a path to its source.
6. **Nearby assistance.** Use a separate secondaryLight panel with the selected locality or “Choose location”, a short explanation of Google Maps results and an Orange discovery entry action. Opening the nearby page alone makes no provider request.
7. **Awareness guides.** Show localized titles and concise summaries linking to sourced guide details.
8. **Trust and reporting.** Explain source review and verification dates. Offer “Report incorrect information” with a clear non-emergency label.
9. **Footer.** Include the localized tagline and an independent-platform disclaimer. Suggested English copy is “JanSaathi is an independent directory. It is not a government service or an emergency dispatcher. Contact the listed service directly.” Repeat a concise version beside relevant assistance and reporting actions.

## Page layouts and interactions

Reuse the shell, one H1, the current task or locality, primary content and footer. Preserve list position, filters and query on return from details.

| Page | Reading order and behavior |
| --- | --- |
| Home | Use the nine sections above. Load each data section independently so a failure in one leaves other actions reachable. |
| Category directory | H1 “Helplines”, short browse instruction, then a responsive grid of all 16 categories. Each link has an icon, localized name and one-sentence description. |
| Individual category | Category name and purpose, coverage selector, applicable official records, then a separately labeled nearby section when the reviewed mode supports it. Label out-of-area records explicitly if displayed. Static mode uses official records only. Places mode offers an explicit nearby search. Hybrid mode leads with official contacts. |
| Official helpline details | Name, purpose, display number and Call first. Follow with geographic coverage, authoritative source link, last verification date, and available secondary actions. Show hours, languages and toll-free status only when sourced. Explain that verification records a source review. Qualify overdue or disputed records according to review status. |
| Nearby organizations | H1 “Nearby help”, location control, category selector and Orange “Search nearby” button, then attributed results. Default to relevance. Offer distance ordering only with usable origin and result coordinates. Label it “Approximate straight-line distance · fetched results only”. Paginate explicitly, up to 10 per page, with query and locality attached. Announce page changes and keep the previous page visible if the next fails. |
| Organization details | Opening a listing requests its details. Lead with name, Google Maps attribution and available contact action, then available address, phone, website and directions. Carry required third-party credits. Keep reporting next to the source. Omit unavailable fields and actions. |
| Global search | Labeled query and submit control, local category/official results with applicable official contacts prominent, then a separate explicit nearby search action. Normalize whitespace, case and equivalent digits. Rank exact normalized helpline numbers first within official matches. Support names, descriptions, curated multilingual and romanized aliases. A partial number receives no exact-match treatment. |
| Location selection | Show current scope, then labeled State, District and City controls in order. Reset dependent values when the parent changes. Offer manual Apply, optional “Use my location”, and unchecked “Remember this city” with a clear saved-city control. Explain GPS use before requesting permission and provide manual recovery after denial. |
| Awareness guides | A guide index uses localized title/summary links. A detail view uses one reading column with heading, review date, structured sections, authoritative source links and a return to Guides. Publish reviewed informational content only. |

The directory covers police, medical, fire, women’s safety, child protection, mental health, bird rescue, animal rescue, cybercrime, senior citizens, disaster assistance, roadside assistance, wildlife rescue, veterinary care, blood banks and public utilities. Read modes and query configuration from reviewed category data. Keep bird rescue, animal rescue, wildlife rescue and veterinary searches distinct.

## Shared components and data boundaries

- **Cards.** Use separate official-contact and Google-listing templates. On an official card show “Official helpline”, name, coverage, number and Call, with verification date and source accessible from details. On a listing show available name and address, source attribution and a details link. Use distinct headings for each collection. Never attach an official verification badge to Google data. Keep the title link and action buttons separate so keyboard and touch targets do not overlap.
- **Actions.** Call uses the sourced dialable value. Copy uses the displayed contact value and announces completion. Share invokes native sharing with a copy-link fallback. Website opens a validated URL. Directions opens an external directions link. Identify external destinations. Label repeated actions with the associated contact in the accessible name.
- **Buttons and icons.** Use Lucide outline icons consistently, such as Phone, Search, MapPin, Languages, BookOpen and Flag. Pair important actions with text. Hide decorative icons from assistive technology. Give an icon-only control a localized accessible name. Show rest, hover, keyboard focus, pressed, busy and unavailable states. Use token-colored surfaces, outlines and text emphasis. Keep focus distinct from selection.
- **Forms and feedback.** Keep persistent labels, short hints, required-field indicators and field-specific errors associated with the control. Preserve entered values on failure. Put recovery beside the affected field or section. Use a polite live region for result counts, page changes, loading completion and copy success. Reserve alerts for errors needing immediate attention.
- **Provider requests.** Only a submitted nearby search, explicit page change or opened listing can request Places data. Typing, page load, scrolling, language switching and GPS permission alone stay local. Deduplicate by place identifier. Avoid detail prefetch, automatic pagination and retry loops. For invalid input, identify the field. For rate limits, show retry guidance. For outages, offer official contacts and a manual retry.
- **Location and privacy.** State exactly which coordinates the configured nearby search will send to the provider before submission, distinguishing a GPS origin from a selected locality reference. Keep exact GPS coordinates transient. Opt-in city persistence saves only the locality identifier. Keep language preference separate and search history off. Exclude raw queries, precise coordinates and contact information from analytics and logs.
- **Reporting.** Identify the record and its source. Ask only what appears incorrect, discourage sensitive disclosures, and explain that reports go to source review. Use the monitored destination once configured. An external email handoff can say “Open email draft”. Reserve a submission confirmation for confirmed delivery.
- **Publication.** Use reviewed data only. Google results and details are transient by default, require applicable Google Maps and third-party attribution and stay outside indexing, sitemaps and structured data. Review current provider requirements before launch. Keep ads and unsupported medical or rescue claims out of the MVP.

## Page states

Apply states to the affected content region. Keep the header, available official information and working actions in place. Show short status text alongside any progress indicator. On first-visit offline entry, describe what requires a connection if a local shell is available. Never promise that an unvisited page or contact is stored on the device.

| Page | Loading | Empty | Error and recovery | Offline |
| --- | --- | --- | --- | --- |
| Home | Reserve space for each local section. Keep an available reviewed 112 action visible. | Explain a missing section and link to its directory. | Retry the failed section in place. | Show available local sections. Mark online discovery as requiring connection. |
| Category directory | Show the heading and a labeled category loading region. | Explain that the catalog is unavailable and offer Home. | Retry catalog load. | Browse available local categories or explain how to load the catalog when connected. |
| Individual category | Keep the title and current coverage visible while matching contacts. | State “No official contacts for this area” where applicable. Offer change of area or supported nearby search. | Preserve loaded contacts. Retry the failed source separately. | Keep available official contacts. Explain the connection requirement beside nearby search. |
| Official helpline details | Keep known name and reviewed number while loading further fields. | For a missing record, offer its category directory. | Keep sourced fields that loaded and offer retry. | Show locally available record and dial/copy controls. External source pages may require connectivity. |
| Nearby organizations | Before submission show the search prompt. After submission show progress with query and locality. | After a completed search, offer another category or locality. | Show invalid-input, rate-limit or provider recovery beside the controls. Link to official help. | Keep manual controls and the official directory link. Explain that a fresh nearby search needs internet. |
| Organization details | Keep the selected name and attribution while details load. | For a removed listing, return to results. Omit individual missing fields. | Offer explicit retry or return to the results list. | Explain that fresh details require internet. Retain permitted in-session context and a route to official contacts. |
| Global search | Keep the query editable while the local index loads. | With no query, show a hint. With no matches, suggest a spelling, category or exact number. | Preserve the query and offer index retry or category browsing. | Search the available local index. If unavailable, explain the connection requirement. |
| Location selection | Show progress beside the dependent options or the requested GPS action. | Explain missing districts/cities and allow another parent selection. | On denial, timeout or lookup failure keep manual selection active. | Offer available local selectors. Explain any missing locality data and preserve the prior selection. |
| Awareness guides | Reserve the index list or article reading column. | For an empty index or missing article, link to Home or available guides. | Retry the index or article and preserve available content. | Show locally available articles with review dates. Mark unavailable articles and external sources as requiring connection. |

## Language and accessibility acceptance

Target WCAG 2.2 AA across discovery, location and contact flows. Use semantic landmarks, logical heading order, visible keyboard focus, meaningful link text and a skip link. Ensure text contrast of at least 4.5:1 for ordinary text and 3:1 for large text. Essential control boundaries, icons and focus indicators need at least 3:1 against adjacent colors. Place dark text on Orange. Communicate urgency, errors, source and selection with words and shape as well as color.

Language choices are English, ગુજરાતી and हिन्दी. Changing language preserves the active page, query, record, location and pagination context. Translate navigation, validation, source labels, status announcements, action names and disclaimers. Preserve official spelling and dialable values. Mark untranslated source content with its language. Use the document and inline language attributes for correct pronunciation.

Review the Home → helpline → Call, category → nearby → details, search → exact number and location → manual recovery journeys in all three languages. At 1440px, 768px and 390px check reading order and reachable actions. At 200% text resizing and 320px reflow, allow headings, numbers, labels and buttons to wrap or stack without clipping or two-dimensional scrolling. Check Indic vowel marks, keyboard traversal, screen-reader announcements, modal focus return, safe areas and focus visibility behind sticky elements. Check provider failure and first-visit offline behavior separately.

The final logo asset, reviewed contact data and category assignments, reporting destination and provider compliance review remain launch dependencies. Use clearly labeled missing-data states wherever a dependency affects the design.
