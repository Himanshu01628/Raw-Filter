# Raw Filter — Fruit Juice Storefront

Raw Filter is a Next.js website concept for **No Filter Juice Co.** It presents a fruit juice brand through product pages, flavor discovery, animated storytelling, and a client-side cart.

**Live demo:** [raw-filter.vercel.app](https://raw-filter.vercel.app)

## Project context

Raw Filter is a branded storefront concept, not simply a product grid. Its pages introduce the brand's "no artificial colors, no hidden syrups" positioning and use fruit-led visual storytelling to connect ingredients, flavors, and juice products. Visitors can browse shop pages and interact with the sample cart; the repository currently provides the frontend experience rather than a connected retail operation.

## Features

- Juice product and flavor showcases
- Product pages, cart drawer, and client-side shopping interactions
- Brand story, ingredient, and fruit-to-bottle storytelling sections
- Responsive navigation and accessible UI components
- Smooth scrolling, transitions, and motion effects
- Next.js App Router pages

This repository is a website prototype. It does not provide production checkout, payment processing, inventory synchronization, or order fulfillment.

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
- `src/components/home/` — brand, ingredient, flavor, and product storytelling
- `src/components/shop/` — product showcase and shop interactions
- `src/components/cart/` — cart drawer
- `src/components/` — navigation and shared UI
- `src/context/` — cart state
- `public/` — static assets

## SEO notes

The site title, description, and social metadata are configured in `src/app/layout.tsx`. Keep the deployed pages' titles and visible content accurate and consistent with the brand. The live demo is linked above. Add canonical URLs, sitemap entries, and any local-business or product structured data only when the production domain and business/product details are verified. Search ranking cannot be guaranteed.

## License

No license file is currently provided. Ask the repository owner before reusing code or assets.
