# Huntingdon Windows – Free Survey Enquiry Funnel

This is a direct-enquiry funnel for Huntingdon Windows (windows & doors), built with plain HTML/CSS/vanilla JS and bundled by Vite. It's hosted as a Cloudflare Worker (static assets) at `price-guide.<domain>`.

| URL | File | Purpose |
|---|---|---|
| `/` | `index.html` | Enquiry page with the GHL survey – "Book Your Free Survey" |
| `/thank-you` | `thank-you.html` | Thank-you page shown after the survey is submitted, with the GHL 15-min call calendar |
| `/price-guide` | `price-guide.html` | Old URL – redirects to `/thank-you` |
| `/guide-price` | `guide-price.html` | Old URL – redirects to `/thank-you` |
| any unknown URL | `404.html` | Not-found page |

All files are at the top level with no folders, because GitHub's web upload flattens folders.

## Commands

```bash
npm install
npm run dev       # local dev – /thank-you, /price-guide and /guide-price work here too
npm run build     # outputs to ./dist
npm run preview   # serves the built site
npx wrangler deploy
```

## Rules (keep these on every edit)

- No phone number, email or address anywhere, and no `tel:` or `mailto:` links.
- The nav shows only the logo and one CTA. On the home page, every button says "Book Your Free Survey" and goes to `#form`. On the thank-you page, the CTA says "Book My Call" and every button goes to `#calendar`.
- No prices anywhere.
- The calendar section on the thank-you page is always visible. Never hide or collapse it.
- The footer is plain text only: no links and no coverage area.
- Both GHL embeds (the survey and the calendar) are pasted in exactly as supplied. Do not rebuild them.
- Use yellow `#FEC009` only on buttons and badges. Charcoal `#383E42` is the primary colour.

Before launch, check the Google rating (4.8 from 14 reviews when checked in Dec 2026) and the review quotes. They are copied from the client's own website.

## GoHighLevel

Set the survey's redirect on submit to `https://price-guide.<domain>/thank-you`.
