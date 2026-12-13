# Brain Battle 4.0 Website

Official website for **Brain Battle 4.0**, a free hackathon organized by **Coding Junction** at **UIT Burdwan**.

Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP, Lenis, and Three.js (`@react-three/fiber`).

---

## Current Setup

### Already Configured
- **Branding & Metadata** ([`src/content/site.ts`](src/content/site.ts)): Page title (`Brain Battle 4.0`), organizer (`Coding Junction`), venue (`UIT Burdwan`), and entry fee (`Free`).
- **About & Schedule** ([`src/sections/About.tsx`](src/sections/About.tsx), [`src/sections/Timeline.tsx`](src/sections/Timeline.tsx), [`src/content/sections.ts`](src/content/sections.ts)):
  - Brain Battle 4.0 overview and **Events Scheduled** copy.
  - Five tentative stages starting **March 2, 2027**:
    1. **Online Coding Round** — `Mar 2, 2027 (Tentative)`
    2. **Tech Triad** — `Mar 4, 2027 (Tentative)`
    3. **Brain Brawl** — `Mar 5, 2027 (Tentative)`
    4. **Final Showdown - Hackathon** — `Mar 7, 2027 (Tentative)`
    5. **Award Ceremony** — `Mar 12, 2027 (Tentative)`
- **Previous Editions Gallery** ([`src/sections/Highlights.tsx`](src/sections/Highlights.tsx)): Interactive photo switcher with **Brain Battle 1.0** (`bb1-*`) and **Brain Battle 2.0** (`bb2-*`) `.webp` images in [`public/photos/`](public/photos).

### Still Needed Before Launch
Update these remaining fields in [`src/content/site.ts`](src/content/site.ts) and [`src/content/sections.ts`](src/content/sections.ts) when confirmed:

1. **Domain (`url`)**: Replace `https://www.example.com` with your live HTTPS domain (used for canonical tags, `sitemap.xml`, `robots.txt`, and social previews).
2. **Coding Junction Contact & Socials**:
   - `contact.email`, `contact.phone`, `contact.address`
   - `socials.instagram`, `socials.linkedin`, `socials.x`, `socials.youtube`
3. **Forms (`forms.endpoint`)**: Add your Formspree endpoint or Web3Forms endpoint + `accessKey`. Until configured, forms display *"This form opens soon."*
4. **Registration & Rules**:
   - `registrationUrl` and `status`
   - `event.start` (ISO timestamp, e.g. `"2027-03-02T09:00:00+05:30"`, to activate the live countdown)
   - `event.registrationOpens`, `event.participation`, `event.teamSize`
5. **Editions & Sponsors** ([`src/content/sections.ts`](src/content/sections.ts)):
   - Add **Brain Battle 3.0** photos, showcase projects, and winning teams to `editions`.
   - Add confirmed sponsors to `sponsorTiers`.

---

## Local Development

```bash
npm install
npm run dev      # start local dev server
npm run build    # type-check and build production bundle into dist/
npm run preview  # preview dist/ locally
```

> Always run `npm run build` after changing content in `src/content/site.ts`, `src/content/sections.ts`, or `public/` so `dist/` stays up to date.

---

## Managing Photos & Sponsor Logos

1. Place high-resolution original photos in [`photos-original/`](photos-original).
2. Compress and convert them to `.webp` (max width `1600px`) inside [`public/photos/`](public/photos):
   ```bash
   npm run images
   ```
3. List the generated `/photos/<filename>.webp` paths and `alt` descriptions under `editions` in [`src/content/sections.ts`](src/content/sections.ts).
4. Place sponsor logos in `public/sponsors/` and reference them in `sponsorTiers` in [`src/content/sections.ts`](src/content/sections.ts).

---

## Deployment

Security headers and immutable asset caching are pre-configured in [`netlify.toml`](netlify.toml) and [`vercel.json`](vercel.json):

- **Netlify**: Connect the repository (`npm run build`, publish directory `dist`) or drag-and-drop `dist/`.
- **Vercel**: Import the repository (Vite preset, build command `npm run build`, output directory `dist`).
- Add your custom domain in your host's dashboard and verify HTTPS once DNS propagates.

---

## Post-Publish Checklist

- **Forms**: Submit both the update-notification form and contact form on the live site to verify delivery.
- **Analytics & Search**: If using Google Analytics or Google Search Console, fill in `analyticsId` (consent banner loads automatically) and `googleVerification` in [`src/content/site.ts`](src/content/site.ts), rebuild, and submit `/sitemap.xml`.
- **Legal Pages**: Review [`privacy.html`](privacy.html) and [`terms.html`](terms.html) with the Coding Junction organizing team before launch.
- **Mobile & Link Previews**: Test on mobile browsers (iOS Safari and Android Chrome) and verify Open Graph previews.
