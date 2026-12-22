# Project memory

## Product intent & audience

- Site is for Huntingdon Windows (free-survey.huntingdonwindows.uk); enquiry page (`index.html`) drives homeowners to book a free survey via buttons linking to `#form` and an embedded form.
- Thank-you page (`thank-you.html`) shown after enquiry submission; includes a calendar section for booking a 15-minute pre-appointment call.
- Site also includes a 404 page and two redirect pages (guide-price and price-guide) — 5 pages total.

## Brand personality & voice

- CTA copy style is direct, benefit-led (e.g. "Get Your No-Obligation Appointment").
- Confirmation copy on thank-you page is friendly and brief ("Thank you – your enquiry is in").
- Calendar-section bullets use short action phrasing ("Book your survey").

## Visual design & UX direction

- Pill-shaped buttons; yellow reserved as accent for buttons and badges only — not headline text.
- Thank-you header uses `.p2-head` with `.eyebrow` pattern (small, letter-spaced labels); header background dark enough for white text.
- Responsive breakpoint: 768px. Global styles in `styles.css`; page-scoped classes (e.g. `.p2-head`) for page-specific tweaks.
- Long CTA labels must fit at 375px; wrapping to two lines acceptable — avoid `white-space: nowrap` on buttons with long text.
- Calendar section on thank-you page favors minimal supporting text: a heading plus three bullets; a descriptive sub-line was deliberately removed entirely (not just hidden).

## Decisions, constraints & rationale

- All 5 CTAs use identical wording, link to `#form`; no stale aria-label/title attributes.
- Hero button's `white-space: nowrap` removed so longer labels wrap on mobile.
- Thank-you eyebrow enlarged via `eyebrow--thanks` (~1.15rem mobile / 1.5rem ≥768px, white, letter-spaced), scoped to `.p2-head`.
- GTM analytics snippet (container GTM-P4F5ZZRJ, supplied by user) added to `</head>` of all 5 pages, exactly once per page; kept verbatim — no extra page-view call added. User warned it may not record visits without a page-view trigger configured in the GTM container.

## Open questions & assumptions

- No authoritative `.bolt/prompt` instructions exist yet; global preferences may be added later.
- Full brand palette beyond white text + yellow accent not yet recorded.
- Whether GTM container has a page-view trigger to actually count visits — verify analytics data.
- The user's earlier "2 visual changes" were inferred as the two calendar-section edits; confirmation still pending.