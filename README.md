# Krishna Kuchela Kudil (கிருஷ்ணா குசேலா குடில்)

A storefront for **Krishna Kuchela Kudil** (`கிருஷ்ணா குசேலா குடில்`), a family-run South Indian business offering millet flakes (aval), millet rava, traditional rice, and flour with direct WhatsApp ordering.

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown in your terminal.

## Edit Products & WhatsApp Number

All store data lives in [`src/data/products.ts`](./src/data/products.ts) and recipes in [`src/data/recipes.ts`](./src/data/recipes.ts):

- **WhatsApp number**: Update `WHATSAPP_BUSINESS_NUMBER` in `src/data/products.ts` (or set `VITE_WHATSAPP_NUMBER` in `.env`) using digits only with your country code (for example, `91` followed by your 10-digit Indian mobile number).
- **Products**: Edit `nameEn`, `nameTa`, `packSize`, `description`, and `image` inside `products`.
- **Recipes**: Edit the 5 recipes and preparation steps in [`src/data/recipes.ts`](./src/data/recipes.ts).

## Replace Images

- Replace the brand logo and favicon at `/public/logo.png` (`public/logo.png`).
- Replace the hero story illustration at `/public/story.png` (`public/story.png`).
- Product illustrations live in `public/images/` and recipe photos live in `public/recipes/`. See [`IMAGES.md`](./IMAGES.md) for details.

## Deploy to Cloudflare Pages

1. One-time login and project creation:
   ```bash
   npx wrangler login
   npm run deploy:setup
   ```
2. Build and publish whenever you make changes:
   ```bash
   npm run deploy
   ```

> **Note:** If Cloudflare no longer supports Pages deploys in the future, the same built `dist` folder can be served using **Cloudflare Workers Static Assets** (`wrangler deploy --assets=./dist --name=krishna-kuchela`).

## Before Launch Checklist (Replace Sample Content)

- [ ] **Products**: Confirm varieties, Tamil names, and pack sizes in `src/data/products.ts` and the JSON-LD block in `index.html`.
- [ ] **Images**: Confirm `/public/logo.png`, `/public/story.png`, product images in `public/images/`, and recipe photos in `public/recipes/`.
- [ ] **WhatsApp number**: Replace the placeholder `WHATSAPP_BUSINESS_NUMBER` in `src/data/products.ts` (or set `VITE_WHATSAPP_NUMBER`) with your real business WhatsApp number.
- [ ] **Delivery area & hours**: Update local delivery areas and support hours in `src/components/Contact.tsx` and `index.html`.
- [ ] **FSSAI number**: Add your real FSSAI registration number in `src/components/Footer.tsx`.
