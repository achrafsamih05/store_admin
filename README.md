# Store Admin — Next.js + Bootstrap 5 + Firebase

A complete e-commerce starter with:

- **Customer Storefront** — Navbar (search + category dropdown), responsive product grid (2 cols mobile / 4 cols desktop), and a mobile-only fixed Bottom Navigation bar (Home / Cart / Account).
- **Admin Dashboard** — Firebase Auth login, product upload form (image → Firebase Storage, metadata → Firestore), and an orders table.

## Tech Stack

- **Next.js 14** (App Router, JavaScript)
- **Bootstrap 5** + **Bootstrap Icons**
- **Firebase** — Firestore (data), Storage (images), Auth (admin login)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a Firebase project at <https://console.firebase.google.com/>. Enable:
   - **Authentication** → Email/Password provider
   - **Firestore Database**
   - **Storage**

3. Copy the env template and fill in your Firebase web-app config:
   ```bash
   cp .env.local.example .env.local
   ```

4. Create an admin user in the Firebase Auth console (Email/Password).

5. Run the dev server:
   ```bash
   npm run dev
   ```

   Visit <http://localhost:3000> for the storefront and <http://localhost:3000/admin> for the dashboard.

## Firestore Collections

- `products` — `{ title, price, category, imageUrl, imagePath, createdAt }`
- `orders` — `{ customerName, email, items, total, status, createdAt }`

## Project Structure

```
src/
  app/
    layout.js            # Root layout: Bootstrap + Navbar + BottomNav
    page.js              # Storefront home (product grid)
    cart/page.js
    account/page.js
    admin/
      layout.js          # Auth guard
      page.js            # Dashboard home
      login/page.js
      products/page.js   # Product upload form + list
      orders/page.js     # Orders table
  components/
    Navbar.js
    BottomNav.js
    ProductCard.js
    ProductGrid.js
    AdminGuard.js
  lib/
    firebase.js          # Firebase init (client SDK)
    products.js          # Firestore helpers for products
    orders.js            # Firestore helpers for orders
  styles/
    globals.css          # Custom CSS incl. mobile bottom nav
```
