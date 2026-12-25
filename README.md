# SOHAN TECH ⚡

Fast, offline-first e-commerce platform for mobiles, laptops, chargers, drones, and tech accessories. Built with static HTML/CSS/JS, IndexedDB offline storage, Supabase Cloud sync, and Midnight Obsidian & Cobalt UI.

[![Live Demo](https://img.shields.io/badge/Live_Demo-techshop.sohanahmed.co.uk-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://techshop.sohanahmed.co.uk)
[![Database](https://img.shields.io/badge/Database-Supabase_PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

---

## 🌐 Live Store
Visit the live deployment: **[https://techshop.sohanahmed.co.uk](https://techshop.sohanahmed.co.uk)**

---

## ✨ Features
- **Instant Load & PWA**: 100% WebP catalog, lazy Supabase SDK loading, Service Worker offline shell, installable manifest.
- **Categorized Catalog**: Brand, tag (Sale/New/Hot), price range, in-page search, sort, and reset filters.
- **Smart Finder (`⌘K`)**: Instant keyboard command palette with natural price queries (`under 50k`, `rtx`, `gan`).
- **Cart, Wishlist & VS Compare**: Free-shipping progress bar, promo codes (`EXCHANGE15`, `SOHAN10`), guest Wishlist drawer, 3-item side-by-side VS Compare matrix.
- **Orders & Account**: 4-step live order tracking stepper, invoice printing/sharing, profile/addresses/activity synced with IndexedDB + Supabase Cloud.
- **Midnight Obsidian & Cobalt UI**: Consistent dark obsidian-cobalt cards & modals across both light and dark modes.

---

## 📁 Project Structure

```text
SOHAN TECH/
├── index.html                 # Homepage entry point
├── 404.html                   # Branded 404 page
├── manifest.json              # PWA web app manifest
├── sw.js                      # Service worker (offline shell + SWR cache)
├── robots.txt                 # Crawler instructions
├── sitemap.xml                # XML sitemap
├── vercel.json                # Clean URLs, rewrites & security/cache headers
├── pages/
│   ├── accessories.html
│   ├── account.html
│   ├── chargers.html
│   ├── drones.html
│   ├── laptops.html
│   ├── mobiles.html
│   ├── orders.html
│   └── support.html
├── css/
│   └── style.css              # Unified Midnight Obsidian & Cobalt design system
├── js/
│   ├── api.js                 # Lazy-loaded Supabase Cloud API client
│   ├── db.js                  # IndexedDB offline-first engine
│   └── app.js                 # Catalog, cart, checkout, wishlist, compare, ⌘K
├── images/
│   ├── accessories/           # Optimized WebP product photos
│   ├── banners/               # Optimized WebP hero & promo banners
│   ├── categories/            # Category SVG icons
│   ├── chargers/
│   ├── drones/
│   ├── icons/                 # PWA icons, favicon & admin avatar
│   ├── laptops/
│   └── mobiles/
└── backend/
    ├── supabase_schema.sql    # Supabase PostgreSQL schema
    └── supabase_rls.sql       # Row Level Security policies
```

---

## 🛠️ Tech Stack
- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3, IndexedDB API, PWA (Service Worker & Manifest)
- **Database & Cloud**: Supabase (PostgreSQL)
- **Hosting**: Vercel

---

## 📄 License
MIT License.
