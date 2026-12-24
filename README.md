# BAABOURA ONE AI — Creative Workspace

**Founder – Lead Architect:** Baaboura Brahim

A unified AI creation workspace inspired by publicly observable workflows from Maker, IQX Studio and Uvilno. This is an independent implementation; it does not contain their proprietary source code, private assets, or internal services.

## Current implementation in this branch

- Responsive branded workspace (dark / gold visual identity).
- AI-generated HTML documents through OpenAI-compatible providers, Anthropic and Gemini.
- Provider selection, model selection, browser-session BYOK and server environment secrets.
- Public website URL inspection with DNS/IP checks intended to block private network targets.
- Screenshot/image reference input for supported vision providers.
- Sandboxed live HTML preview, desktop/tablet/mobile widths, editable source, local project save, duplicate/delete and HTML export.
- Template starting points and integration documentation directory.

## Important boundaries — read before use

This branch is an early working foundation, **not** a pixel-identical Maker/IQX/Uvilno clone and not yet a full-stack app builder.

- The URL inspector reads public HTML structure and visible text; it does not reproduce a private page, bypass login, or guarantee pixel-perfect visual capture.
- Generated web-app output is a front-end HTML prototype. Cloud database, real authentication, server-side CRUD, payments, collaboration, version approvals and app publishing are not connected yet.
- Saved projects are stored in the current browser only; they do not sync across devices.
- The local free-credit counter is a browser demo counter, not a secure server quota.
- AI inference is not unlimited or guaranteed free. It requires a configured provider key and is subject to that provider's billing, rate limits and availability.
- Integration directory entries are documentation links, not authenticated connections.
- Never commit API keys. Prefer server-side environment variables for a shared public deployment.

## Development

- Node.js 20+
- Static HTML/CSS/JavaScript frontend
- Vercel serverless functions in /api

Import this repository into Vercel and configure the required provider secrets in the project environment variables. Do not treat a successful static deployment as proof that all platform services are implemented.

## Product specification

See docs/BAABOURA-ONE-AI-SPEC.md for the verified capability map, architecture, phased roadmap and release acceptance tests.
