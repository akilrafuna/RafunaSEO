# Launch checklist

## 1. Before you push (needs you)

- [ ] Buy **rafunaseo.com**. `public/CNAME` already contains it.
- [ ] Create a GitHub repository and push `website-v3/` as its root. Only after you approve the build.
- [ ] GitHub repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow `.github/workflows/deploy.yml` builds and deploys on every push to `main`.
- [ ] At your domain registrar, point DNS to GitHub Pages:
  - `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
  - `AAAA` records for `@`: 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
  - `CNAME` for `www`: `<your-github-username>.github.io`
- [ ] GitHub repo → Settings → Pages → **Custom domain: rafunaseo.com** → Save → wait for the DNS check → tick **Enforce HTTPS**.
- [ ] **Same day:** in `.github/workflows/deploy.yml` delete the two lines `SITE_URL: https://akilrafuna.github.io` and `BASE_PATH: /RafunaSEO`, then push. Until the domain works, those lines build every link for `akilrafuna.github.io/RafunaSEO/` (see `scripts/rebase.mjs`); once the domain is connected they would break the links there.
- [ ] Optional but recommended: in GitHub (Settings → Pages) verify the domain for your account, so nobody else can claim it.

## 2. The blog: set the launch date

The blog has 100 articles in Albanian and 20 each in English and German, in `src/content/blog/<lang>/`. A build only includes articles whose date has passed, and the GitHub workflow rebuilds the site every day at 06:10 UTC, so the queue publishes itself. No database.

- [ ] Before the first push, set the real launch date (the first 25 go live that day, the rest three a week after it):

```
node scripts/blog-dates.mjs 2026-12-01
```

- [ ] Want everything live on day one instead? Set the date and then move every `date:` in `src/content/blog` to the same day (ask me; it is one command).
- [ ] GitHub turns off scheduled workflows in a public repository after 60 days without any activity. The schedule runs about six months, so push something at least every two months, or re-enable the workflow under Actions if GitHub pauses it.
- [ ] Preview everything, scheduled articles included: `BLOG_NOW=2027-06-01 pnpm build && pnpm preview`.
- [ ] After adding or editing articles: `node scripts/check-links.mjs` after a build (0 broken links), and `pnpm og` with the preview running to draw new share images.

## 3. Facts still missing (the site hides them until you fill them in)

Edit `src/data/site.ts`, then push.

- [ ] `openingHours`: shows on the contact page and in schema once set.
- [ ] `foundingYear`: optional.
- [ ] `vatRegistered`: if yes, tell me and the prices get the right VAT note.

## 4. Right after launch

- [ ] **Google Search Console**: add the domain property (DNS TXT verification) → Sitemaps → submit `https://rafunaseo.com/sitemap.xml`.
- [ ] **Bing Webmaster Tools**: import from Search Console or verify → submit the same sitemap. Bing also feeds Microsoft Copilot.
- [ ] **Google Business Profile** for Rafuna SEO:
  - set it up as a service-area business with the address hidden and service areas listed (Prishtinë, Prizren, Pejë, Gjakovë, Ferizaj, Gjilan, Mitrovicë)
  - use exactly: name "Rafuna SEO", phone +383 44 114 055, website https://rafunaseo.com/
  - then add the profile URL to `sameAs` in `src/data/site.ts`
- [ ] **Bing Places for Business**: same name, phone and website (import from Google works).
- [ ] **Apple Business Connect**: same name, phone and website.
- [ ] Check every page's share preview: paste a URL into WhatsApp to yourself. The 1200×630 image should appear.
- [ ] Run PageSpeed Insights on https://rafunaseo.com/ and confirm it matches the lab numbers on the site; re-run `pnpm measure` if anything changes.
- [ ] Redirect map: none. No old URL was ever live (see `docs/legacy-audit.md`).

## 5. Rafuna Consulting proof (to add results to the case study)

- [ ] On your phone, with the date visible, screenshot a Google search for "kontabilist Prishtinë" and the Maps results.
- [ ] Screenshot the ChatGPT answer to the same question, with the question and the date visible.
- [ ] If you have access, screenshot Search Console → Performance for rafunaconsulting.com (queries, positions, dates).
- [ ] Send them and they go into the case study with dates. Until then it shows no ranking claims.

## 6. Useful commands (inside `website-v3/`)

```
pnpm install
pnpm build          # production build into dist/
pnpm preview        # serve dist/ on http://localhost:4321
pnpm verify         # one H1, canonical, hreflang, JSON-LD, lengths, overflow at 360/390 (needs preview running)
pnpm measure        # Lighthouse mobile on key pages; updates src/data/measured.ts
pnpm og             # regenerate the 1200×630 share images (needs preview running)
pnpm check          # astro check (types)
```

## 7. AI discovery files (generated from the same data as the pages)

- `/robots.txt`: every search and AI crawler allowed, with `Content-Signal: search=yes, ai-input=yes, ai-train=yes`.
- `/llms.txt` and `/llms-full.txt`: profile, services, prices and every live article.
- `/ai.txt`: plain-text guidance for AI crawlers and where the facts are.
- `/brand.txt`: name, description, voice, what we never claim, colours.
- `/ai.json`: the same facts as structured JSON, plus the list of live articles.

None of these is a ranking factor in Google. They are cheap, honest summaries that AI crawlers and agents can read in one request. If a fact changes (phone, prices, hours), change it in `src/data/` and every file updates on the next build.
