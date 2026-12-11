# RainClash site

The RainClash website: a localized (ru/en/zh-CN) Nuxt 4 static site on Cloudflare Pages,
served at https://rainclash.app. The repository lives at `Hoxiee/rainclash-site`; the private npm package is named `rainclash-site`.

## Development

Node.js from `.node-version`. Static builds require `zip`; tests also use `unzip`.

```sh
npm ci
npm run dev
```

Keep this checkout at `../rainclash-site/` beside the `RainClash/` app checkout; the
repositories are committed and deployed independently.

## What lives where

- `content/docs/`: snapshot of the app's `docs/`, refreshed with
  `npm run docs:sync -- ../ReClash` and `npm run docs:diagrams`. Do not edit by hand.
- `shared/provider/standard.json`, `public/schemas/`, `public/runtime/kernel.js`:
  copied from the app (`node ../ReClash/tool/site_docs.mjs --sync`, `--check` to verify).
- `shared/provider/builder/`: the manifest builder; types come from the schema,
  `form.ts` adds only labels and layout (`npm run builder:test`).
- `shared/provider/mocks.json`: the seven mock subscriptions behind `/mock-subs`,
  `/mock/<key>` and `/mock-config/<key>.yaml`. Nodes are loopback, links are examples.
  `npm run mocks:test` checks every manifest against the schema and the app's parser.
- `provider-skills/`: installable Agent Skills, offline fixtures and the version stamp. Static builds
  emit a versioned ZIP, a latest download and an install guide with SHA-256 under `/provider-skills/`.
- `app/motion/`, `shared/motion/`: spring motion, the loader and route transitions.

## Verify

```sh
npm run check      # typecheck, build, static output and the 120 KiB JS budget per route
npm run test:e2e   # Playwright against a local Wrangler Pages server
```

## Deploy

`.github/workflows/ci.yml` is the only publisher: a green push to `main` (or a manual
run on `main`) uploads the verified build with `functions/`, then checks the live site.
It needs the `CLOUDFLARE_API_TOKEN` Actions secret; Cloudflare's own Git builds stay off.
Roll back from the Pages dashboard.

## Search visibility and domain changes

The public identity is RainClash, a free open-source proxy client powered by rain-core,
a patched mihomo engine with client-side Xray compatibility. Use the same description
on GitHub and the website. Keep protocol claims tied to the public lab reports and
separate import success from live TCP/UDP interoperability. Do not imply full Xray
configuration support or that a core test establishes platform VPN behavior.

The build prerenders readable HTML and emits canonical URLs, language alternates,
software structured data, sitemap.xml, robots.txt and llms.txt. The latter is a small
source index for agents, not a ranking guarantee. No analytics or visitor tracking is added.
Production deploys submit the sitemap URLs to IndexNow; the key from `shared/site/indexnow.ts`
is served at `/<key>.txt` and is public by design.

Build-time settings (also listed in .env.example):

| Local environment | GitHub Actions repository variable | Purpose |
| --- | --- | --- |
| NUXT_PUBLIC_SITE_ORIGIN | SITE_ORIGIN | HTTPS production origin, no path; currently https://rainclash.app |
| NUXT_PUBLIC_SITE_INDEXABLE | SITE_INDEXABLE | true for public production, false for a prelaunch build |
| NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION | GOOGLE_SITE_VERIFICATION | Search Console HTML verification token |
| NUXT_PUBLIC_BING_SITE_VERIFICATION | BING_SITE_VERIFICATION | Bing Webmaster Tools HTML token |
| NUXT_PUBLIC_YANDEX_SITE_VERIFICATION | YANDEX_SITE_VERIFICATION | Yandex Webmaster HTML token |

A false indexing setting emits noindex in pages and response headers and an empty
sitemap. Crawling stays allowed so bots can read noindex. This is not access control.
Production defaults remain indexable. Verification tokens are optional; the existing
Google token is retained only for the current pages.dev origin. DNS verification is
also available through each engine's webmaster console.

When the new domain has been bought:

1. Add it to the existing Cloudflare Pages project and verify DNS and HTTPS. Keep
   existing localized paths; choose either the apex or www as the canonical host.
2. Set SITE_ORIGIN and the new domain's verification tokens in GitHub repository
   variables. Keep SITE_INDEXABLE=false for an unpublished rehearsal, then true for
   the public launch. Rebuild: these values are baked into static HTML and artifacts.
3. Inspect the build and run npm run check and npm run test:e2e. Static checks reject
   canonical, alternate, sitemap and llms.txt URLs on a different origin. The deploy
   workflow reads the same origin for its environment URL and production smoke check.
4. Attach `www.<domain>` as a second Pages custom domain so Cloudflare creates its
   DNS record. `functions/_middleware.ts` answers `pages.dev` and `www` with a 301 to
   the apex, keeping the path and query; a fragment never reaches the server and
   stays client-side. Bulk Redirects cannot target `pages.dev`, whose hostname is not
   in the account's zones. `public/_routes.json` therefore includes every page path
   and excludes hashed assets, so only page requests invoke the Function; preview
   deployments (`<hash>.rainclash.pages.dev`) bypass the redirect. Test docs,
   downloads, legacy `.html` links and query import links after enabling it.
5. Update the application READMEs, canonical docs download links, GitHub About
   homepage and .github/repository-metadata.json in the application repository.
   Commit the canonical documentation only with separate authority, then synchronize
   its snapshot with npm run docs:sync -- ../ReClash. Never publish a draft snapshot.
6. Verify the new domain in Google Search Console, Bing Webmaster Tools and Yandex
   Webmaster; submit its /sitemap.xml and inspect the home, download and docs pages.
   Use the applicable site-move tools for already indexed old URLs. Keep old-domain
   redirects for at least a year and retain ownership of the old hostname.
7. Check that Cloudflare WAF and bot rules allow legitimate search crawlers,
   including OAI-SearchBot. Review impressions, indexed pages and available AI
   citation reports after launch; local agent probes do not measure search rankings.

Primary references: [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide),
[Google domain moves](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes),
[Bing guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a),
[OpenAI crawler controls](https://developers.openai.com/api/docs/bots), and
[Cloudflare redirect limitations](https://developers.cloudflare.com/pages/configuration/redirects/).
