# JanSaathi / જનસાથી component library

This is the component contract for the Material Design 2 light-theme website. Use [PRD.md](PRD.md) for data and service behavior and [DESIGN.md](DESIGN.md) for page composition. Component names and props below describe the intended public interface. The page owns routing, data fetching and task state. Components render reviewed records and emit user intentions. This keeps search, coverage and location logic reusable by a future mobile client.

## Foundations

| Approved source | Component use |
| --- | --- |
| [colors.json](design-system/tokens/colors.json) | Use background/onBackground for the canvas, surface/onSurface for cards, primary/onPrimary for Cobalt actions, secondary/onSecondary for Orange discovery, and error/onError for immediate emergency actions. Always use dark onSecondary text and icons on Orange. White text on Orange is prohibited in every state. |
| [spacing.json](design-system/tokens/spacing.json) | Use the approved spacing scale, page padding, sectionGap and gridGap. Interactive targets are at least 48 × 48px. Emergency actions are at least 56px high and 56px wide. Visible glyphs can be smaller than their targets. |
| [radius.json](design-system/tokens/radius.json) | Use button and input radii of 8px, card radius of 12px and full for compact pill shapes. |
| [typography.json](design-system/tokens/typography.json) | Apply named styles and weights. Use mobile styles through tablet and desktop styles from md. Set scalable type, English body leading 1.5 and Gujarati/Hindi body leading 1.7. Allow Indic headings and controls sufficient clearance for marks. |
| [breakpoints.json](design-system/tokens/breakpoints.json) | Use xs 0, sm 600, md 960, lg 1280 and xl 1920. Map mobile below sm, tablet from sm to below md, and desktop from md. |

**Semantic colours.** Keep status roles in a separate semantic mapping. Info uses primaryVariant on primaryLight with an Info icon, success uses onSurface on surface with CircleCheck, warning uses onSurface on secondaryLight with TriangleAlert, and error uses error on surface with CircleAlert. Pair each with explicit status text. These roles reference approved values. Any future semantic colour values belong in a separately reviewed extension, outside the original palette.

### Responsive collections

| Collection | Mobile · 390px | Tablet · 768px | Desktop · 1440px |
| --- | --- | --- | --- |
| Category browse grid | 2 columns | 3 columns | 4 columns |
| Helpline browse grid | 1 column | 2 columns | Up to 4 columns as the container permits |
| Guide browse grid | 1 column | 2 columns | 3 columns |
| Organization list | 1 column | 1 column | 1 column |

Use mobile/tablet/desktop grid gaps of 12/16/24px. Category tiles may share a row within the single mobile page column. Use one ordered column for ranked search results. With a sidebar, longer translations, 200% text resizing or 320px reflow, reduce columns until each label, number and action fits. Keep source order identical to reading order.

## Interaction contracts

| Button variant | Treatment and use |
| --- | --- |
| Primary | Cobalt primary fill and onPrimary label. Use for submitting local search, applying a selection and calling an ordinary contact. |
| Secondary | Orange secondary fill and onSecondary label. Use for explicit nearby discovery. Add a dark boundary where contrast is needed to identify the control. |
| Outlined | Surface fill, primaryVariant border and label. Use for supporting actions such as Copy and Share. |
| Text | Token-coloured text with a clear action label and full target area. Use for low-emphasis actions such as Cancel. Use a link for navigation. |
| Emergency | Red error fill and onError label with Phone icon and visible number. Activate the exact tel link directly. Never open a confirmation modal before the emergency dialer. |

| Interaction state | Rendering and behavior |
| --- | --- |
| Default | Use the variant's label, surface and boundary. The accessible name includes the visible label. |
| Hover | On hover-capable pointers, underline the actionable label or emphasize its boundary. Keep all functions available by touch and keyboard. |
| Pressed | Give momentary activation an inset contrasting edge. Use aria-pressed only for a persistent toggle. |
| Focus | Show a distinct focus-visible outline with a contrasting gap. Choose primaryVariant against light surfaces and onPrimary against dark surfaces. Preserve it during hover and selection. |
| Loading | For async actions, preserve width and focus, show a Spinner and task label, expose busy state and guard against duplicate activation. Clear busy state on success or failure. |
| Disabled | Expose native disabled where supported and provide a nearby reason when needed. For a focusable unavailable control use aria-disabled and suppress pointer and keyboard activation. Omit contact actions that lack a valid destination. |

