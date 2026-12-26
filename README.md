# Raw Filter — Fruit Juice Storefront

Raw Filter is a Next.js website concept for **No Filter Juice Co.** It presents a fruit juice brand through product pages, flavor discovery, animated storytelling, and a client-side cart.

## Features

- Juice product and flavor showcases
- Cart drawer and shopping interactions
- Responsive navigation and accessible UI components
- Smooth scrolling and motion effects
- Next.js App Router pages

This repository is a website prototype. It does not provide production checkout, payment processing, or order fulfillment.

## Built with

- Next.js and React
- Tailwind CSS
- Framer Motion and Lenis
- Lucide React icons

## Local development

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000). Build and start the production server with:

```bash
npm run build
npm start
```

## Repository map

- `src/app/` — routes, pages, and shared layout
- `src/components/` — storefront, shop, and cart UI
- `src/context/` — cart state
- `public/` — static assets

## SEO notes

The site title and description are configured in `src/app/layout.tsx`. Replace the prototype wording with accurate business details before deployment. Add canonical URLs, sitemap entries, or structured business data only when a production domain and verified business information are available. Search ranking cannot be guaranteed.

## License

No license file is currently provided. Ask the repository owner before reusing code or assets.
