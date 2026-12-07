# JanSaathi / જનસાથી repository instructions

These instructions apply to every task in this repository, including documentation, design generation, implementation and review. Deliver one approved feature or change at a time. Keep edits within the requested scope.

## Sources of truth

Read and follow all four sources before changing the project.

- [PRD.md](PRD.md) defines product scope, architecture, data provenance, privacy, user journeys and launch criteria.
- [DESIGN.md](DESIGN.md) defines the brand, Material Design 2 light theme, responsive page hierarchy and page states.
- [design-system.md](design-system.md) defines reusable component contracts, interactions, collection layouts and testing expectations.
- [design-system/tokens/](design-system/tokens/) contains the approved colour, typography, spacing, radius and breakpoint values. Read the JSON files and reference their keys in code and designs.

Preserve approved requirements and original colour tokens. Apply the component-specific browse grids inside the responsive page shell. Keep ranked results and organization lists in a single column. If two requirements still conflict after accounting for their scope, identify the exact conflict before changing the affected behavior. Preserve unrelated work.

## Architecture and reuse

- Use Bun as the package manager for installs, dependency changes and project scripts. Keep bun.lock current.

- Use Next.js App Router with a root `app/` directory, TypeScript and server-side Route Handlers for Google Places. Prefer Server Components for reading and rendering data. Limit client boundaries to interactions and browser APIs that require them.
- Inspect existing components and shared logic before adding code. Reuse or extend the documented component contracts and centralized tokens. Avoid arbitrary styling, duplicate components and unnecessary dependencies.
- Keep normalization, category queries, coverage matching, validation and distance calculations independent of UI, DOM and Next.js APIs. Keep data contracts, translations and tokens portable to the future React Native + Expo client.

## Citizen assistance and data

- Publish only reviewed official contact facts with coverage, authoritative source and verification date. Never invent emergency contacts, hours, toll-free status or service availability. Keep Google listings separately labeled and attributed. Preserve the independent-platform disclaimer and avoid government affiliation claims.
- Keep API keys and provider calls server-side. Never expose secrets in client bundles, public environment variables, responses, logs, examples or design prompts. Keep raw queries, precise coordinates and contact details out of telemetry.
- Trigger Google Places only on explicit nearby search submission, explicit pagination or an intentional listing-detail open. Never trigger a request on component render, mount, typing, scrolling, language change, GPS permission or prefetch. Keep official browsing, search and available contact actions usable during provider failures.
- Support manual locality selection. Request GPS only on explicit user action, keep exact coordinates transient and make saved city selection opt-in. Never add advertisements to emergency, search or assistance journeys.

## Interface and accessibility

- Use Cobalt for primary actions, Orange with dark text for local discovery and Red for immediate emergencies. Keep semantic status roles separate from the original palette. Use the exact approved Ji logo asset once available, preserving its artwork and proportions. Until then, display the plain bilingual brand name. Never recreate the mark.
- Support English, Gujarati and Hindi throughout each feature, including form errors, accessible names, status updates and disclaimers. Preserve task and location on language switch. Allow translated labels and Indic marks to wrap without clipping.
- Meet WCAG 2.2 AA. Use semantic controls, visible keyboard focus, screen-reader announcements, reduced-motion behavior and non-colour status cues. Support 200% text resizing and reflow at 320px. Maintain at least 48px touch targets and 56px emergency actions. An emergency call opens the dialer directly without an app confirmation dialog.
- Define loading, empty, error and offline behavior for affected views. Preserve available local content and expose a recovery action appropriate to the failed source.

## Stitch design generation

When design generation is requested, use actual Stitch MCP tools. Locate the existing JanSaathi Stitch project through project discovery or verify a supplied project reference with the tools. Reuse that project for all JanSaathi screens. If the project cannot be identified or the tools are unavailable, report the blocker and request the missing reference or access. Never create a substitute project or fabricate project IDs, screen IDs or URLs. Report only identifiers and links confirmed by Stitch.

## Verification

Before handing off a change, compare it with the applicable PRD criteria, page specification, component contracts and token JSON. For interface work, check the affected journeys in all three languages at the documented responsive widths and with keyboard and assistive technology. For Places changes, verify both the explicit request triggers and the interactions that must leave the provider idle. Use the testing and performance criteria in [design-system.md](design-system.md). Report what was verified and any remaining gaps.
