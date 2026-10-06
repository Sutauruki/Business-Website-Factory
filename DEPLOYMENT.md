# Deployment guide

Business Website Factory is a standard Next.js app. Every page is pre-rendered at build time, so it deploys to any host that supports Next.js — and costs little or nothing to run.

- [Before you deploy](#before-you-deploy)
- [Option A — Vercel (recommended)](#option-a--vercel-recommended)
- [Option B — Netlify](#option-b--netlify)
- [Option C — Your own server (VPS / cPanel Node.js)](#option-c--your-own-server-vps--cpanel-nodejs)
- [Connecting a domain](#connecting-a-domain)
- [After launch](#after-launch)
- [Updating a live site](#updating-a-live-site)

---

## Before you deploy

1. **Client mode:** `config/site.ts` → `demoMode: false`.
2. **Content:** every placeholder in `config/` replaced; client images in `public/images/`.
3. **Favicon:** `public/favicon.svg` replaced (or update `seo.favicon`).
4. **Domain:** you know the final URL, e.g. `https://www.yourclient.com`.
5. **Checks pass:**

   ```bash
   pnpm check   # typecheck + lint + production build
   ```

6. **Secrets:** never commit `.env.local`. The only variable this project needs is `NEXT_PUBLIC_SITE_URL`, which is public.

## Option A — Vercel (recommended)

Vercel is made by the creators of Next.js and has a free tier suitable for most small-business sites (check Vercel's current terms for commercial use of the free plan).

1. Create a GitHub (or GitLab/Bitbucket) repository and push the project:
   ```bash
   git init && git add -A && git commit -m "Client website"
   git remote add origin https://github.com/you/client-site.git
   git push -u origin main
   ```
2. Go to https://vercel.com → **Add New… → Project** → import the repository.
3. Framework preset: **Next.js** (detected automatically). Leave build settings at their defaults.
4. **Environment Variables:** add `NEXT_PUBLIC_SITE_URL` = `https://www.yourclient.com`.
5. Click **Deploy**. You get a `*.vercel.app` URL in about a minute.
6. Every future `git push` redeploys automatically.

## Option B — Netlify

1. Push the project to a Git repository (as above).
2. On https://app.netlify.com → **Add new site → Import an existing project**.
3. Netlify detects Next.js and configures the build automatically (build command `pnpm build`).
4. **Site configuration → Environment variables:** add `NEXT_PUBLIC_SITE_URL`.
5. Deploy.

## Option C — Your own server (VPS / cPanel Node.js)

Requirements: Node.js 20.9+ on the server.

```bash
# on the server
git clone https://github.com/you/client-site.git && cd client-site
pnpm install --frozen-lockfile
echo "NEXT_PUBLIC_SITE_URL=https://www.yourclient.com" > .env.local
pnpm build
pnpm start -p 3000
```

Keep it running with a process manager such as PM2:

```bash
npm install -g pm2
pm2 start "pnpm start -p 3000" --name client-site
pm2 save && pm2 startup
```

Put Nginx (or your panel's reverse proxy) in front of port 3000 and enable HTTPS (e.g. Let's Encrypt). On cPanel hosts with "Setup Node.js App", point the application startup to `node_modules/next/dist/bin/next` with the argument `start`, after running `pnpm build`.

> Shared PHP-only hosting cannot run Next.js. Use Vercel/Netlify or a host with Node.js support.

## Connecting a domain

**Vercel:** Project → **Settings → Domains** → add `yourclient.com` and `www.yourclient.com`, then create the DNS records Vercel shows you at the domain registrar (Whogohost, Qservers, Namecheap, GoDaddy, etc.). HTTPS is automatic.

**Netlify:** Site → **Domain management → Add a domain**, then follow the DNS instructions.

After the domain works, make sure `NEXT_PUBLIC_SITE_URL` matches it exactly (including `https://` and `www` if used) and redeploy.

## After launch

- Visit `/robots.txt` and `/sitemap.xml` on the live domain to confirm they use the real URL.
- Add the site to **Google Search Console** and submit `https://yourdomain.com/sitemap.xml`.
- Create or update the client's **Google Business Profile** with the website link.
- Test every WhatsApp button on a phone.
- Share a link on WhatsApp to check the preview image and title.
- Optionally add analytics (Vercel Analytics, Plausible, Google Analytics) — see the Next.js analytics guide.

## Updating a live site

1. Edit the files in `config/` (or images in `public/images/`).
2. Run `pnpm check` locally.
3. Commit and push — Vercel/Netlify redeploy automatically. On your own server, `git pull && pnpm install && pnpm build && pm2 restart client-site`.
