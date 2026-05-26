# SpaceShip Ecommerce

SpaceShip is a Next.js ecommerce demo for space-inspired products and services.
It includes a branded header, product catalog, services page, about page, and
dynamic product detail route.

## Tech Stack

- Next.js 16.2.6 with the App Router
- React 19
- Tailwind CSS 4
- React Icons

## Routes

- `/` - home page with banner and latest products
- `/about-us` - brand story, mission, and values
- `/services` - service offerings and product call to action
- `/product` - product catalog
- `/product/[pid]` - product detail route
- `/onlineProgram` and `/onlineProgram/fullstack` - existing program routes

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Useful Scripts

```bash
npm run lint
npm run build
```

## Project Notes

Static assets live in `public/`, including the local SpaceShip SVG logo used by
the header and about page.

This project uses Next.js App Router file-based pages under `src/app/`.

## License

This project is licensed under the MIT License. See `LICENSE` for details.
