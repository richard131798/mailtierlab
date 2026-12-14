# MailTierLab

Compare real 2026 pricing across Mailchimp, Kit, beehiiv, Klaviyo, Brevo, MailerLite, Substack & Ghost—expose hidden bloat and 10% fee traps.

**Live Web App:** [https://mailtierlab.com/](https://mailtierlab.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://mailtierlab.com/mcp` (server card: `https://mailtierlab.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://mailtierlab.com/
