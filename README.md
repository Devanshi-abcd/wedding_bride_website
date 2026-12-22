# Riddhi & Kuldeep wedding invitation

Static React + Vite site. No backend.

    npm install
    npm run dev       # local preview
    npm run build     # output in dist/

## Editing

- **Words, dates, venue:** `src/data/weddingData.js`
- **Photographs:** put files in `public/gallery/`, then list them under `gallery.items` in `weddingData.js`. WebP or JPG around 1600px on the long side is plenty.
- **WhatsApp preview image:** `public/og.jpg` (1200 x 630)

## Deploying to Vercel

Import the project; Vite is detected automatically. The share-preview image needs the site's
full address, which is read from Vercel's production domain at build time. To use another
domain, set the environment variable `SITE_URL` (for example `https://example.com`).