**Reading the contracts.** A question mark marks an optional prop. Label, hint, error, title and action text accept localized strings. Action controls inherit default, hover, pressed, focus and disabled behavior above. Loading applies only to work with a pending outcome. Links use native navigation and focus behavior. Static text and containers have no control states. Composite components inherit states from their children. An optional action consists of a label and either an activation handler or a destination.

Fields share id, label, value, onChange, hint?, error?, required? and disabled?. Associate visible labels and hint/error IDs with native inputs, set aria-invalid on invalid fields, and keep values after validation failure. Collections receive stable item IDs. Source records distinguish official helplines, Google listings, categories and guides, so actions and provenance follow the selected record.

## Primitives

| Component | Props and variants | Behavior and applicable states |
| --- | --- | --- |
| Button | label, variant, onPress, type?, leadingIcon?, loading?, disabled? | Native button for commands. Default type is button. Submit participates in form validation. Enter and Space activate. Supports all five button variants and six interaction states. |
| IconButton | icon, accessibleLabel, onPress, variant?, pressed?, disabled?, loading? | Center a glyph within the full target. Provide a localized name in every state. Use pressed only for a toggle. An optional tooltip also appears on focus. |
| Input | Shared field props, type?, inputMode?, autoComplete?, readOnly? | Single-line entry with persistent label. Distinguish empty, filled, focused, invalid, read-only and disabled. Preserve native editing and clipboard shortcuts. |
| SearchInput | Shared field props, onSubmit, onClear, placeholder? | Search field with a separately named Clear button when populated. Enter submits after text composition finishes. Clear restores field focus. Typing updates local state. |
| Select | Shared field props, options, placeholder?, loading? | Prefer a native select. Each option has an ID and label. Support native arrow keys and typeahead. Show dependent loading, empty options and errors beside the field. |
| Checkbox | id, label, checked, onChange, hint?, disabled?, error?, indeterminate? | Native checkbox with clickable label. Space toggles. Show check or mixed glyph and expose the matching checked state. |
| RadioGroup | name, legend, options, value, onChange, hint?, error?, disabled? | Use fieldset and legend with one native radio per choice. Tab enters the group, arrows change the choice and Space selects. Show a visible selected marker. |
| Textarea | Shared field props, rows?, maxLength? | Multiline entry with room to grow. Enter inserts a line break. If limited, show the limit and preserve the draft on errors. |
| Card | heading?, body, footer?, variant (plain or outlined) | Group related content on surface with radius.card. Title links and action buttons are siblings. Only interactive children take focus. |
| Badge | label, tone, icon? | Read-only source or status label. Pair tone with words. Changes needing announcement use a live region in the owner. |
| Chip | label, mode (label, filter or removable), selected?, onToggle?, onRemove?, disabled? | Label mode is static. Filter mode is a toggle button. Removable mode exposes a named removal action. Keep targets distinct and restore focus after removal. |
| Divider | orientation?, decorative? | Separate sections horizontally or adjacent groups vertically. Hide purely decorative lines. Use separator semantics and orientation for meaningful boundaries. |
| Typography | as, style, lang?, weight?, children | Choose semantics independently of visual style. Support display, h1–h4, subtitle, body, small, caption, button and emergencyNumber. Allow text to wrap and expand vertically. |
| Icon | name, size, decorative?, accessibleLabel? | Use Lucide outline icons with stroke width 2 and sizes 12/16/20/24/32/48px. Inherit foreground colour. Hide icons beside equivalent text. Give standalone meaningful graphics an accessible name. |

## Layout

