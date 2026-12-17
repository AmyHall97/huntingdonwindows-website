# Huntingdon Windows – Guide-Price Funnel

Two-page lead funnel for Huntingdon Windows (windows & doors), built with plain HTML/CSS/vanilla JS and bundled by Vite. Hosted as a Cloudflare Worker (static assets) at `price-guide.<domain>`.

| URL | File | Purpose |
|---|---|---|
| `/` | `index.html` | Page 1 – opt-in with the GHL survey |
| `/price-guide` | `price-guide.html` | Page 2 – guide prices + GHL 15-min call calendar |
| `/guide-price` | `guide-price.html` | Redirects to `/price-guide` |
| any unknown URL | `404.html` | Not-found page |

All files sit at the top level (no folders) because GitHub's web upload flattens folders.

## Commands

```bash
npm install
npm run dev       # local dev – /price-guide and /guide-price work here too
npm run build     # outputs to ./dist
npm run preview   # serves the built site
npx wrangler deploy
```

## Find & replace before launch

Search the HTML for **`PLACEHOLDER`**:

- **Guide prices** (`price-guide.html`): `£X,XXX – £X,XXX` on tiers 1–3, `From £X,XXX` on tier 4.
- **Sales stats** (`price-guide.html`): the `X% of our customers…` lines.
- **"Most popular" flag** on the Whole-House Windows tier – confirm it with the client.
- **Tier definitions** – these were written for this build. VERIFY them with the client.

Also check before launch: the Google rating (4.8 from 14 reviews when checked in Dec 2026) and the review quotes, which come from the client's own website.

## Rules (keep these on every edit)

- No phone, email, address, `tel:` or `mailto:` anywhere.
- Nav has only the logo and one CTA. On Page 1 every button goes to `#form`, and on Page 2 every button goes to `#calendar`.
- Page 1 shows no prices. Pricing cards appear only on Page 2.
- Footer is plain text only: no links and no coverage area.
- Both GHL embeds are pasted verbatim. Do not rebuild them.
- The calendar section on Page 2 is always visible.
- Yellow `#FEC009` is used only on buttons and badges. Charcoal `#383E42` is the primary colour.

## GoHighLevel

Set the survey's redirect on submit to `https://price-guide.<domain>/price-guide`.

TODO: pass the selected tier into the calendar booking. `price-guide.js` already saves it to `sessionStorage.selectedTier`.
