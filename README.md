# Energy Trust Sarl — Company Profile Website

Professional company profile website for **Energy Trust Sarl**, a petroleum importation, trading, and logistics company based in Lubumbashi, DRC.

## Features

- Responsive, professional design
- SEO optimized (metadata, sitemap, robots.txt, JSON-LD structured data)
- Company profile sections: About, Services, Products, Values, Mission & Vision, Contact
- Production-ready Next.js 15 + TypeScript + Tailwind CSS

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

## Deployment

Deploy to [Vercel](https://vercel.com), Netlify, or any Node.js hosting provider.

1. Copy `.env.example` to `.env.local`
2. Set `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://www.energytrustsarl.com`)
3. Update `siteConfig.url` in `src/lib/site.ts` if needed

## Contact (from company profile)

- **Location:** Lubumbashi, DRC
- **Phone:** +243 856 173 736
- **Email:** info@energytrustsarl.com

## Project Structure

```
src/
├── app/          # Next.js App Router pages & SEO routes
├── components/   # UI sections
└── lib/site.ts   # Company content & configuration
```
