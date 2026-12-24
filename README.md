# nistall.dev — Portfolio

Personal portfolio for Pablo Nistal, DevOps engineer based in A Coruña, Spain.

## Stack

- **Framework:** Astro 6
- **Styles:** Tailwind CSS 4
- **Content:** MDX + Astro Content Collections (Content Layer API)
- **i18n:** EN (default `/`) + ES (`/es/`)
- **Deploy:** Cloudflare Workers Builds from `main`. GitHub Actions does secret scanning and a build check.

## Local dev

```bash
npm install
npm run dev
# → http://localhost:4321
```

## Structure

- `/` — English (default)
- `/es/` — Spanish
- `/blog/` — Technical blog (noindex until an entry ships)
- `/case-studies/` — Deep dives

## Adding content

**Blog post (EN):** `src/content/blog/en/<slug>.mdx`
**Blog post (ES):** `src/content/blog/es/<slug>.mdx`
**Case study (EN):** `src/content/case-studies/en/<slug>.mdx`
**Case study (ES):** `src/content/case-studies/es/<slug>.mdx`

Set `draft: false` to publish.
