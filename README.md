<<<<<<< HEAD
# Mahakal Global Exim website

Static, SEO-first corporate website built with Astro, strict TypeScript, Tailwind CSS v4, Astro Content Collections, Zod, Astro Image, Lucide icons, GSAP, and `@astrojs/sitemap`.

The upgraded interface includes an animated product-led hero, a six-stage export timeline, an interactive illustrative shipping-route map, a region/language selector, localized static routes, RTL support, a reusable quote modal, social-link slots, a configuration-driven WhatsApp action, and a responsive Google Maps locality embed.

## Status

The codebase and routes are complete, but the website is intentionally **not launch-ready** until company information, the real product catalog, certificates, contact details, legal text, analytics consent requirements, and a secure form endpoint are confirmed. Draft catalog routes are `noindex` and excluded from both `robots.txt` and the XML sitemap.

## Local development

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
npm run check
npm run build
npm run preview
```

Copy `.env.example` to `.env` and configure values. `SITE_URL` must be the canonical production origin.

## Company and product content

- Update `src/data/company.ts` with verified email, phone, WhatsApp, business address, and social URLs.
- Replace draft categories in `src/data/categories.ts`.
- Replace draft product Markdown in `src/content/products/` with verified content and original product photography.
- After verification, set product `draft: false`, remove `noindex` from catalog pages, remove catalog paths from `public/robots.txt`, and adjust the sitemap filter in `astro.config.mjs`.
- Add verified certificate content only after checking the original company documents.

Social and WhatsApp controls are intentionally hidden until their verified values are set in `src/data/company.ts`. The supplied map identifies a locality only and is not described as a verified office pin.

## Localization

- Default English routes keep their existing URLs.
- Hindi, French, Arabic, Japanese, and German routes are generated under `/hi/`, `/fr/`, `/ar/`, `/ja/`, and `/de/`.
- Shared dictionaries live in `src/i18n/`; Arabic uses RTL document direction and locale-specific fonts are loaded per page.
- Localized product pages remain `noindex` while the underlying catalog is draft. Have a professional native-language reviewer approve all editorial and legal translations before launch.
- The region selector preserves the equivalent page path where a static localized route exists.

## Motion and shipping map

- GSAP/ScrollTrigger enhances visible-by-default content; reduced-motion visitors receive static content.
- The route map uses illustrative reference data from `src/data/shipping-routes.ts`. It is not live tracking and must not be presented as a verified service commitment.
- Route cycling pauses offscreen and after direct interaction; ship movement follows the rendered SVG path.

## Quote email integration

Both the quote modal and contact form submit to the shared `POST /api/quote` endpoint. The repository includes a Vercel Node.js function at `api/quote.ts`; the site pages remain statically generated. The handler validates requests with Zod, enforces a request-size limit, checks the request origin, applies honeypot and warm-instance rate limiting, prevents duplicate submission IDs, escapes customer content, and sends branded HTML plus plain-text email through Nodemailer.

1. Copy `.env.example` to `.env` for local server-function testing. Never commit `.env`.
2. Enable 2-Step Verification on the Google account used by `SMTP_USER`, then create a Google App Password. Store the 16-character value as `SMTP_PASS`; do not use the normal Google password.
3. Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM_NAME`, `MAIL_FROM`, `MAIL_TO`, and `FORM_ALLOWED_ORIGIN` as encrypted environment variables in the deployment platform.
4. Set `FORM_ALLOWED_ORIGIN` to the exact public website origin, with no trailing slash. `PUBLIC_FORM_ENDPOINT` should remain `/api/quote` when the static site and Vercel function share a deployment.
5. Deploy the repository to Vercel. The root `api/quote.ts` file becomes the `/api/quote` function while Astro still emits static pages to `dist/`.
6. Submit one authorized test enquiry after deployment. A successful API response confirms that SMTP accepted the message; inbox delivery must be checked separately in the recipient mailbox and spam folder.

The in-memory limiter is a best-effort first layer for each warm function instance. For higher traffic or sustained abuse, add Vercel Firewall rate limiting or a durable external limiter and optionally Cloudflare Turnstile. A host other than Vercel must deploy `serverless/quote-handler.ts` through a compatible Node.js function and point `PUBLIC_FORM_ENDPOINT` to it; SMTP code cannot run from static hosting alone.

## Analytics and Search Console

- Set `PUBLIC_GA_MEASUREMENT_ID` to enable GA4. Add a consent platform where applicable before enabling analytics.
- Set `PUBLIC_GOOGLE_SITE_VERIFICATION` for Search Console verification.
- Submit `/sitemap-index.xml` after the production URL is final.

## Deployment

Run `npm run build` and deploy the generated `dist/` directory to any static host. Configure clean URL fallback behavior only if the host requires it; every route is emitted as static HTML.

## SEO launch checklist

- Confirm `SITE_URL`, canonical URLs, HTTPS, and one preferred hostname.
- Replace every draft product and company statement with verified content.
- Remove draft catalog `noindex` only after meaningful unique content is ready.
- Verify title, description, H1, breadcrumbs, image alt text, Organization data, and eligible structured data.
- Add real OG imagery and social profiles.
- Validate `robots.txt` and sitemap contents.
- Test broken links and the custom 404 page.
- Verify mobile layouts at 360, 390, 768, 1024, 1440, and 1920 pixels.
- Run Lighthouse and address LCP, INP, CLS, font, and image findings on the deployment target.
- Test keyboard navigation, focus visibility, modal focus return, Escape close, accordions, labels, errors, and contrast.
- Complete legal review and confirm the privacy implications of every configured provider.

## Generated visual assets

Four original raster assets were generated for this project and saved in `src/assets/`: `hero-agri-export.png`, `spices-botanicals.png`, `grains-pulses.png`, and `export-packaging-quality.png`. They contain no logo, text, or certification claim. The original Mahakal logo was copied unchanged from the supplied `image/` folder.
=======
# client-business-website
static normal
>>>>>>> 98f57e47260795236049bd4b3c8d7cf2c4490468
