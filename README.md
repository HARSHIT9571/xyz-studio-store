# XYZ Studio — Modern Heritage Women’s Ethnic Wear Store

A clean, responsive ecommerce storefront for **XYZ Studio**, showcasing curated Indian women's ethnic wear (kurtis, sarees, suits, and festive edits) priced in **USD ($50–$120)**. Customers can browse by category, check sizes, add pieces to their bag, apply promo codes (`ROYAL10`), and place orders via **WhatsApp** or **Etsy**.

> Built as a simple static website (HTML, CSS & vanilla JavaScript) — no build tools, databases, or coding frameworks required.

---

## Pages Included
- **`index.html`** — Homepage with offers banner, hero campaign, categories, bestsellers, WhatsApp & Etsy ordering guide, reviews, and FAQ
- **`shop.html`** — Full product catalog with live category filters, search, price filter, sorting, and saved wishlist
- **`product.html`** — Product detail page with size selector, interactive Size Chart (Inches / CM), Add to Bag, Order via WhatsApp, and Buy on Etsy
- **`about.html`** — Brand story, craftsmanship philosophy, and customer reviews
- **`contact.html`** — WhatsApp, phone, email, contact form, shipping details, and FAQ
- **`cart.html`** — Shopping bag with free-shipping progress bar ($150+) and promo code (`ROYAL10` for 10% off)
- **`checkout.html`** — Dual checkout: **WhatsApp Order Summary** (PayPal/Card link, UPI, or COD) and **Etsy Checkout Links**

## Project Structure
```text
├── index.html          # Home page
├── shop.html           # Product catalog & filters
├── product.html        # Individual product page
├── about.html          # About page
├── contact.html        # Contact, shipping & FAQ
├── cart.html           # Full shopping bag
├── checkout.html       # WhatsApp & Etsy checkout
├── css/styles.css      # Complete responsive styling
├── js/config.js        # Easy store settings (WhatsApp, phone, email, Etsy link)
├── js/products.js      # Product catalog, reviews & FAQs
├── js/store.js         # Cart, wishlist, pricing & WhatsApp message builder
├── js/layout.js        # Shared header, footer, bag drawer & size chart modal
├── assets/images/      # Campaign banners & product photos
├── PROJECT_BRIEF.md    # Confirmed discovery brief
└── .gitignore          # Files Git ignores when uploading
```

## How to Preview on Your Computer
Double-click **`index.html`** to open the site in any web browser (Chrome, Safari, or Edge).

## Easy Customization (No Coding Needed)
1. **Your contact info & Etsy link:** Open **`js/config.js`** and update your WhatsApp number, phone, email, Etsy shop URL, and offers banner text.
2. **Your product photos & prices:** Replace images inside **`assets/images/`** and update titles, prices, and Etsy links in **`js/products.js`**.
3. **Add Lehengas later:** Drop your lehenga photo (e.g., `lehenga-01.jpg`) into `assets/images/` and uncomment the sample Lehenga block at the bottom of `js/products.js`.

## Live Deployment
Once this project is pushed to GitHub, you can deploy it live for free using **GitHub Pages**, **Netlify**, or **Vercel**.
