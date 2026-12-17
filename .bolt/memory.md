# Project memory

## Product intent & audience

- Site includes a thank-you page (`thank-you.html`) shown after an enquiry submission; targets customers checking their submission status on mobile and desktop.

## Brand personality & voice

- Confirmation copy is friendly and brief ("Thank you – your enquiry is in").

## Visual design & UX direction

- Header on the thank-you page uses a `.p2-head` block with an `.eyebrow` text pattern; eyebrow lines are small, letter-spaced labels.
- Page background around the header is dark enough that white text is the correct choice for headings/eyebrows there.
- Yellow is reserved as an accent for buttons and badges only — not for headline text.
- Responsive: 768px is the mobile/desktop breakpoint in use.
- Existing global styles live in `styles.css`; page/section-scoped classes (e.g. `.p2-head`) are the pattern for page-specific tweaks.

## Decisions, constraints & rationale

- Enlarged the thank-you eyebrow line via a dedicated `eyebrow--thanks` class (block display, ~1.15rem mobile / 1.5rem ≥768px, white, letter-spaced), scoped to `.p2-head` so only that page/line is affected.
- Scope is strictly limited: no changes to other text, colours, buttons, calendar embed, or other pages; no new links or contact details may be added to this page.

## Open questions & assumptions

- No authoritative `.bolt/prompt` instructions exist yet; global preferences may be added later.
- Assumed the calendar embed on the thank-you page should remain untouched (per user rule) — its styling/config is not yet documented here.
- Exact overall brand palette beyond white text + yellow button/badge accent is not yet recorded.