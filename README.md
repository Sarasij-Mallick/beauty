# Velvetique Beauty

<div align="center">

**A polished, responsive beauty storefront built with semantic HTML, modern CSS, and vanilla JavaScript.**

[Home](#pages) • [Features](#features) • [Getting Started](#getting-started) • [Project Structure](#project-structure) • [Customization](#customization)

</div>

## Overview

Velvetique Beauty is a front-end storefront concept for a clean, cruelty-free beauty brand. It includes a landing page, an interactive product catalog, and a reusable product detail experience.

The project is intentionally framework-free. It runs directly in the browser and uses local assets, CSS, and JavaScript with no build step or third-party package installation.

## Pages

| Page | Description |
| --- | --- |
| [`index.html`](index.html) | Brand landing page with hero content, product categories, promotions, best sellers, and brand benefits |
| [`shop.html`](shop.html) | Filterable and sortable catalog with search, wishlist, cart quantities, and active filter controls |
| [`detail.html`](detail.html) | Product detail page with image gallery, lightbox, description tabs, quantity controls, and related products |

## Features

### Storefront experience
- Responsive landing page and navigation
- Category and promotional content
- Best seller, new arrival, and product collection sections
- Desktop and mobile-friendly layouts

### Interactive catalog
- Search by product name, subtitle, or category
- Filter by category, price, skin type, rating, badge, and stock status
- Sort by featured order, price, name, or rating
- Removable active filter chips
- Quick category pills and reset controls

### Shopping interactions
- Add products to a persistent cart
- Increase, decrease, or manually edit quantities
- Maximum quantity limit of 20 per product
- Save and remove wishlist items
- Shopping bag summary with calculated totals
- Browser alerts for buy-now and empty-bag actions

### Product details
- Studio, close-up, and blush image views
- Enlarged image lightbox with keyboard dismissal
- Description, ingredient, and usage tabs
- Quantity and wishlist controls
- Related product recommendations

### Accessibility and motion
- Semantic landmarks and labelled controls
- ARIA attributes for interactive elements
- Keyboard-friendly lightbox dismissal
- `prefers-reduced-motion` support
- Lazy-loaded below-the-fold images

## Built With

- HTML5
- CSS3 with custom properties
- Vanilla JavaScript
- Font Awesome icons
- Google Fonts

## Getting Started

### Prerequisites

No build tools or package manager are required. A modern browser is sufficient.

### Run locally

1. Clone or download this repository.
2. Open `index.html` directly in your browser, or
3. Start a local server from the project root:

```powershell
cd D:\beauty-bar
python -m http.server 8000
```

4. Visit `http://localhost:8000`.

> A local server is recommended for consistent navigation and URL query behavior.

## Project Structure

```text
beauty-bar/
├── index.html          # Brand landing page
├── shop.html           # Product catalog
├── detail.html         # Product detail template
├── css/
│   ├── style.css       # Shared storefront styles
│   ├── shop.css        # Catalog styles
│   ├── detail.css      # Product detail styles
│   ├── layout.css
│   ├── typography.css
│   ├── reset.css
│   └── variables.css   # Brand colors and font variables
├── js/
│   ├── search.js       # Header search overlay
│   ├── scroll.js       # Scroll reveals, progress, and back-to-top
│   ├── shop.js         # Catalog data, filters, cart, and wishlist
│   └── detail.js       # Gallery, tabs, cart, and wishlist behavior
└── images/
    └── ...             # Product and promotional assets
```

## Customization

### Brand colors

Update the shared design tokens in [`css/variables.css`](css/variables.css):

```css
:root {
  --primary-color: #b48688;
  --secondary-color: #6e3a53;
  --accent-color: #aa6d74;
}
```

### Catalog products

Edit the `PRODUCTS` array in [`js/shop.js`](js/shop.js). Each product can include an ID, name, category, price, rating, skin type, stock state, badge, image, option, and detail-page URL.

### Product details

The current detail page is an HTML template initialized by [`js/detail.js`](js/detail.js). Update the content in [`detail.html`](detail.html) to change the displayed product, description, specifications, ingredients, and usage steps.

## Data Storage

The cart and wishlist are saved in the browser using `localStorage`:

| Key | Purpose |
| --- | --- |
| `velvetique_cart_v1` | Cart product IDs, quantities, and displayed product data |
| `velvetique_wishlist_v1` | Saved wishlist product IDs |

Cart and wishlist data persist between page reloads in the same browser profile. Clearing site data removes this demo state.

## Current Demo Scope

This is a front-end showcase rather than a complete commerce application:

- Checkout uses a browser alert instead of a payment service
- Bag and account icons do not connect to a backend
- Some header links are placeholder links
- Product detail variants share a static page template
- No inventory, authentication, order, or payment APIs are included

These areas provide clear integration points for a future backend or commerce platform.

## Browser Support

The interface uses widely supported HTML, CSS, and JavaScript features and works in current versions of Chrome, Edge, Firefox, and Safari.
