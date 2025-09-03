
# GitHub Pages E‑Commerce Starter (Static, No Backend)

Free, fast, and simple. This starter lets you publish a **static e‑commerce site** on **GitHub Pages** with:
- Product grid powered by `products.json`
- Cart saved in `localStorage`
- **Checkout over WhatsApp** (great for COD / manual confirmation)
- 100% free hosting via GitHub Pages

> You can add online payments later by embedding third‑party checkout buttons/services.

---

## A. Prerequisites
1. GitHub account: https://github.com
2. Git installed (optional but recommended): https://git-scm.com
3. A phone number with WhatsApp to receive orders (international format without `+`, e.g., `923001234567`).

## B. Create the repository
1. Download this folder as ZIP and extract it.
2. Create a new GitHub repository (public). Name options:
   - `USERNAME.github.io` → site will be at `https://USERNAME.github.io/`
   - any name (e.g., `store`) → site will be at `https://USERNAME.github.io/REPO-NAME/`
3. Upload all files to the repo (drag‑and‑drop on GitHub or push via Git).

## C. Configure your store
Edit `site.config.json`:
```json
{
  "storeName": "My GitHub Store",
  "currency": "PKR",
  "currencySymbol": "Rs",
  "whatsAppNumber": "923001234567",
  "brandColor": "#2f855a",
  "accentColor": "#1a202c"
}
```
- Change `storeName`, `whatsAppNumber`, and colors as you like.

## D. Add / edit products
Open `products.json` and add items:
```json
{
  "id": "p5",
  "name": "Hoodie",
  "price": 2999,
  "sku": "HD-005",
  "image": "assets/products/hoodie.png",
  "description": "Cozy fleece hoodie.",
  "stock": 25
}
```
- Put images in `assets/products/` and reference the path in `image`.

## E. Run locally (optional)
If you have Git and Python, you can preview locally:
```bash
python -m http.server 5000
```
Open http://localhost:5000 in your browser.

## F. Publish on GitHub Pages
1. Go to your repo → **Settings** → **Pages**.
2. Under “Build and deployment”, choose **Deploy from a branch**.
3. Branch: `main` and Folder: `/ (root)`. Click **Save**.
4. Wait ~1 minute. Your site URL appears at the top of the Pages section.

If your repo is NOT `USERNAME.github.io`, the site lives at `https://USERNAME.github.io/REPO-NAME/`.
Make sure your images/links are relative (this starter already is).

## G. Custom domain (optional)
- You can keep the free GitHub subdomain or use your own domain.
- In **Settings → Pages**, add your custom domain (e.g., `shop.example.com`). Follow the shown DNS instructions (CNAME record).

## H. Using the cart & checkout
- Cart uses browser storage; it persists between page loads.
- On the Cart page, buyer enters Name/Phone/Address.
- Click **Send Order via WhatsApp** → Opens WhatsApp chat with the full order summary (great for COD).

## I. Add payments later (optional)
This starter keeps things fully free by using WhatsApp/COD.
For online payments, consider embedding a third‑party checkout that works in your country (fees may apply).
Look for services that provide a “Buy Now” button or hosted checkout and paste their button script/link into `cart.html` or `index.html`.

## J. SEO & analytics (optional)
- Edit `<meta name="description">` in `index.html` for a better snippet.
- Add Google Analytics or other scripts in the `<head>` if needed.

## K. FAQs
**1) Is it really free?**  
Yes. GitHub Pages hosting is free. WhatsApp checkout is free. No backend needed.

**2) Can I take online payments?**  
Yes, by embedding a hosted checkout from a third‑party provider. This starter focuses on free + simple first; you can upgrade later.

**3) How do I add categories?**  
Add a `category` field in each product and filter in `app.js` (search function).

**4) How do I change currency?**  
Change `currencySymbol` in `site.config.json` (e.g., `"$"`, `"€"`).

**5) How to clear the cart?**  
Delete the `cart` key from localStorage in the browser DevTools or add a button that calls `localStorage.removeItem("cart")`.
