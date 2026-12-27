# Alpine: free Astro landing page template for a mobile app

A black and white landing page for an iOS or Android app, built with **Astro 7** and **Tailwind CSS 4**. No UI framework, a few tiny scripts, and a static build you can host anywhere for free.

[**Live preview and details**](https://vonexdesign.com/templates/alpine-app/?utm_source=github&utm_medium=readme&utm_campaign=alpine-app) · [More templates](https://vonexdesign.com/templates/?utm_source=github&utm_medium=readme&utm_campaign=alpine-app)

![The first screen of Alpine: a large headline and a phone with the app](docs/desktop.png)

<img src="docs/phone.png" alt="Alpine on a phone" width="300">

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/ponslookspain/astro-app-landing-page)

## What is inside

- Four pages: home, support, legal (privacy policy and terms) and 404. The App Store asks for a support page and a privacy policy, so both are ready to fill in.
- Hero with a phone, spec cards, three pinned feature blocks, steps, numbers, reviews, a full-width photo, monthly and yearly prices, questions and a download block with a QR code.
- All the words and links in one file, `src/content/site.ts`.
- Colors, fonts and spacing as tokens in `src/styles/theme.css`.
- Works on phone, tablet and desktop, and respects reduced motion.

## Start

You need [Node.js](https://nodejs.org/) 22 or newer.

```bash
git clone https://github.com/ponslookspain/astro-app-landing-page.git my-app-site
cd my-app-site
npm install
npm run dev
```

Open http://localhost:4321.

## Make it yours

1. **Text:** edit `src/content/site.ts`. Every page updates.
2. **App screens:** replace the five pictures in `src/assets/screens/` and keep the names. Portrait, 568 × 1208 px or larger.
3. **Photo, portraits, QR code:** in `src/assets/photos/`, `avatars/` and `icons/qr.svg`. The QR code is a sample and does not lead to a real app.
4. **Colors:** change `--color-ink` and `--color-surface` in `src/styles/theme.css`.
5. **Support form:** create an address at a form service such as Formspree or Web3Forms and put it in `supportPage.form.action`. Until then the button shows an error.
6. **Legal texts:** the privacy policy and the terms are samples, not legal advice. Write your own.

Names, ratings, reviews and numbers are samples too. Replace all of them before you publish.

## Put it online

Set your domain as `site` in `astro.config.mjs`, then run `npm run build`. The finished site is in `dist`. Netlify, Cloudflare and Vercel all build it with `npm run build` and the output folder `dist`.

## Want your AI to do it?

This free version is the whole website. There is also a [version for $19](https://vonexdesign.com/templates/alpine-app/?utm_source=github&utm_medium=readme&utm_campaign=alpine-app) with instructions for Claude Code, Codex and Cursor: a description of the design system, nine skills (fill in your business, add a page, check before launch, publish) and a script that finds leftover sample text. The same design is free for [Framer](https://vonexdesign.com/templates/alpine-app/?utm_source=github&utm_medium=readme&utm_campaign=alpine-app).

## License

Free for any number of personal and commercial sites. You cannot sell it or publish it as a template. See [LICENSE.md](LICENSE.md).

Made by [Vonex Design](https://vonexdesign.com/?utm_source=github&utm_medium=readme&utm_campaign=alpine-app). Found a bug? Open an issue.
