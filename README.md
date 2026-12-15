# Krishna Kuchela

A static demo website for **Krishna Kuchela**, a small family-run business selling South Indian aval (flattened rice flakes / poha) with direct WhatsApp ordering.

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

## Edit Products, Prices & WhatsApp Number

All store data lives in [`products.json`](./products.json):

- **WhatsApp number**: Update `"whatsappNumber"` using digits only with your country code (for example, `91` followed by your 10-digit Indian mobile number).
- **Products & prices**: Edit `"nameEn"`, `"nameTa"`, `"description"`, `"image"`, and the `"sizes"` array (`"label"` and `"price"` in ₹) inside `"products"`.

## Replace Images

- Put your real product photos in [`public/images/`](./public/images/) (`.webp` or `.jpg`, ideally under 150 KB each).
- Update `"image"` paths in [`products.json`](./products.json), and replace the hero/Open Graph image path in [`index.html`](./index.html).
- See [`IMAGES.md`](./IMAGES.md) for the list of included illustrations.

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

- [ ] **Products**: Confirm your actual aval varieties and Tamil names in `products.json`.
- [ ] **Prices**: Replace sample ₹ prices and pack sizes in `products.json` and the JSON-LD block in `index.html`.
- [ ] **Photos**: Swap the demo SVG illustrations in `public/images/` for real photos of your packs/flakes.
- [ ] **WhatsApp number**: Replace the placeholder number in `products.json` with your real business WhatsApp number.
- [ ] **Delivery area**: Update your actual local delivery neighbourhoods and courier regions in `index.html` (FAQ and Contact sections).
- [ ] **Business hours**: Update your real order and support hours in `index.html` (Contact section and JSON-LD).
- [ ] **FSSAI number**: Add your real FSSAI registration number in the footer of `index.html` (look for the `TODO` comment).