| Component | Props and variants | Behavior and applicable states |
| --- | --- | --- |
| Header | homeHref, logoAsset?, navigation, languageControl, locationControl | Banner landmark with skip link. Wide header shows all destinations. Compact header retains brand and selectors. Use the bilingual text name until the approved Ji artwork arrives. |
| Footer | locale, tagline, disclaimer, links | Contentinfo landmark with localized tagline, independent-platform disclaimer and labeled links. Stack groups when text grows. |
| PageContainer | children, headingId, layout (standard or reading) | Own the page's main landmark and skip target. Center within 1280px, with responsive padding 16/24/32px and section gaps 32/40/48px. Reading layouts use one prose column. |
| DesktopNavigation | items, currentId, accessibleLabel | Use native links for Home, Helplines, Nearby help and Guides. Indicate current destination with text emphasis, a marker and aria-current=page. Switch to compact navigation when labels stop fitting. |
| MobileNavigation | items, currentId, safeAreaInset | Four labeled icon links in the same order. Provide bottom safe-area padding. Only the visible navigation participates in focus order. Allow wrapped labels. |
| Breadcrumbs | items, accessibleLabel | Ordered trail in a named nav. Link ancestors, mark current page, hide decorative separators. Wrap lines at narrow widths. |
| SectionHeader | title, headingLevel, description?, action? | Group a heading and optional “View all” link. Align action beside the heading on wide screens and allow it below on narrow screens. Name repeated links by section. |
| CategorySidebar | categories, currentId, onNavigate | Wide category navigation with active item. On compact layouts expose the same links in a labeled disclosure or sheet, preserving selection and focus. |
| StickyActionBar | primaryAction, supportingActions?, bottomInset, navHeight | On contact details pin available actions above mobile navigation. Reserve actual occupied height and safe area. At zoom or with the keyboard open, return to flow if focus or content would be obscured. |

## Assistance

| Component | Props and variants | Behavior and applicable states |
| --- | --- | --- |
| CategoryCard | category, href, variant (tile or descriptive) | Link localized name and icon to the category. Descriptive cards add a short purpose. Support every reviewed category and static, Places and hybrid modes. Opening a card makes no Places request. |
| HelplineCard | officialRecord, coverageMatch, detailsHref, actions? | Show official label, name, number, coverage, Call and source access. Qualify out-of-area and disputed records in text. Available official records and actions survive provider failures. |
| OrganizationCard | listing, detailsHref, attribution, approximateDistance? | Single-column listing with name, available address and required credits. Open details on activation only. Show distance only with usable coordinates. Exclude ratings, reviews, photos and official verification badges. |
| GuideCard | guide, href, sourceLanguage? | Link title and localized summary to a sourced guide. Identify untranslated material. Detail content exposes sources and review date. |
| EmergencyBanner | reviewedEmergencyRecord, prompt, callLabel | Place immediately after the Home header. Show 112 in emergencyNumber style with a red emergency CallButton. Stack prompt and button on small screens. Keep an available reviewed contact usable during unrelated loading. |
| CallButton | dialableNumber, displayNumber, contactName, variant (primary or emergency) | Native tel link with exact dialable value. Label the contact and expose the display number. Emergency activation goes straight to the device dialer. Omit when number is unavailable. |
| CopyButton | displayValue, contactName, onResult | Copy the displayed contact value on activation. Announce success only after clipboard completion. On denial or failure, leave selectable text and describe manual copy. |
| ShareButton | title, url, onResult | Open native share on activation. Offer copy-link fallback when unavailable or failed. A dismissed share sheet returns to idle. Confirm only a completed action. |
| DirectionsButton | directionsUrl, organizationName | External link to validated directions with a destination-specific name. Omit when unavailable. Expose external navigation in the label or description. |
| VerificationInfo | sourceName, sourceUrl, reviewedOn, reviewStatus | Official records show an authoritative link, localized review date and any overdue/disputed qualification. Describe the source check without promising availability or response. |
| OperatingHours | hours?, sourceLabel, timeZone? | Display sourced hours in readable day/time rows. Qualify time zone when supplied. Omit unknown hours or identify them as unspecified. Never infer round-the-clock service. |
| GoogleMapsAttribution | providerAttribution, thirdPartyCredits?, context (list or detail) | Place required Google Maps attribution next to the provider content, with required linked credits and accessible names. Keep credits readable when cards wrap or a sheet opens. Validate provider display requirements before launch. |

## Feedback

