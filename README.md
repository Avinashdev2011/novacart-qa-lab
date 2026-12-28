# NovaCart QA Lab (`novacart-qa-lab`)

A responsive commercial e-commerce storefront intentionally packed with **24 realistic software & security bugs** across **3 difficulty levels** (`Easy`, `Medium`, `Hard`) for QA engineers, SDETs, and testing learners.

## Quick Start

- **Option 1:** Open `index.html` directly in any modern browser.
- **Option 2 (Local server — enables Reflected URL XSS as well):**
  ```bash
  node server.js
  ```
  Then open `http://localhost:3000` (or set `PORT=3050`).

## Difficulty Levels

Switch difficulty directly from the header (`Easy` | `Medium` | `Hard`):

- **Easy:** Broken product image, CTA typo (`Shop Flsah Deals`), 50% cart tax calculation error, empty checkout submission, invalid newsletter email acceptance, mobile promo banner overflow, dead `Returns & Warranty` link, and plain-text password input.
- **Medium:** Lexicographical price sorting, zero/negative cart quantities, case-sensitive promo code (`SAVE20`), infinite promo stacking, search ignoring active category filter, stale cart badge after `Clear Cart`, XSS in reviews/search/URLs, and stock limit bypass.
- **Hard:** IEEE-754 floating-point precision leaks, async search race conditions, double-click duplicate orders, silent `500` API failure when ZIP ends in `00`, off-by-one pagination, stale variant state across product modals, broken `Escape` / keyboard modal handling, and duplicate click listeners + console `TypeError` on modal close.
