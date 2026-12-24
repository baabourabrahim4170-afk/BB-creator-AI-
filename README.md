# AIDesignerBB — Creative Intelligence Workspace

Founder – Lead Architect : Baaboura Brahim

## Included
- Responsive creation workspace, HTML editor, live preview and HTML export.
- Browser-local project library.
- Dynamic technology radar API: GitHub releases for major developer/AI projects and Hacker News latest stories. Refreshed on demand; server cache 60 seconds.
- Integration directory linking to official docs.
- Serverless AI endpoint for OpenAI, OpenRouter, Anthropic, Google Gemini, Groq and Mistral. Configure provider secrets in Vercel environment variables (OPENAI_API_KEY, OPENROUTER_API_KEY, ANTHROPIC_API_KEY, GOOGLE_API_KEY, GROQ_API_KEY, MISTRAL_API_KEY). BYOK is also supported for a single browser session.

## Deploy
Import this GitHub repository into Vercel. Runtime: Node.js 20+. Functions are in `/api`.

## Important product boundaries
This is a functional first platform foundation, not a verified pixel-identical AIDesigner clone. Projects remain local to the browser; there is no multi-user auth or cloud database yet. Integration directory entries are documentation links, not authenticated connections. Live feed refreshes whenever requested and uses public endpoints; it does not guarantee every source is instantaneous or available. AI provider usage can incur charges. Never commit API keys.
