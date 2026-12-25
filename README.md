# NOOLARA website

Static website for NOOLARA, custom garment manufacturing in Pattambi, Kerala.
Next.js static export, TypeScript and Tailwind CSS. No server or database.

```
npm install
npm run dev       # http://localhost:3000/noolara
npm test          # checks products, photo paths and the WhatsApp link
npm run build     # writes the site to out/
```

## Before launch

1. Fill in `src/config/site.ts`: WhatsApp number, phone, email, Instagram and the exact map address.
   Until the WhatsApp number is set, enquiry buttons reach nobody and search engines are told to skip the site.
2. Read the text on the About, Custom orders and Privacy pages and correct anything that doesn't match how you work.
3. Check that the noolara.store domain and the NOOLARA trademark are available.

## Adding photos

1. Put originals in `photos/products/` or `photos/gallery/` (not committed; keep your own backup).
2. Run `npm run images`. It resizes them, converts them to WebP and removes location data.
3. List them in `src/data/products.ts` (`photos`) or `src/data/gallery.ts`.

A product shows a sketch until it has a photo. Testimonials stay hidden until `src/data/gallery.ts` has real ones.

## Deployment

Every push to `master` is tested, built and published to GitHub Pages by `.github/workflows/deploy.yml`:
https://akshay369vm.github.io/noolara/

To move to noolara.store, set the custom domain under Settings > Pages, add the DNS records GitHub asks for,
and change `url` in `src/config/site.ts`.

shadcn/ui is configured: `npx shadcn@latest add <component>`.