| Component | Props and variants | Behavior and applicable states |
| --- | --- | --- |
| Alert | tone, title?, message, action?, urgency? | Persistent inline notice with icon and text. Use polite status for routine updates and role=alert for new urgent errors. Static banners need no live announcement on page load. |
| Toast | message, tone, onDismiss?, action? | Brief nonblocking completion feedback in a polite live region. Keep focus on the triggering control. Keep actionable messages available until dismissed or resolved. |
| Spinner | label, size?, inline? | Indeterminate progress for active work. Expose one localized status per operation. Hide redundant glyphs from assistive technology. Reduced motion uses a static glyph with the progress label. |
| Skeleton | shape (line, card or list), count?, reservedSize | Reserve realistic geometry during first load. Hide placeholders from screen readers and mark the parent region busy with one status message. Use static shapes under reduced motion. |
| EmptyState | title, message, action?, context | Distinguish a pre-search prompt from a completed zero-match search. Offer a relevant next step, such as changing locality. |
| ErrorState | kind, message, onRetry?, retryAfter?, alternateAction? | Identify the failed region. Keep previous usable content. Correct invalid fields locally, respect rate-limit timing and make retries explicit. Provide an official-directory link after provider failure. |
| OfflineState | availableLocally, unavailableTask, onRetry?, localAction? | Explain exactly what is usable in this session and what requires internet. Preserve available official records. Avoid promising cached content on first visit. |
| Dialog | open, title, description?, children, initialFocus?, onClose, returnFocusTo | Centered modal with accessible name and visible close button. On open, place focus inside, make background inert and contain Tab/Shift+Tab. Escape or Close dismisses and returns focus. |
| BottomSheet | Dialog props, safeAreaInset, actions? | Compact modal with the same semantics and focus behavior. Allow internal scrolling above the keyboard and safe area. Always provide a visible close control, including when swipe dismissal is supported. |

## Search and location

| Component | Props and variants | Behavior and applicable states |
| --- | --- | --- |
| GlobalSearch | query, locale, locality, localIndexState, onQueryChange, onSubmit, onNearbySubmit | Compose a labeled search form, suggestions and results. Normalize case, whitespace and equivalent digits. Support native scripts and curated romanized aliases. Exact normalized numbers rank first among official matches. Preserve partial-number semantics and coverage labels. Nearby search requires separate activation. |
| SearchSuggestions | items, open, activeId, inputId, onHighlight, onChoose, onDismiss | Local suggestions only. Use an editable combobox controlling a listbox, with expanded state and active descendant. Up/Down navigate, Enter selects, Escape closes, Tab continues normally. Retain input focus and native text editing. |
| SearchResultCard | result, kind (official, category or organization), coverageMatch?, href | Delegate to the relevant card. Preserve rank, source and accessible title. Put applicable official contacts first. Keep Google listings in their own attributed section. |
| SearchResultTabs | tabs, selectedId, onSelect, panelIds | Default to local official results when applicable. Bind tabs and panels by ID, expose selection and use roving focus. Arrow keys move focus, Home/End jump, Enter/Space select. Switching tabs shows existing data or an explicit nearby-search prompt. |
| LocationSelector | appliedLocality, draftLocality, optionsState, onApply, onClear, rememberCity, onRememberChange | Compose manual selectors on a page, in a dialog or in a sheet. Apply commits draft changes. Cancel retains prior scope. City persistence defaults off and saves only its ID. Provide clear-saved-city action. |
| StateSelector | states, value, onChange, loading?, error? | Native Select for reviewed states with stable IDs. Changing state resets district and city. Preserve manual access if GPS is unavailable. |
| DistrictSelector | stateId, districts, value, onChange, loading?, error? | Scope options to selected state. Explain unavailable state until parent is chosen. Changing district clears city. Offer retry or another state if options fail. |
| CitySelector | districtId, cities, value, onChange, loading?, error? | Scope options to selected district. Support pending, empty and unavailable data with inline text. Selecting a city edits the draft until Apply. |
| CurrentLocationButton | permissionState, pending, purposeText, onRequest, onManual | Request GPS only after activation. Explain use and handle denial, timeout and unavailable location with manual fallback. Keep exact coordinates transient. Before explicit nearby submission disclose whether GPS or locality coordinates go to the provider. |
| LanguageSelector | supportedLocales, locale, onChange | Offer English, ગુજરાતી and हिन्दी with language attributes. Preserve route, query, locality, selection and page while relabeling controls and announcements. Store language independently of location. |
| SortSelector | value, hasOriginCoordinates, hasResultCoordinates, onChange | Default to relevance. Offer approximate straight-line distance only with the needed coordinates. State that sorting covers fetched results. Changing sort stays local. |
| LoadMoreButton | nextPageToken?, queryContext, pending, retryAfter?, onRequestPage | Explicit “Next 10 results” control for a page of up to 10, including a shorter final page. Bind token to query, category, location and language. Deduplicate place IDs, prevent duplicate in-flight requests and keep the current page after failure. Announce new page and count. Hide when exhausted. |
| ReportIssueDialog | recordId, source, destination, draft, onDraftChange, onHandoff, onClose | Use Dialog or BottomSheet. Identify the record and source, request the correction, discourage sensitive disclosures and label the channel as non-emergency. Validate inline. A configured monitored email handoff says “Open email draft”. Confirm submission only after actual delivery. |

