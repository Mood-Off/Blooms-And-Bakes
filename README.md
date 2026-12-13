# Blooms &amp; Bakes — "Celebrating You"

A static, multi-page marketing site for a premium floral and bakery brand.
No build step, no dependencies — open `index.html` in a browser, or host the
folder anywhere (Netlify, GitHub Pages, Vercel, or any shared hosting).

## Preview

```bash
python -m http.server 8080
# then open http://127.0.0.1:8080
```

(Any static server works. Opening `index.html` directly with `file://` also works.)

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home — hero, services, plans preview, how it works, bouquets, bakes, testimonials |
| `subscriptions.html` | Weekly flower subscriptions — 3 plans, homes/offices/cafés, add-ons, FAQ |
| `bouquets.html` | Bouquets &amp; gifts — 6 products, occasions, flower + cake combos |
| `bakery.html` | The bakery — daily bakes, celebration cakes, wholesale/standing orders, FAQ |
| `about.html` | Story, values, timeline, team |
| `contact.html` | Enquiry form, contact cards, delivery zones, FAQ |

## Structure

```
css/styles.css      Design system + all component styles
js/main.js          Nav, FAQ accordion, form validation, scroll effects
assets/             Logo + imagery (see below)
tools/              Dev scripts (not part of the site)
```

## Swapping the placeholder art for real photos

The site ships with hand-built SVG botanical artwork in `assets/` because AI
image generation was unavailable. **Every `<img>` already points at a named
file**, so replacing them is a drop-in job:

1. Take your photo and resize it to roughly the same aspect ratio as the SVG
   it replaces (they are square-ish or 16:9 — the CSS uses `object-fit: cover`,
   so exact sizes aren't critical).
2. Save it in `assets/` with the **same base name** and a real photo extension,
   e.g. `assets/hero.jpg` instead of `assets/hero.svg`.
3. Update the `src` in the HTML from `assets/hero.svg` → `assets/hero.jpg`.

Files most worth photographing first:

| Placeholder | What to shoot |
|---|---|
| `hero.svg` | Signature bouquet, wide shot, bright natural light |
| `sub-home.svg`, `sub-office.svg`, `sub-cafe.svg` | Your arrangements *in situ* in each setting |
| `bouquet-1/2/3.svg` | Your three best-selling bouquets |
| `bakery-1/2/3.svg` | Cupcakes, morning bakes, a celebration cake |
| `about.svg` | You or your team at work in the studio |
| `contact.svg` | The storefront or studio counter |

`tools/make-placeholders.js` regenerates the SVG artwork if you ever want to
tweak it — run `node tools/make-placeholders.js`.

## Editing content

- **Prices, plans, addresses, phone/email** are plain text in the HTML. Search
  for `₹` to find every price, and for `98765` to find the placeholder phone number.
- **Colours and fonts** live at the top of `css/styles.css` as CSS variables
  (`:root { ... }`), sampled from the brand logo: powder blue, gold, blush, cream.
- **Fonts** are Google Fonts (Great Vibes, Cormorant Garamond, Jost), loaded in
  the `<head>` of each page. They need an internet connection; graceful serif/sans
  fallbacks are defined if offline.
- **The logo** is `assets/logo.jpg`. Replace it with a transparent PNG or SVG
  version of the same artwork for crisper rendering — the filename is referenced
  in every page's `<head>` (favicon) and header/footer.

## Things that need a backend before launch

The site is fully static, so these are currently client-side only:

- **Contact form** (`contact.html`) validates and shows a confirmation, but sends
  nothing. Wire it to Formspree, Netlify Forms, or your own endpoint.
- **Newsletter signup** (footer) behaves the same way.
- **"Order" / "Subscribe" buttons** lead to the contact page. Replace with real
  checkout links (Shopify, Razorpay, WhatsApp deep link) when ready.

## Accessibility &amp; performance notes

- Semantic landmarks, skip-free keyboard navigation, visible focus states,
  `aria-expanded` on the menu and accordions, `aria-live` on form status.
- Mobile menu, FAQ and form validation all work without a framework.
- Scroll-reveal animations are opt-in via a `js` class, so content is never
  hidden if JavaScript fails, and `prefers-reduced-motion` disables them.
- All imagery is SVG (a few KB each) — swap to WebP/AVIF photos when you can,
  ideally with `loading="lazy"` on below-the-fold images.

## Tools

```bash
node tools/check.js               # verify every asset/link across all 6 pages
node tools/make-placeholders.js   # regenerate the SVG artwork
```
