# QORIX Studio — AI SaaS Builder

**Founder – Lead Architect:** Baaboura Brahim

QORIX Studio is an independent SaaS-building workspace informed by publicly observable IQX Studio workflows. It is not IQX Studio and does not use IQX source code, private assets, or internal services.

## Current working foundation
- Responsive project workspace and branded interface.
- Prompt-driven HTML generation through configured OpenAI-compatible providers, Anthropic and Gemini.
- User-supplied provider key (session storage) or server-side provider secret.
- Screenshot/image reference for providers that support vision.
- Sandboxed preview, editable HTML, desktop/tablet/mobile widths, local project save, duplicate/delete and HTML export.
- Public URL inspection endpoint with DNS/IP checks, for public pages only.

## IQX-oriented product direction
- SaaS and web/mobile application project creation.
- Multi-workspace organization, member roles and invitations.
- Client/reviewer flows, versioned proofs, comments and explicit approvals.
- Preview before release, GitHub/Figma integration paths.

## Not yet implemented / not to be represented as live
This branch is an early foundation, not a complete IQX-equivalent product. Authentication, server database, true multi-tenant isolation, invitations, team sync, comments, versioned approvals, GitHub OAuth, Figma OAuth, server-side CRUD, billing and app publishing are not connected yet. Projects remain in the current browser. The generated output is front-end HTML, not a deployed full-stack SaaS.

AI is not unlimited or guaranteed free. It requires a configured provider key or an owner-funded provider quota and remains subject to billing, rate limits and provider availability. No silent paid fallback is used.

## Run / deploy
Static HTML/CSS/JavaScript with Vercel serverless functions in /api. Node.js 20+. Configure provider secrets in Vercel environment variables; never commit API keys.
