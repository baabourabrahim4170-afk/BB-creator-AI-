# BAABOURA ONE AI — Product blueprint

**Founder – Lead Architect:** Baaboura Brahim  
**Working branch:** `baaboura-one-ai`  
**Status:** architecture baseline; not yet a production-ready release.

## Product rule

Build one original workspace under the Baaboura brand. Reproduce publicly observable workflows and functional outcomes, not proprietary source code, private assets, or inaccessible internal screens. Every feature in the UI must be labelled as implemented, connected, preview-only, or planned. Never simulate a successful save, AI call, payment, authentication, deployment, or inspection.

## Reference capability map

### Maker — primary creation experience

Verified public workflows:
- Start from a public URL and create a makeover.
- Clone a public page as faithfully as possible from its URL.
- Start from a plain-language idea, Figma file, screenshot/image, or template.
- Create pages and sections; edit existing pages.
- AI+ product content and product-page enrichment.
- Image and video generation for campaigns, lifestyle and product content.
- Brand style guides, reusable components, templates and playbooks.
- Variants, A/B testing, insights, localization/personalization and collaboration are listed as Maker capabilities; implementation in this project requires separate work and must not be presented as connected by default.

### IQX Studio — application engineering workspace

Verified public workflows:
- Prompt-driven project creation and iterative AI agent editing.
- Running preview before publish.
- Full-stack app workflows involving code, databases, storage and deployment.
- GitHub and Figma connections where authorized.
- Web and mobile app paths (Expo / React Native) are documented.
- Project/workspace isolation, invitations, reviewer/client flows and versioned approvals are design requirements to implement and test.

### Uvilno — app runtime and data services

Verified documented capabilities and boundaries:
- Typed data schemas and server-validated CRUD.
- Project visitor authentication with configured providers.
- Polling subscriptions (documented as four-second polling, not WebSockets).
- Bounded transactional automations and persisted activity logs.
- Managed AI connector only when enabled; metered creator allowance and response limits apply.
- Device-local media storage is not cloud team storage.
- Checkout is documented in test mode; Stripe Connect is an explicit setup.
- Publishing, custom domains, source ownership and paid/limited entitlements must be represented honestly.

## Unified navigation

1. **Home / Create** — one prompt composer with modes: Website, Page, Section, Web App, Mobile App, Brand Kit, Image, Video.
2. **Remix** — URL, screenshot, image, Figma and template inputs; public-page inspector; visual comparison and editable output.
3. **Projects** — project list, status, last saved version, preview and export.
4. **Editor** — live preview, code/source view, responsive device sizes, undo/version history, AI targeted edits.
5. **Brand Studio** — brand profile, colors, fonts, logo assets, reusable components and design tokens.
6. **App Data** — schemas, records, auth roles, activity and automations; unavailable until a real backend is configured.
7. **Integrations** — provider routing, user-owned API keys, GitHub, Figma, database, storage and hosting connections with explicit connection status.
8. **Publish** — build checks, preview URL, public deployment and custom domain; no fake publish button.
9. **Usage & Settings** — provider, model, quota, key security, account and language.

## AI provider policy

- Permanent access to the workspace is a product goal; inference is quota-limited.
- Free AI usage is a finite monthly/daily allowance, not unlimited inference.
- Support server-managed provider keys and user-owned keys (BYOK). Never expose server secrets in browser code.
- Show selected provider, model, quota, and provider errors before or after each call.
- Do not silently fall back to a paid provider.
- Store no API keys in Git. Browser session keys are temporary and must be clearly disclosed.

## Ownership and security

- Original BAABOURA ONE AI name, visual identity, code and project data belong to the project owner subject to third-party provider and hosting terms.
- Do not copy Maker/IQX/Uvilno trademarks, logos, proprietary source or private assets.
- Public URL inspection must block localhost, private IPs, redirects to private networks, and non-HTTP(S) protocols.
- Use server-side authorization for every private project and data operation.
- Keep payment-card data out of application databases; use a payment provider's hosted checkout.

## Release gates

### Gate 1 — honest functional foundation
- Brand identity and responsive workspace.
- Real provider request and visible provider errors.
- Public URL inspection with SSRF protection.
- HTML preview, code editor, local save and export.
- Explicit local-only warning until cloud persistence is added.

### Gate 2 — cloud product
- Real account system, server database, project ownership and multi-device sync.
- Server-enforced quotas and usage ledger.
- Version history and rollback.
- GitHub connection with least-privilege permissions.

### Gate 3 — full creator platform
- Full-stack project generation, schema-backed app data, authentication, storage and transactional automations.
- Build/runtime verification, repair loop and publish pipeline.
- Collaboration, comments, reviewer approvals and isolated workspaces.

### Gate 4 — media and growth suite
- Image/video provider adapters, brand-aware campaigns, product content, localization, variants, A/B testing and analytics.

## Acceptance tests (must pass before calling a release complete)

- New project can be created, reopened and edited.
- AI generation makes a real provider request and returns an actual HTML document.
- Missing/invalid provider keys show an actionable error; no mock success.
- URL inspector rejects private/local addresses and follows only safe public redirects.
- Preview runs in a sandboxed iframe and remains responsive at mobile/tablet/desktop sizes.
- Save and export work; local-only storage is labelled as such.
- API keys are never committed or returned to the browser from server environment variables.
- No payment, auth, cloud sync, collaboration or publish feature is labelled operational until it passes an end-to-end test.
