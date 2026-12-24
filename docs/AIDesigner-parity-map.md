# AIDesignerBB — reference parity map
Owner identity: AIDesignerBB
Founder / Lead Architect: Baaboura Brahim

This document records the public product evidence inspected on 2026-12-24 and the implementation boundaries for an independent product. It is not a claim that parity is already implemented.

## Public product surface observed

- /ai-ui-designer — website UI, SaaS dashboards, web app screens, mobile screens; prompt + reference + product context; refine, publish, export, MCP handoff.
- /ai-landing-page-builder — landing-page workflow.
- /ai-mobile-app-designer — onboarding, commerce, booking, fintech, product/dashboard screen flows.
- /brand-kit-generator — reusable brand kit: palette, type, logo and visual identity.
- /website-redesign — public website URL analysis and redesign.
- /image-to-html — screenshot/reference image to editable HTML.
- /website-cloner — public URL to editable HTML/Tailwind, followed by editing and publishing.
- /ai-design-generator — prompt-to-editable design; references, brand kit and follow-up iterations.
- /ai-website-design-generator — complete website structure and sections.
- /ai-prototype-generator — prototype workflow.
- /ascii-generator — text-to-ASCII artwork.
- /backgrounds — visual backgrounds and effects.
- /references — searchable design-reference library, categorized by section, industry and style.
- /templates — website, ecommerce, portfolio, blog and mobile UI templates.
- /ai-ui-design-mcp and /docs/mcp — coding-agent integration, OAuth and MCP tools.
- /docs/api — REST generation, sessions, canvas delivery, publishing, custom domains, streaming and credit/rate-limit semantics.
- /desktop — shared design canvas, comments/pins/markup, team collaboration, codebase context, agent connections, export and implementation handoff.
- /dashboard — product navigation observed publicly; private editor state not yet inspected.

## Product interaction model to reproduce independently

1. Workspace/dashboard with the full product navigation and project list.
2. Creation flows: prompt, design mode (classic / ultradesign), viewport (desktop / mobile), reference URL, uploaded image, template and brand context.
3. Editable output canvas, not a flat image: HTML artifact, preview, source/code, multi-turn refinement, section-level edits.
4. Website analysis modes: inspire, clone and enhance. A public URL is evidence for an original branded rebuild, not permission to reuse proprietary assets/source.
5. Mobile app output as coherent multi-screen flows, not a single responsive webpage.
6. Brand kits saved and reusable across subsequent designs.
7. Asset workflows: image, logo, campaign creative, infographic and backgrounds.
8. Reference library search, filters, saved references and template gallery.
9. Project persistence, version history, comments/pins, sharing and collaboration.
10. Export (HTML/assets) and publishing with real deployment/domain ownership.
11. MCP/API integration for external coding agents.
12. Account, credits, billing/plan enforcement and owner/admin controls.

## Public API documentation observed (reference only)

The public docs describe POST /api/v1/generateDesign, prompt or messages, optional streaming, website modes inspire/clone/enhance, session-aware canvas delivery, design_mode classic/ultradesign and viewport desktop/mobile. The API uses the original vendor's bearer keys and account credit/rate-limit budget. AIDesignerBB must not proxy, resell or misrepresent the original API as its own engine. Build independent provider adapters and independent quotas instead.

## Capture and fidelity engine decision

Candidate: https://github.com/jongko54/webEmbedding

- Local CLI/MCP uses Node.js 20+, Python 3.9+, and an installed Chrome/Chromium; Playwright capture runs on the machine where the CLI executes.
- Captures rendered DOM, computed styles, CSS, fonts, images, screenshots and selected interaction states; verifies against live screenshots and responsive breakpoints.
- It can export snapshots / single-file HTML / mechanical React Vite or Next projects.
- It does not recreate original JavaScript or server-side behavior (search, payments, live data, private services). React export is visual conversion, not functional parity.
- Authenticated capture is passive and requires a user-owned browser session supplied intentionally. It does not bypass login, CAPTCHA or bot protection.
- Therefore it is suitable as a visual evidence and regression tool, not as the SaaS backend or a magic one-click clone engine.

## Deployment architecture required

- AIDesignerBB web app: Vercel frontend and API gateway.
- Browser capture worker: isolated Node + Python + Playwright + Chromium runtime (not a normal Vercel serverless function). Must return sanitized capture artifacts and visual-diff reports.
- AI orchestration: server-side provider adapters; keys in encrypted server secrets, never localStorage/sessionStorage.
- Persistence: real auth + database/object storage for users, projects, versions, brand kits, assets and credits.
- Quota enforcement: server-side ledger with atomic transactions; local counters are not security.
- Publishing: isolated generated-site deployment pipeline and domain verification.
- Inspector: browser-based tests of responsive layout, links, runtime errors and screenshot differences, followed by bounded AI repair.

## Verification gates

Do not label the product complete until:
- public route and private authenticated editor surfaces are mapped from authorized evidence;
- each core workflow works end-to-end on desktop and mobile;
- a generation can be created, refined, saved, reopened and exported;
- clone/redesign uses captured evidence and reports missing evidence honestly;
- server-side identity, persistence, credits and ownership are tested;
- publishing produces a real reachable URL;
- screenshot and interaction parity reports are recorded for the reference workflows.

## Access boundary / next dependency

The public site and public product documentation have been inspected. The private dashboard/editor requires the owner's own authenticated session. Do not attempt to sign in or access private account content until the owner explicitly authorizes a secure browser sign-in session. Never request credentials in chat.