Only an explicit nearby search, pagination request or opening organization details can trigger a Places request. Scrolling, typing, granting GPS, changing language and card prefetch must leave the provider idle. Separate local and provider loading/error regions. Keep raw queries, contact values and exact coordinates out of logs. Search history defaults off.

## Accessibility and text resilience

Target WCAG 2.2 AA. Use native controls and landmarks, logical heading order and a skip link. Test ordinary text at 4.5:1 minimum contrast, large text at 3:1 and essential controls, icons and focus indicators at 3:1 against adjacent colours. Status always includes a word, icon or shape in addition to colour. Provide a visible focus path through cards, navigation and modals without sticky controls covering it.

Use Inter for English, Noto Sans Gujarati for Gujarati and Noto Sans Devanagari for Hindi. Translate labels, errors, status announcements and disclaimers. Keep official names and contact values faithful to source and mark untranslated passages with lang. At 200% text resizing and 320px reflow, let text wrap, controls grow taller, and button groups stack. Avoid clipping vowel marks, truncating contact data or requiring horizontal scrolling. Preserve accessible names when visual layouts change.

Under prefers-reduced-motion, remove shimmer, rotation and sliding transitions. Keep static progress text and immediate focus movement. Announce async outcomes once, keep routine result counts polite, and associate errors with the field or region requiring recovery.

## Development showcase and acceptance

Specify a development-only route at **/dev/components**. Group examples under the five library headings above. Give each component its documented variants and applicable states. Provide locale, width and text-size controls, keyboard-operable examples, long Indic labels, missing optional fields, GPS denial, provider failure and offline examples. Use clearly labeled fixtures and simulated dial, share, report, GPS and provider callbacks. Exclude the route from production builds, navigation and sitemaps.

| Check | Acceptance evidence for the future implementation |
| --- | --- |
| React Testing Library | Query by role and accessible name. Test keyboard activation, pending/disabled guards, dependent-field resets, modal focus return, local search ranking and announcements after confirmed actions. |
| Playwright | Exercise Home → Call 112, exact-number search, manual locality after GPS denial, explicit nearby pagination and reporting handoff across the three widths and locales. Assert the emergency tel destination without placing a call. Intercept provider traffic and verify the permitted triggers. |
| axe-core | Scan representative showcase variants, validation errors, open dialogs/sheets and composed discovery/detail pages. Resolve violations and manually check interactions outside automated coverage. |
| Lighthouse | Profile representative mobile pages in a production build. Reserve card, header and font geometry, keep initial official content lightweight and defer provider details until activation. Track LCP ≤ 2.5s, INP ≤ 200ms and CLS ≤ 0.1 at the 75th percentile of real visits. Use lab LCP/CLS and interaction traces during development. A Lighthouse navigation run alone cannot certify field INP. |
| Manual accessibility testing | Complete discovery and contact flows by keyboard, desktop screen reader and mobile screen reader. Verify target size, focus restoration, safe areas, announcements, contrast, reduced motion, 200% text resizing and 320px reflow in all three languages. |

The showcase, test cases and performance thresholds are implementation acceptance criteria. This specification is the sole deliverable of this documentation step.
